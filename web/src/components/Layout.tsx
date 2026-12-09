import type { ReactNode } from 'react';
import { Outlet } from 'react-router-dom';

const REPO_URL = 'https://github.com/helgabuchhausel/advent-of-code';

export default function Layout({ children }: { children?: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#051424] text-slate-100 relative overflow-x-hidden">
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        {children ?? <Outlet />}
      </main>

      <footer className="border-t border-[#1e293b] bg-[#051424]/90 py-6 relative z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            Single-source showcase indexed directly from{' '}
            <a
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-200 hover:text-[#ec4899] underline underline-offset-4 transition-colors"
            >
              helgabuchhausel/advent-of-code
            </a>
            .
          </p>
          <p>Python demos execute locally in your browser via WebAssembly (Pyodide).</p>
        </div>
      </footer>
    </div>
  );
}
