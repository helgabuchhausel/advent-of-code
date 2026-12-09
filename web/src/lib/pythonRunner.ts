import { parseRunOutput, validateSampleInput } from './pythonShim';
import type { RunResult, RunnerPhase } from '../types/catalog';

interface RunOptions {
  code: string;
  sampleInput: string;
  imports: string[];
  timeoutMs?: number;
  onStatus?: (phase: RunnerPhase, detail?: string) => void;
}

interface WorkerOutboundMessage {
  type: 'status' | 'result';
  runId?: string;
  phase?: RunnerPhase;
  packages?: string[];
  stdout?: string;
  stderr?: string;
  durationMs?: number;
  error?: string;
}

let workerInstance: Worker | null = null;
let activeReject: ((reason?: unknown) => void) | null = null;
let activeTimer: ReturnType<typeof setTimeout> | null = null;

function terminateWorker(): void {
  if (activeTimer !== null) {
    clearTimeout(activeTimer);
    activeTimer = null;
  }
  if (workerInstance) {
    workerInstance.terminate();
    workerInstance = null;
  }
}

export function cancelActivePythonRun(): void {
  if (activeReject) {
    const reject = activeReject;
    activeReject = null;
    terminateWorker();
    reject(new Error('Execution cancelled by user.'));
  }
}

function getOrCreateWorker(): Worker {
  if (!workerInstance) {
    workerInstance = new Worker(
      new URL('../workers/pyodide.worker.ts', import.meta.url),
      { type: 'module' },
    );
  }
  return workerInstance;
}

export function runPythonSolution({
  code,
  sampleInput,
  imports,
  timeoutMs = 10_000,
  onStatus,
}: RunOptions): Promise<RunResult> {
  const safeInput = validateSampleInput(sampleInput);

  if (activeReject) {
    cancelActivePythonRun();
  }

  const runId = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const worker = getOrCreateWorker();

  return new Promise<RunResult>((resolve, reject) => {
    activeReject = reject;

    const cleanup = () => {
      if (activeTimer !== null) {
        clearTimeout(activeTimer);
        activeTimer = null;
      }
      worker.onmessage = null;
      worker.onerror = null;
      if (activeReject === reject) {
        activeReject = null;
      }
    };

    activeTimer = setTimeout(() => {
      cleanup();
      terminateWorker();
      onStatus?.('error');
      resolve({
        stdout: '',
        stderr: '',
        durationMs: timeoutMs,
        error: `Execution timed out after ${(timeoutMs / 1000).toFixed(0)}s (possible infinite loop in solution or input).`,
        parsedItems: [],
      });
    }, timeoutMs);

    worker.onmessage = (event: MessageEvent<WorkerOutboundMessage>) => {
      const msg = event.data;
      if (!msg) return;

      if (msg.type === 'status') {
        if (msg.phase) {
          const detail = msg.packages?.join(', ');
          onStatus?.(msg.phase, detail);
        }
        return;
      }

      if (msg.type === 'result' && msg.runId === runId) {
        cleanup();
        const stdout = msg.stdout ?? '';
        const stderr = msg.stderr ?? '';
        const error = msg.error;
        onStatus?.(error ? 'error' : 'done');
        resolve({
          stdout,
          stderr,
          durationMs: msg.durationMs ?? 0,
          ...(error ? { error } : {}),
          parsedItems: error ? [] : parseRunOutput(stdout),
        });
      }
    };

    worker.onerror = (err) => {
      cleanup();
      terminateWorker();
      onStatus?.('error');
      resolve({
        stdout: '',
        stderr: '',
        durationMs: 0,
        error: err.message || 'Python worker crashed unexpectedly.',
        parsedItems: [],
      });
    };

    onStatus?.('loading-runtime');
    worker.postMessage({
      type: 'run',
      runId,
      code,
      sampleInput: safeInput,
      imports,
    });
  });
}
