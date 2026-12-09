import { useEffect, useMemo, useState } from 'react';
import { Pause, Play, RotateCcw, StepForward } from 'lucide-react';

interface DialStep {
  instruction: string;
  direction: 'L' | 'R';
  distance: number;
  startPos: number;
  endPos: number;
  landedZero: boolean;
  zeroCrossings: number;
}

function parseDialSteps(input: string): DialStep[] {
  const lines = input
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  const steps: DialStep[] = [];
  let pos = 50;

  for (const line of lines) {
    const dir = line[0]?.toUpperCase();
    if (dir !== 'L' && dir !== 'R') continue;
    const dist = Number.parseInt(line.slice(1), 10);
    if (Number.isNaN(dist)) continue;

    const startPos = pos;
    let nextPos: number;
    let zeroCrossings: number;

    if (dir === 'R') {
      const rawNext = pos + dist;
      zeroCrossings = Math.floor(rawNext / 100) - Math.floor(pos / 100);
      nextPos = ((rawNext % 100) + 100) % 100;
    } else {
      const rawTarget = pos - dist;
      zeroCrossings = Math.floor((pos - 1) / 100) - Math.floor((rawTarget - 1) / 100);
      nextPos = ((rawTarget % 100) + 100) % 100;
    }

    steps.push({
      instruction: `${dir}${dist}`,
      direction: dir,
      distance: dist,
      startPos,
      endPos: nextPos,
      landedZero: nextPos === 0,
      zeroCrossings,
    });
    pos = nextPos;
  }

  return steps;
}

