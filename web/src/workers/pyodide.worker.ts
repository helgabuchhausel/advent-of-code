import { buildRunnerBootstrap } from '../lib/pythonShim';

const PYODIDE_CDN_URL = 'https://cdn.jsdelivr.net/pyodide/v0.27.5/full/pyodide.mjs';

interface PyodideProxyResult {
  toJs?: () => unknown;
  destroy?: () => void;
}

interface PyodideInstance {
  globals: {
    set: (name: string, value: unknown) => void;
    delete?: (name: string) => void;
  };
  loadPackage: (pkg: string | string[]) => Promise<void>;
  runPythonAsync: (code: string) => Promise<PyodideProxyResult>;
}

interface WorkerRunMessage {
  type: 'run';
  runId: string;
  code: string;
  sampleInput: string;
  imports: string[];
}

const workerCtx = self as unknown as {
  onmessage: ((event: MessageEvent<WorkerRunMessage>) => void) | null;
  postMessage: (message: unknown) => void;
};

let pyodidePromise: Promise<PyodideInstance> | null = null;
const loadedPackages = new Set<string>();

async function getPyodide(): Promise<PyodideInstance> {
  if (!pyodidePromise) {
    workerCtx.postMessage({ type: 'status', phase: 'loading-runtime' });
    pyodidePromise = (async () => {
      const mod = (await import(/* @vite-ignore */ PYODIDE_CDN_URL)) as {
        loadPyodide: (opts?: { indexURL?: string }) => Promise<PyodideInstance>;
      };
      return mod.loadPyodide();
    })();
  }
  return pyodidePromise;
}

workerCtx.onmessage = async (event: MessageEvent<WorkerRunMessage>) => {
  const msg = event.data;
  if (!msg || msg.type !== 'run') return;

  const { runId, code, sampleInput, imports } = msg;
  const startedAt = performance.now();

  try {
    const pyodide = await getPyodide();

    const thirdPartyPackages = imports.filter(
      (pkg) => pkg === 'numpy' && !loadedPackages.has(pkg),
    );
    if (thirdPartyPackages.length > 0) {
      workerCtx.postMessage({
        type: 'status',
        runId,
        phase: 'loading-packages',
        packages: thirdPartyPackages,
      });
      await pyodide.loadPackage(thirdPartyPackages);
      for (const pkg of thirdPartyPackages) {
        loadedPackages.add(pkg);
      }
    }

    workerCtx.postMessage({ type: 'status', runId, phase: 'running' });

    pyodide.globals.set('_USER_CODE', code);
    pyodide.globals.set('_SAMPLE_INPUT', sampleInput);

    const rawResult = await pyodide.runPythonAsync(buildRunnerBootstrap());
    const tuple = rawResult && typeof rawResult.toJs === 'function'
      ? (rawResult.toJs() as [string, string, string])
      : (['', '', 'Unexpected empty result from Python runtime.'] as [string, string, string]);
    if (rawResult && typeof rawResult.destroy === 'function') {
      rawResult.destroy();
    }

    const durationMs = Math.round(performance.now() - startedAt);
    const [stdout, stderr, runError] = tuple;

    workerCtx.postMessage({
      type: 'result',
      runId,
      stdout: stdout ?? '',
      stderr: stderr ?? '',
      durationMs,
      ...(runError ? { error: runError } : {}),
    });
  } catch (err) {
    const durationMs = Math.round(performance.now() - startedAt);
    workerCtx.postMessage({
      type: 'result',
      runId,
      stdout: '',
      stderr: '',
      durationMs,
      error: err instanceof Error ? err.message : String(err),
    });
  }
};
