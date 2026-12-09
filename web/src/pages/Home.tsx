import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Calendar,
  Cpu,
  Search,
  Sparkles,
  Terminal,
} from 'lucide-react';
import YearCalendarStrip from '../components/YearCalendarStrip';
import type { CatalogIndex, PuzzleCategory } from '../types/catalog';

const CATEGORY_COLORS: Record<PuzzleCategory, string> = {
  'Logic & Math': 'border-[#ec4899]/30 bg-[#ec4899]/10 text-[#ec4899]',
  'Data Structures': 'border-[#ec4899]/30 bg-[#ec4899]/10 text-[#ec4899]',
  Simulation: 'border-[#ec4899]/30 bg-[#ec4899]/10 text-[#ec4899]',
  'Grids & Maps': 'border-[#06b6d4]/30 bg-[#06b6d4]/10 text-[#06b6d4]',
  'Text & Parsing': 'border-[#06b6d4]/30 bg-[#06b6d4]/10 text-[#06b6d4]',
};

export default function Home() {
  const [catalog, setCatalog] = useState<CatalogIndex | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [selectedYear, setSelectedYear] = useState<number | 'all'>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showTemplates, setShowTemplates] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch('/generated/index.json')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<CatalogIndex>;
      })
      .then((data) => {
        if (!cancelled) setCatalog(data);
      })
      .catch((err) => {
        if (!cancelled) {
          setLoadError(err instanceof Error ? err.message : 'Failed to load catalog');
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const filteredPuzzles = useMemo(() => {
    if (!catalog) return [];
    const q = searchQuery.trim().toLowerCase();

    return catalog.puzzles.filter((puzzle) => {
      if (!showTemplates && puzzle.status === 'template') return false;
      if (selectedYear !== 'all' && puzzle.year !== selectedYear) return false;
      if (selectedCategory !== 'all' && puzzle.category !== selectedCategory) return false;
      if (q) {
        const haystack = `${puzzle.title} ${puzzle.summary} ${puzzle.category} ${puzzle.year} day ${puzzle.day}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [catalog, showTemplates, selectedYear, selectedCategory, searchQuery]);

  if (loadError) {
    return (
      <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-8 text-center">
        <h2 className="text-lg font-bold text-rose-200 mb-2">Unable to load solution catalog</h2>
        <p className="text-sm text-rose-300/80">{loadError}</p>
      </div>
    );
  }

  if (!catalog) {
    return (
      <div className="space-y-8 animate-pulse">
        <div className="h-64 rounded-2xl bg-[#0d1c2d] border border-[#1e293b]" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="h-28 rounded-xl bg-[#0d1c2d] border border-[#1e293b]" />
          <div className="h-28 rounded-xl bg-[#0d1c2d] border border-[#1e293b]" />
        </div>
      </div>
    );
  }

  const { stats, puzzles } = catalog;

  return (
    <div className="space-y-8">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-2xl border border-[#1e293b] bg-[#0d1c2d] p-6 shadow-2xl sm:p-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#06b6d4]/10 blur-3xl"
        />

        <div className="relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl sm:leading-[1.12]"
          >
            Advent of Code,{' '}
            <span className="text-gradient-telemetry block sm:inline">
              Daily Holiday Logic Puzzles
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg"
          >
            Advent of Code is a yearly December advent calendar of bite-sized programming
            puzzles. Explore each challenge in plain English and run the solutions live in your
            browser.
          </motion.p>
        </div>

        {/* 2x2 Telemetry KPI Grid */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 relative z-10">
          <article className="rounded-xl border border-[#1e293b] bg-[#051424]/70 p-5 transition hover:border-[#ec4899]/40">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
              <Sparkles className="h-4 w-4 text-[#ec4899]" />
              <span>Completed Solutions</span>
            </div>
            <p className="mt-2.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {stats.totalCompleted}
            </p>
          </article>

          <article className="rounded-xl border border-[#1e293b] bg-[#051424]/70 p-5 transition hover:border-[#06b6d4]/40">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
              <Calendar className="h-4 w-4 text-[#06b6d4]" />
              <span>Years Covered</span>
            </div>
            <div className="mt-2.5 flex items-baseline gap-2">
              <span className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {stats.years.length}
              </span>
              <span className="text-sm font-medium text-slate-400">
                ({stats.years[stats.years.length - 1]}–{stats.years[0]})
              </span>
            </div>
          </article>

          <article className="rounded-xl border border-[#1e293b] bg-[#051424]/70 p-5 transition hover:border-[#ec4899]/40">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
              <Cpu className="h-4 w-4 text-[#ec4899]" />
              <span>Languages</span>
            </div>
            <p className="mt-2.5 text-lg font-bold tracking-tight text-white sm:text-xl">
              Python &amp; TypeScript
            </p>
          </article>

          <article className="rounded-xl border border-[#1e293b] bg-[#051424]/70 p-5 transition hover:border-[#06b6d4]/40">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
              <Terminal className="h-4 w-4 text-[#06b6d4]" />
              <span>Execution Mode</span>
            </div>
            <p className="mt-2.5 text-lg font-bold tracking-tight text-[#06b6d4] sm:text-xl">
              Browser WASM
            </p>
          </article>
        </div>
      </section>

      {/* Interactive Year Strip */}
      <YearCalendarStrip
        selectedYear={selectedYear}
        years={stats.years}
        puzzles={puzzles}
        onSelectYear={(y) => setSelectedYear(y)}
      />

      {/* Filter Toolbar */}
      <section className="space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedYear('all')}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-all border ${
                selectedYear === 'all'
                  ? 'bg-[#ec4899] text-white border-[#ec4899] shadow-lg shadow-[#ec4899]/20'
                  : 'bg-[#0d1c2d] text-slate-300 border-[#1e293b] hover:border-[#06b6d4]/50 hover:text-white'
              }`}
            >
              All Years
            </button>
            {stats.years.map((year) => (
              <button
                key={year}
                type="button"
                onClick={() => setSelectedYear(year)}
                className={`px-3.5 py-2 rounded-lg text-xs font-mono font-semibold transition-all border ${
                  selectedYear === year
                    ? 'bg-[#ec4899] text-white border-[#ec4899] shadow-lg shadow-[#ec4899]/20'
                    : 'bg-[#0d1c2d] text-slate-300 border-[#1e293b] hover:border-[#06b6d4]/50 hover:text-white'
                }`}
              >
                {year}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 sm:flex-initial sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search challenges..."
                className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#0d1c2d] border border-[#1e293b] text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#06b6d4]"
              />
            </div>

            <label className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-[#0d1c2d] border border-[#1e293b] text-xs text-slate-300 cursor-pointer select-none hover:border-[#06b6d4]/40 transition-colors">
              <input
                type="checkbox"
                checked={showTemplates}
                onChange={(e) => setShowTemplates(e.target.checked)}
                className="accent-[#ec4899] rounded"
              />
              <span>Show WIP templates ({stats.totalTemplates})</span>
            </label>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1 rounded-full text-xs font-medium transition-colors border ${
              selectedCategory === 'all'
                ? 'bg-[#06b6d4]/15 text-[#06b6d4] border-[#06b6d4]/40'
                : 'bg-[#0d1c2d] text-slate-400 border-[#1e293b] hover:text-slate-200'
            }`}
          >
            All Categories
          </button>
          {stats.categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors border ${
                selectedCategory === cat
                  ? 'bg-[#06b6d4]/15 text-[#06b6d4] border-[#06b6d4]/40'
                  : 'bg-[#0d1c2d] text-slate-400 border-[#1e293b] hover:text-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* 2-Column Solutions Grid */}
      {filteredPuzzles.length === 0 ? (
        <div className="rounded-xl border border-[#1e293b] bg-[#0d1c2d] p-12 text-center space-y-2">
          <p className="text-base font-semibold text-white">No matching puzzles found</p>
          <p className="text-sm text-slate-400">
            Try clearing the search query or enabling WIP templates.
          </p>
        </div>
      ) : (
        <section aria-label="Advent Solutions Grid" className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredPuzzles.map((puzzle, idx) => (
            <motion.div
              key={puzzle.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, delay: Math.min(idx * 0.02, 0.2) }}
            >
              <Link
                to={`/puzzle/${puzzle.year}/${puzzle.day}`}
                className="card-hover-telemetry group flex h-full flex-col justify-between rounded-xl border border-[#1e293b] bg-[#0d1c2d] p-6"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center rounded-md border border-[#1e293b] group-hover:border-[#ec4899]/40 bg-[#051424]/80 px-2.5 py-1 text-xs font-semibold tracking-wide text-slate-300 group-hover:text-slate-200 transition-colors">
                        {puzzle.year} • Day {String(puzzle.day).padStart(2, '0')}
                      </span>
                      {puzzle.status === 'template' && (
                        <span className="text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded bg-[#051424] text-slate-400 border border-[#1e293b]">
                          Template
                        </span>
                      )}
                    </div>

                    <span className="inline-flex items-center rounded-full border border-[#06b6d4]/30 bg-[#06b6d4]/10 px-3 py-0.5 text-xs font-medium text-[#06b6d4]">
                      {puzzle.language === 'python' ? 'Python' : 'TypeScript'}
                    </span>
                  </div>

                  <h2 className="mb-2.5 text-lg font-bold tracking-tight text-white group-hover:text-[#ec4899] transition-colors">
                    {puzzle.title}
                  </h2>

                  <p className="text-sm leading-relaxed text-slate-400 group-hover:text-slate-300 transition-colors">
                    {puzzle.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#1e293b]/80 pt-4">
                  <span
                    className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${
                      CATEGORY_COLORS[puzzle.category] ??
                      'border-[#1e293b] bg-[#051424] text-slate-300'
                    }`}
                  >
                    {puzzle.category}
                  </span>

                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#06b6d4] transition-colors group-hover:text-[#ec4899]">
                    {puzzle.runnableInBrowser ? (
                      <>
                        <span aria-hidden="true" className="text-[10px]">
                          ▶
                        </span>
                        <span>Try Live</span>
                      </>
                    ) : (
                      <>
                        <span>Inspect</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </>
                    )}
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </section>
      )}
    </div>
  );
}
