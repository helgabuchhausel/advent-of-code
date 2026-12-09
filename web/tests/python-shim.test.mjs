import test from 'node:test';
import assert from 'node:assert/strict';
import {
  MAX_SAMPLE_INPUT_BYTES,
  buildRunnerBootstrap,
  parseRunOutput,
  validateSampleInput,
} from '../src/lib/pythonShim.ts';

test('validateSampleInput accepts valid strings and rejects oversized or non-string input', () => {
  assert.equal(validateSampleInput('L68\nR48'), 'L68\nR48');
  assert.equal(validateSampleInput(''), '');

  assert.throws(() => validateSampleInput(123), /must be a text string/i);
  assert.throws(
    () => validateSampleInput('a'.repeat(MAX_SAMPLE_INPUT_BYTES + 1)),
    /exceeds/i,
  );
});

test('buildRunnerBootstrap defines read-only open shim and restores builtins in finally', () => {
  const script = buildRunnerBootstrap();
  assert.match(script, /builtins\.open = _shimmed_open/);
  assert.match(script, /kwargs\.get\('mode'/);
  assert.match(script, /io\.StringIO\(_SAMPLE_INPUT\)/);
  assert.match(script, /finally:/);
  assert.match(script, /builtins\.open = _orig_open/);
  assert.match(script, /sys\.stdout = _orig_stdout/);
});

test('parseRunOutput extracts labeled answers and ignores empty stdout', () => {
  assert.deepEqual(parseRunOutput(''), []);
  assert.deepEqual(parseRunOutput('   \n  \n'), []);

  assert.deepEqual(parseRunOutput('514579\n241861950\n'), [
    { label: 'Part 1', value: '514579' },
    { label: 'Part 2', value: '241861950' },
  ]);

  assert.deepEqual(parseRunOutput('Part 1\nResult: 3\nPart 2\nResult: 6\n'), [
    { label: 'Part 1', value: '3' },
    { label: 'Part 2', value: '6' },
  ]);

  assert.deepEqual(parseRunOutput('3 is the actual password.\n6\n'), [
    { label: 'actual password', value: '3' },
    { label: 'Part 2', value: '6' },
  ]);
});
