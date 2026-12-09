import type { ParsedOutputItem } from '../types/catalog';

export const MAX_SAMPLE_INPUT_BYTES = 100_000;

/**
 * Guards sample input before sending it to the Pyodide Web Worker.
 */
export function validateSampleInput(input: unknown): string {
  if (typeof input !== 'string') {
    throw new Error('Sample input must be a text string.');
  }
  const byteLength = new TextEncoder().encode(input).byteLength;
  if (byteLength > MAX_SAMPLE_INPUT_BYTES) {
    throw new Error(
      `Sample input exceeds ${MAX_SAMPLE_INPUT_BYTES.toLocaleString()} bytes (${byteLength.toLocaleString()} bytes).`,
    );
  }
  return input;
}

/**
 * Returns the Python bootstrap script executed inside Pyodide.
 * Expects `_USER_CODE` and `_SAMPLE_INPUT` to be bound in Pyodide globals.
 * Redirects relative read-only `open(...)` calls to a fresh StringIO of `_SAMPLE_INPUT`,
 * captures stdout/stderr, and always restores builtins and streams in `finally`.
 */
export function buildRunnerBootstrap(): string {
  return `
import builtins
import io
import os
import sys
import traceback

_orig_open = builtins.open
_orig_stdout = sys.stdout
_orig_stderr = sys.stderr
_cap_out = io.StringIO()
_cap_err = io.StringIO()

def _shimmed_open(file, *args, **kwargs):
    mode = kwargs.get('mode', args[0] if args else 'r')
    mode_str = str(mode)
    is_read_only = ('r' in mode_str) and not any(flag in mode_str for flag in ('w', 'a', 'x', '+'))
    if isinstance(file, (str, os.PathLike)):
        path_str = os.fspath(file)
        is_relative_user_file = (
            not path_str.startswith('/')
            and not path_str.startswith('\\\\')
            and '/lib/' not in path_str
        )
        if is_read_only and is_relative_user_file:
            return io.StringIO(_SAMPLE_INPUT)
    return _orig_open(file, *args, **kwargs)

_run_error = ""
try:
    builtins.open = _shimmed_open
    sys.stdout = _cap_out
    sys.stderr = _cap_err
    exec_globals = {"__name__": "__main__"}
    exec(compile(_USER_CODE, "<solution.py>", "exec"), exec_globals)
except BaseException:
    _run_error = traceback.format_exc()
finally:
    builtins.open = _orig_open
    sys.stdout = _orig_stdout
    sys.stderr = _orig_stderr

(_cap_out.getvalue(), _cap_err.getvalue(), _run_error)
`.trim();
}

/**
 * Extracts readable answer highlights from raw stdout for non-technical viewers.
 */
export function parseRunOutput(stdout: string): ParsedOutputItem[] {
  const lines = String(stdout)
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  if (lines.length === 0) {
    return [];
  }

  const items: ParsedOutputItem[] = [];
  let partIndex = 1;

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];

    // Match explicit "Part 1" header followed by "Result: X"
    if (/^part\s*\d+$/i.test(line) && i + 1 < lines.length) {
      const nextLine = lines[i + 1];
      const resultMatch = nextLine.match(/^(?:result|answer|output)\s*:\s*(.+)$/i);
      items.push({
        label: line,
        value: resultMatch ? resultMatch[1].trim() : nextLine,
      });
      i += 1;
      partIndex += 1;
      continue;
    }

    // Match "Label: value"
    const colonMatch = line.match(/^([A-Za-z0-9 _-]+):\s*(.+)$/);
    if (colonMatch) {
      items.push({
        label: colonMatch[1].trim(),
        value: colonMatch[2].trim(),
      });
      continue;
    }

    // Match "<num> is the actual password." or simple numeric/value lines
    const leadingNum = line.match(/^(-?\d+(?:,\d+)*)\s+is\s+the\s+(.+?)\.?$/i);
    if (leadingNum) {
      items.push({
        label: leadingNum[2].trim(),
        value: leadingNum[1],
      });
      partIndex += 1;
      continue;
    }

    if (/^-?[\d,]+(?:\.\d+)?$/.test(line) || lines.length <= 4) {
      items.push({
        label: `Part ${partIndex}`,
        value: line,
      });
      partIndex += 1;
    }
  }

  return items.slice(0, 6);
}