export default function SafeDialVisualizer({ sampleInput }: { sampleInput: string }) {
  const steps = useMemo(() => parseDialSteps(sampleInput), [sampleInput]);
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    setStepIndex(0);
    setIsPlaying(false);
  }, [sampleInput]);

  useEffect(() => {
    if (!isPlaying) return undefined;
    if (stepIndex >= steps.length) {
      setIsPlaying(false);
      return undefined;
    }
    const timer = setTimeout(() => {
      setStepIndex((prev) => Math.min(prev + 1, steps.length));
    }, 650);
    return () => clearTimeout(timer);
  }, [isPlaying, stepIndex, steps.length]);

  const applied = steps.slice(0, stepIndex);
  const currentPos = applied.length > 0 ? applied[applied.length - 1].endPos : 50;
  const activeStep = applied.length > 0 ? applied[applied.length - 1] : null;
  const part1Count = applied.filter((s) => s.landedZero).length;
  const part2Count = applied.reduce((acc, s) => acc + s.zeroCrossings, 0);

  const angleDeg = (currentPos / 100) * 360;
  const tickMarks = Array.from({ length: 20 }, (_, i) => i * 5);

  return (
    <div className="rounded-xl border border-[#1e293b] bg-[#081523] p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#ec4899]">
            Interactive Visual Simulation
          </span>
          <h3 className="text-base font-bold text-white">0–99 Safe Dial Tracker</h3>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              if (stepIndex >= steps.length) setStepIndex(0);
              setIsPlaying((prev) => !prev);
            }}
            disabled={steps.length === 0}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-[#ec4899] text-white hover:bg-[#db2777] shadow-lg shadow-[#ec4899]/20 disabled:opacity-40 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? 'Pause' : stepIndex >= steps.length ? 'Replay' : 'Animate'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setStepIndex((prev) => Math.min(prev + 1, steps.length));
            }}
            disabled={stepIndex >= steps.length}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-[#0d1c2d] hover:border-[#06b6d4]/50 text-slate-200 border border-[#1e293b] disabled:opacity-40 transition-colors"
          >
            <StepForward className="w-3.5 h-3.5" />
            <span>Step</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setStepIndex(0);
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-[#0d1c2d] hover:border-[#06b6d4]/50 text-slate-300 border border-[#1e293b] transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-6 items-center">
        <div className="flex justify-center">
          <svg viewBox="0 0 200 200" className="w-48 h-48 select-none">
            <circle
              cx="100"
              cy="100"
              r="86"
              fill="#051424"
              stroke="#1e293b"
              strokeWidth="2"
            />
            {tickMarks.map((tick) => {
              const rad = ((tick / 100) * 360 - 90) * (Math.PI / 180);
              const x1 = 100 + Math.cos(rad) * 74;
              const y1 = 100 + Math.sin(rad) * 74;
              const x2 = 100 + Math.cos(rad) * 82;
              const y2 = 100 + Math.sin(rad) * 82;
              const isZero = tick === 0;
              return (
                <g key={tick}>
                  <line
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={isZero ? '#ec4899' : 'rgba(148,163,184,0.45)'}
                    strokeWidth={isZero ? 3 : 1.5}
                  />
                  {tick % 25 === 0 && (
                    <text
                      x={100 + Math.cos(rad) * 62}
                      y={100 + Math.sin(rad) * 62 + 3.5}
                      textAnchor="middle"
                      fontSize="10"
                      fontFamily="JetBrains Mono, monospace"
                      fill={isZero ? '#ec4899' : '#94a3b8'}
                      fontWeight={isZero ? '700' : '500'}
                    >
                      {tick}
                    </text>
                  )}
                </g>
              );
            })}

            <g
              style={{
                transform: `rotate(${angleDeg}deg)`,
                transformOrigin: '100px 100px',
                transition: 'transform 380ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <line
                x1="100"
                y1="100"
                x2="100"
                y2="28"
                stroke={currentPos === 0 ? '#ec4899' : '#06b6d4'}
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <circle
                cx="100"
                cy="28"
                r="4"
                fill={currentPos === 0 ? '#ec4899' : '#06b6d4'}
              />
            </g>

            <circle cx="100" cy="100" r="24" fill="#0d1c2d" stroke="#1e293b" />
            <text
              x="100"
              y="105"
              textAnchor="middle"
              fontSize="16"
              fontWeight="700"
              fontFamily="JetBrains Mono, monospace"
              fill={currentPos === 0 ? '#ec4899' : '#f8fafc'}
            >
              {currentPos}
            </text>
          </svg>
        </div>

        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-2.5">
            <div className="p-3 rounded-xl bg-[#051424] border border-[#1e293b]">
              <div className="text-[11px] text-slate-400">Step</div>
              <div className="font-mono text-lg font-bold text-white">
                {stepIndex}/{steps.length}
              </div>
            </div>
            <div className="p-3 rounded-xl bg-[#ec4899]/10 border border-[#ec4899]/30">
              <div className="text-[11px] text-[#ec4899]/90">Zero Stops (P1)</div>
              <div className="font-mono text-lg font-bold text-[#ec4899]">{part1Count}</div>
            </div>
            <div className="p-3 rounded-xl bg-[#06b6d4]/10 border border-[#06b6d4]/30">
              <div className="text-[11px] text-[#06b6d4]/90">All Clicks at 0 (P2)</div>
              <div className="font-mono text-lg font-bold text-[#06b6d4]">{part2Count}</div>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-[#051424] border border-[#1e293b] text-xs text-slate-300">
            {activeStep ? (
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span>
                  Turned{' '}
                  <strong className="font-mono text-white">{activeStep.instruction}</strong> from{' '}
                  <span className="font-mono text-slate-200">{activeStep.startPos}</span> →{' '}
                  <span className="font-mono text-[#06b6d4]">{activeStep.endPos}</span>
                </span>
                {activeStep.zeroCrossings > 0 && (
                  <span className="px-2 py-0.5 rounded-full bg-[#ec4899]/15 text-[#ec4899] border border-[#ec4899]/30 font-medium">
                    +{activeStep.zeroCrossings} zero{' '}
                    {activeStep.zeroCrossings === 1 ? 'hit' : 'hits'}
                  </span>
                )}
              </div>
            ) : (
              <span>Dial initialized at position 50. Press Animate or Step to trace rotations.</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
