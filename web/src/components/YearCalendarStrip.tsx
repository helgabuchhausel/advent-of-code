import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import type { PuzzleSummary } from '../types/catalog';

interface YearCalendarStripProps {
  selectedYear: number | 'all';
  years: number[];
  puzzles: PuzzleSummary[];
  onSelectYear: (year: number) => void;
}

export default function YearCalendarStrip({
  selectedYear,
  years,
  puzzles,
  onSelectYear,
}: YearCalendarStripProps) {
  if (selectedYear === 'all') {
    return (
      <section className="rounded-2xl border border-[#1e293b] bg-[#0d1c2d] p-6 shadow-xl sm:p-8">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-lg font-bold tracking-tight text-white sm:text-xl">
              Multi-Year Progress Map
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Select a year to open its interactive 25-day Advent calendar.
            </p>
          </div>
          <span className="text-xs font-semibold text-[#ec4899]">
            Click any year row to filter
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {years.map((year) => {
            const yearPuzzles = puzzles.filter((p) => p.year === year);
            const completed = yearPuzzles.filter((p) => p.status === 'completed').length;
            const templates = yearPuzzles.filter((p) => p.status === 'template').length;
            const pct = Math.round((completed / 25) * 100);
            const primaryLang = yearPuzzles[0]?.language === 'typescript' ? 'TypeScript' : 'Python';

            return (
              <button
                key={year}
                type="button"
                onClick={() => onSelectYear(year)}
                className="group rounded-xl border border-[#1e293b] bg-[#051424]/70 p-4 text-left transition hover:border-[#06b6d4]/60 hover:bg-[#051424]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-base font-bold text-white group-hover:text-[#06b6d4] transition-colors">
                    {year}
                  </span>
                  <span className="rounded-full border border-[#06b6d4]/30 bg-[#06b6d4]/10 px-2.5 py-0.5 text-xs font-semibold text-[#06b6d4]">
                    {primaryLang}
                  </span>
                </div>
                <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="progress-gradient-telemetry h-full rounded-full"
                    style={{ width: `${Math.max(pct, completed > 0 ? 8 : 0)}%` }}
                  />
                </div>
                <div className="mt-2.5 flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#ec4899]">{completed} solved</span>
                  {templates > 0 && (
                    <span className="font-medium text-slate-400">+{templates} WIP</span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </section>
    );
  }

  const yearMap = new Map<number, PuzzleSummary>();
  for (const puzzle of puzzles) {
    if (puzzle.year === selectedYear) {
      yearMap.set(puzzle.day, puzzle);
    }
  }

  const days = Array.from({ length: 25 }, (_, i) => i + 1);

  return (
    <section className="rounded-2xl border border-[#1e293b] bg-[#0d1c2d] p-6 shadow-xl sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
        <div>
          <h2 className="text-lg font-bold tracking-tight text-white">
            {selectedYear} Advent Calendar
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Highlighted magenta tiles are completed solutions you can open and run.
          </p>
        </div>
        <div className="flex items-center gap-4 text-xs text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-[#ec4899] inline-block" />
            Solved
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm border border-[#1e293b] bg-[#051424] inline-block" />
            Template
          </span>
        </div>
      </div>

      <div className="grid grid-cols-5 sm:grid-cols-9 md:grid-cols-[repeat(13,minmax(0,1fr))] lg:grid-cols-[repeat(25,minmax(0,1fr))] gap-1.5">
        {days.map((day) => {
          const entry = yearMap.get(day);
          if (!entry) {
            return (
              <div
                key={day}
                title={`Day ${day} (not in repository)`}
                className="h-10 rounded-lg border border-[#1e293b]/60 bg-[#051424]/50 flex items-center justify-center text-xs font-mono text-slate-600 select-none"
              >
                {day}
              </div>
            );
          }

          const isDone = entry.status === 'completed';
          return (
            <Link
              key={day}
              to={`/puzzle/${entry.year}/${entry.day}`}
              title={`${entry.title} (${isDone ? 'Solved' : 'Template'})`}
              className={`h-10 rounded-lg border flex flex-col items-center justify-center text-xs font-mono transition-all ${
                isDone
                  ? 'border-[#ec4899]/45 bg-[#ec4899]/15 text-[#ec4899] hover:bg-[#ec4899]/25 hover:border-[#ec4899] hover:scale-105 shadow-[0_0_12px_rgba(236,72,153,0.18)]'
                  : 'border-[#1e293b] bg-[#051424] text-slate-400 hover:border-[#06b6d4]/50 hover:text-slate-200'
              }`}
            >
              <span className="leading-none">{day}</span>
              {isDone && <Star className="w-2.5 h-2.5 text-[#ec4899] fill-[#ec4899] mt-0.5" />}
            </Link>
          );
        })}
      </div>
    </section>
  );
}
