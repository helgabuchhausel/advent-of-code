import { useState, type ReactNode } from 'react';
import { Check, Copy, ExternalLink, FileCode2 } from 'lucide-react';
import type { PuzzleLanguage } from '../types/catalog';

interface CodeViewerProps {
  code: string;
  language: PuzzleLanguage;
  relativePath: string;
  githubUrl: string;
}

const PYTHON_KEYWORDS = new Set([
  'def', 'return', 'if', 'elif', 'else', 'for', 'while', 'in', 'not', 'and', 'or',
  'import', 'from', 'as', 'with', 'try', 'except', 'finally', 'class', 'pass',
  'break', 'continue', 'True', 'False', 'None', 'lambda', 'yield',
]);

const TS_KEYWORDS = new Set([
  'import', 'from', 'export', 'class', 'interface', 'type', 'const', 'let', 'var',
  'function', 'return', 'if', 'else', 'for', 'of', 'in', 'new', 'this', 'async',
  'await', 'public', 'private', 'true', 'false', 'null', 'undefined',
]);

function highlightLine(line: string, language: PuzzleLanguage): ReactNode {
  const commentMarker = language === 'python' ? '#' : '//';
  const commentIdx = line.indexOf(commentMarker);
  const codePart = commentIdx >= 0 ? line.slice(0, commentIdx) : line;
  const commentPart = commentIdx >= 0 ? line.slice(commentIdx) : '';

  const keywords = language === 'python' ? PYTHON_KEYWORDS : TS_KEYWORDS;
  const tokens = codePart.split(/(\s+|[()[\]{}.,:=+\-*/<>]|'[^']*'|"[^"]*")/g);

  return (
    <>
      {tokens.map((tok, idx) => {
        if (!tok) return null;
        if (
          (tok.startsWith("'") && tok.endsWith("'")) ||
          (tok.startsWith('"') && tok.endsWith('"'))
        ) {
          return (
            <span key={idx} className="text-emerald-400">
              {tok}
            </span>
          );
        }
        if (keywords.has(tok)) {
          return (
            <span key={idx} className="text-[#06b6d4] font-medium">
              {tok}
            </span>
          );
        }
        if (idx >= 2 && tokens[idx - 2] === 'def' && /^[A-Za-z_][A-Za-z0-9_]*$/.test(tok)) {
          return (
            <span key={idx} className="text-sky-300">
              {tok}
            </span>
          );
        }
        if (/^\d+$/.test(tok)) {
          return (
            <span key={idx} className="text-amber-300">
              {tok}
            </span>
          );
        }
        return <span key={idx}>{tok}</span>;
      })}
      {commentPart && <span className="text-slate-500 italic">{commentPart}</span>}
    </>
  );
}

export default function CodeViewer({
  code,
  language,
  relativePath,
  githubUrl,
}: CodeViewerProps) {
  const [copied, setCopied] = useState(false);
  const lines = code.split(/\r?\n/);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <div className="overflow-hidden rounded-xl border border-[#1e293b] bg-[#051424]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1e293b] bg-[#081726] px-4 py-3">
        <div className="flex items-center gap-2.5">
          <FileCode2 className="h-4 w-4 text-slate-400" />
          <span className="font-mono text-xs font-medium text-slate-200">{relativePath}</span>
          <span className="rounded border border-[#1e293b] bg-[#0d1c2d] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            {language}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#1e293b] bg-[#0d1c2d] px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-[#06b6d4]/50 hover:text-white"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                <span className="text-emerald-300">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-slate-400" />
                <span>Copy</span>
              </>
            )}
          </button>

          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#1e293b] bg-[#0d1c2d] px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-[#06b6d4]/50 hover:text-white"
          >
            <span>GitHub</span>
            <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
          </a>
        </div>
      </div>

      <div className="overflow-x-auto py-4 font-mono text-xs sm:text-[13px] leading-6">
        <table className="w-full border-collapse">
          <tbody>
            {lines.map((line, idx) => (
              <tr key={idx} className="hover:bg-[#0d1c2d]/60">
                <td className="w-12 select-none px-4 text-right text-slate-600 align-top">
                  {idx + 1}
                </td>
                <td className="pr-6 text-slate-200 whitespace-pre">
                  {highlightLine(line, language)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
