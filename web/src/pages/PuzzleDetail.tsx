import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Code2,
  ExternalLink,
  Loader2,
  Play,
  RotateCcw,
  Sparkles,
  Square,
} from 'lucide-react';
import CodeViewer from '../components/CodeViewer';
import SafeDialVisualizer from '../components/SafeDialVisualizer';
import { cancelActivePythonRun, runPythonSolution } from '../lib/pythonRunner';
import type {
  CatalogIndex,
  PuzzlePayload,
  PuzzleSummary,
  RunResult,
  RunnerPhase,
} from '../types/catalog';

const PHASE_LABELS: Record<RunnerPhase, string> = {
  idle: 'Ready',
  'loading-runtime': 'Loading Python WebAssembly engine (~10 MB first run)...',
  'loading-packages': 'Loading NumPy scientific package...',
  running: 'Executing solution...',
  done: 'Completed',
  error: 'Execution stopped',
};

export default function PuzzleDetail() {
  const { year, day } = useParams<{ year: string; day: string }>();
  const id = year && day ? `${year}-${Number.parseInt(day, 10)}` : '';

  const [summary, setSummary] = useState<PuzzleSummary | null>(null);
  const [payload, setPayload] = useState<PuzzlePayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  const [activeTab, setActiveTab] = useState<'demo' | 'source'>('demo');
  const [sampleInput, setSampleInput] = useState('');
  const [phase, setPhase] = useState<RunnerPhase>('idle');
  const [statusDetail, setStatusDetail] = useState<string | undefined>(undefined);
  const [runResult, setRunResult] = useState<RunResult | null>(null);
  const [showRawConsole, setShowRawConsole] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setNotFound(false);
    setRunResult(null);
    setPhase('idle');
    setActiveTab('demo');

    if (!id) {
      setNotFound(true);
      setLoading(false);
      return undefined;
    }

    Promise.all([
      fetch('/generated/index.json').then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json() as Promise<CatalogIndex>;
      }),
      fetch(`/generated/solutions/${id}.json`).then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json() as Promise<PuzzlePayload>;
      }),
    ])
      .then(([indexData, payloadData]) => {
        if (cancelled) return;
        const found = indexData.puzzles.find((p) => p.id === id) ?? null;
        if (!found) {
          setNotFound(true);
        } else {
          setSummary(found);
          setPayload(payloadData);
          setSampleInput(found.sampleInput);
        }
        setLoading(false);
      })
      .catch(() => {
        if (!cancelled) {
          setNotFound(true);
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
      cancelActivePythonRun();
    };
  }, [id]);

  const handleRun = async () => {
    if (!payload || !summary || !summary.runnableInBrowser) return;
    setRunResult(null);
    setStatusDetail(undefined);

    try {
      const result = await runPythonSolution({
        code: payload.code,
        sampleInput,
        imports: payload.imports,
        timeoutMs: 10_000,
        onStatus: (nextPhase, detail) => {
          setPhase(nextPhase);
          setStatusDetail(detail);
        },
      });
      setRunResult(result);
    } catch (err) {
      setPhase('error');
      setRunResult({
        stdout: '',
        stderr: '',
        durationMs: 0,
        error: err instanceof Error ? err.message : 'Execution failed',
        parsedItems: [],
      });
    }
  };

  const isRunning =
    phase === 'loading-runtime' || phase === 'loading-packages' || phase === 'running';

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-16 rounded-2xl bg-[#0d1c2d] border border-[#1e293b]" />
        <div className="h-96 rounded-2xl bg-[#0d1c2d] border border-[#1e293b]" />
      </div>
    );
  }

  if (notFound || !summary || !payload) {
    return (
      <div className="max-w-xl mx-auto rounded-2xl border border-[#1e293b] bg-[#0d1c2d] p-10 text-center space-y-4">
        <h1 className="text-2xl font-bold text-white">Puzzle Not Found</h1>
        <p className="text-sm text-slate-400">
          No solution was indexed for {year ? `${year} Day ${day}` : 'that route'}.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#ec4899] text-white text-sm font-semibold hover:bg-[#db2777]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Showcase</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Puzzle Hero Header */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-4">
          <Link
            to="/"
            aria-label="Back to solutions"
            className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#1e293b] bg-[#0d1c2d] text-slate-300 transition-colors hover:border-[#06b6d4]/50 hover:text-white"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>

          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-full border border-[#ec4899]/40 bg-[#ec4899]/10 px-3 py-0.5 text-xs font-semibold text-[#ec4899]">
                {summary.year} · Day {String(summary.day).padStart(2, '0')}
              </span>
              <span className="inline-flex items-center rounded-full border border-[#1e293b] bg-[#0d1c2d] px-3 py-0.5 text-xs font-medium text-slate-300">
                {summary.category}
              </span>
              <span className="inline-flex items-center rounded-full border border-[#06b6d4]/40 bg-[#06b6d4]/10 px-3 py-0.5 text-xs font-semibold uppercase tracking-wide text-[#06b6d4]">
                {summary.language}
              </span>
              {summary.status === 'template' && (
                <span className="inline-flex items-center rounded-full border border-[#1e293b] bg-[#081523] px-2.5 py-0.5 text-xs text-slate-400">
                  WIP Template
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              {summary.title}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2.5 self-start md:self-center">
          <a
            href={summary.aocUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#1e293b] bg-[#0d1c2d] px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-[#06b6d4]/50 hover:text-white"
          >
            <span>Official Puzzle</span>
            <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
          </a>

          <a
            href={summary.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#1e293b] bg-[#0d1c2d] px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-[#06b6d4]/50 hover:text-white"
          >
            <span>GitHub File</span>
            <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
          </a>
        </div>
      </section>

      {/* Main Workspace Container */}
      <section className="overflow-hidden rounded-2xl border border-[#1e293b] bg-[#0d1c2d] shadow-2xl">
        <div
          role="tablist"
          className="flex items-center gap-2 border-b border-[#1e293b] px-4 pt-3 sm:px-6"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'demo'}
            onClick={() => setActiveTab('demo')}
            className={`inline-flex items-center gap-2 rounded-t-lg border-b-2 px-4 py-2.5 text-xs sm:text-sm transition-colors ${
              activeTab === 'demo'
                ? 'border-[#ec4899] bg-[#ec4899]/10 font-semibold text-[#ec4899] shadow-[inset_0_-1px_0_0_#ec4899]'
                : 'border-transparent font-medium text-slate-400 hover:text-slate-200'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>Interactive Demo</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'source'}
            onClick={() => setActiveTab('source')}
            className={`inline-flex items-center gap-2 rounded-t-lg border-b-2 px-4 py-2.5 text-xs sm:text-sm transition-colors ${
              activeTab === 'source'
                ? 'border-[#ec4899] bg-[#ec4899]/10 font-semibold text-[#ec4899] shadow-[inset_0_-1px_0_0_#ec4899]'
                : 'border-transparent font-medium text-slate-400 hover:text-slate-200'
            }`}
          >
            <Code2 className="w-4 h-4" />
            <span>Source Code ({summary.linesOfCode} lines)</span>
          </button>
        </div>

        <div className="p-4 sm:p-6 space-y-6">
          {activeTab === 'demo' ? (
            <>
              {/* Plain-English Overview */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-xl border border-[#1e293b] bg-[#081523] p-5 space-y-2">
                  <h2 className="text-[11px] font-bold uppercase tracking-wider text-[#ec4899]">
                    What This Solves
                  </h2>
                  <p className="text-sm text-slate-200 leading-relaxed">{summary.summary}</p>
                </div>

                <div className="rounded-xl border border-[#1e293b] bg-[#081523] p-5 space-y-2">
                  <h2 className="text-[11px] font-bold uppercase tracking-wider text-[#06b6d4]">
                    Solution Strategy
                  </h2>
                  <p className="text-sm text-slate-200 leading-relaxed">{summary.approach}</p>
                </div>
              </div>

              {summary.visualizer === 'safe-dial' && (
                <SafeDialVisualizer sampleInput={sampleInput} />
              )}

              {summary.runnableInBrowser ? (
                <div className="rounded-xl border border-[#1e293b] bg-[#081523] p-5 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-sm font-bold text-[#06b6d4]">&gt;_</span>
                        <h3 className="text-base font-bold text-white">Live Browser Playground</h3>
                      </div>
                      <p className="text-xs text-slate-400">
                        Executes the exact file{' '}
                        <code className="font-mono text-slate-200 bg-[#0d1c2d] px-1.5 py-0.5 rounded border border-[#1e293b]">
                          {payload.relativePath}
                        </code>{' '}
                        in your browser—edit the sample input below and click Run.
                      </p>
                    </div>

                    <div className="flex items-center gap-2.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => setSampleInput(summary.sampleInput)}
                        disabled={isRunning}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#1e293b] bg-[#0d1c2d] px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-slate-600 disabled:opacity-40"
                      >
                        <RotateCcw className="w-3.5 h-3.5 text-slate-400" />
                        <span>Reset Sample</span>
                      </button>

                      {isRunning ? (
                        <button
                          type="button"
                          onClick={cancelActivePythonRun}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-rose-500 hover:bg-rose-400 px-4 py-2 text-xs font-bold text-white transition-colors"
                        >
                          <Square className="w-3.5 h-3.5 fill-white" />
                          <span>Cancel</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={handleRun}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#ec4899] hover:bg-[#db2777] px-4 py-2 text-xs font-bold text-white shadow-lg shadow-[#ec4899]/25 transition-all active:scale-[0.98]"
                        >
                          <Play className="w-3.5 h-3.5 fill-current" />
                          <span>Run Solution Live</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Sample Input */}
                  <div className="space-y-2">
                    <label
                      htmlFor="sample-input-box"
                      className="block text-xs text-slate-400"
                    >
                      Sample Input (automatically piped to{' '}
                      <code className="font-mono text-slate-200">
                        {payload.expectedInputFiles[0] ?? 'input.txt'}
                      </code>
                      )
                    </label>
                    <textarea
                      id="sample-input-box"
                      rows={6}
                      value={sampleInput}
                      onChange={(e) => setSampleInput(e.target.value)}
                      spellCheck={false}
                      className="w-full rounded-xl border border-[#1e293b] bg-[#051424] p-4 font-mono text-sm text-slate-100 leading-relaxed resize-y focus:border-[#06b6d4] focus:outline-none focus:ring-1 focus:ring-[#06b6d4]"
                    />
                  </div>

                  {/* Status Banner */}
                  {phase !== 'idle' && (
                    <div
                      className={`flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl border text-xs ${
                        phase === 'error'
                          ? 'bg-rose-500/10 border-rose-500/30 text-rose-200'
                          : phase === 'done'
                          ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200'
                          : 'bg-[#06b6d4]/10 border-[#06b6d4]/30 text-[#06b6d4]'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        {isRunning && <Loader2 className="w-4 h-4 animate-spin" />}
                        {phase === 'done' && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                        {phase === 'error' && <AlertTriangle className="w-4 h-4 text-rose-400" />}
                        <span>
                          {PHASE_LABELS[phase]}
                          {statusDetail ? ` (${statusDetail})` : ''}
                        </span>
                      </div>
                      {runResult && (
                        <span className="font-mono text-[11px] opacity-80">
                          {runResult.durationMs}ms
                        </span>
                      )}
                    </div>
                  )}

                  {/* Formatted Results + Telemetry Output Console */}
                  {runResult && (
                    <div className="space-y-3 pt-1">
                      {runResult.error ? (
                        <div className="rounded-xl border border-rose-500/30 bg-rose-950/30 p-4">
                          <div className="text-xs font-semibold text-rose-300 mb-1.5">
                            Runtime Note
                          </div>
                          <pre className="font-mono text-xs text-rose-200 whitespace-pre-wrap overflow-x-auto">
                            {runResult.error}
                          </pre>
                        </div>
                      ) : (
                        <>
                          {runResult.parsedItems.length > 0 && (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                              {runResult.parsedItems.map((item, idx) => (
                                <div
                                  key={idx}
                                  className="rounded-xl border border-[#06b6d4]/30 bg-[#051424] p-4"
                                >
                                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#06b6d4] mb-1">
                                    {item.label}
                                  </div>
                                  <div className="font-mono text-xl font-bold text-white break-all">
                                    {item.value}
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}

                          <div className="rounded-xl border border-[#1e293b] bg-[#051424] p-4 space-y-2">
                            <div className="flex items-center justify-between text-[11px] font-mono">
                              <span className="font-semibold uppercase tracking-wider text-[#06b6d4]">
                                Stdout · Execution Result
                              </span>
                              <div className="flex items-center gap-3">
                                <span className="text-slate-500">{runResult.durationMs}ms</span>
                                {runResult.parsedItems.length > 0 && (
                                  <button
                                    type="button"
                                    onClick={() => setShowRawConsole((prev) => !prev)}
                                    className="text-slate-400 hover:text-white underline underline-offset-2"
                                  >
                                    {showRawConsole ? 'Hide' : 'Show'}
                                  </button>
                                )}
                              </div>
                            </div>
                            {(showRawConsole || runResult.parsedItems.length === 0) && (
                              <pre className="font-mono text-sm text-emerald-400 whitespace-pre-wrap overflow-x-auto">
                                {runResult.stdout || '(No output printed)'}
                              </pre>
                            )}
                          </div>
                        </>
                      )}
                    </div>
                  )}
                </div>
              ) : (
                <div className="rounded-xl border border-[#1e293b] bg-[#081523] p-6 space-y-3">
                  <h2 className="text-base font-bold text-white">
                    Angular / Ionic Component (2021)
                  </h2>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    The 2021 solutions were built as interactive mobile pages using Angular and
                    Ionic rather than standalone Python scripts. You can inspect the exact
                    TypeScript logic in the <strong>Source Code</strong> tab or browse the full
                    app on GitHub.
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setActiveTab('source')}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-[#ec4899] text-white hover:bg-[#db2777]"
                    >
                      <Code2 className="w-3.5 h-3.5" />
                      <span>Inspect TypeScript Code</span>
                    </button>
                    <a
                      href={summary.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium bg-[#0d1c2d] hover:border-[#06b6d4]/50 border border-[#1e293b] text-slate-200"
                    >
                      <span>Open on GitHub</span>
                      <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                    </a>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="space-y-4">
              {payload.imports.length > 0 && (
                <div className="flex flex-wrap items-center gap-2.5 text-xs text-slate-400">
                  <span>Detected imports:</span>
                  {payload.imports.map((imp) => (
                    <code
                      key={imp}
                      className="rounded-md border border-[#1e293b] bg-[#051424] px-2.5 py-1 font-mono text-xs font-medium text-[#06b6d4]"
                    >
                      {imp}
                    </code>
                  ))}
                </div>
              )}
              <CodeViewer
                code={payload.code}
                language={payload.language}
                relativePath={payload.relativePath}
                githubUrl={summary.githubUrl}
              />
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
