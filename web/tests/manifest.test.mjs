import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildCatalog,
  detectImports,
  detectStatus,
  extractOpenTargets,
  parseDayFromAngularDir,
  parseDayFromFilename,
} from '../scripts/generate-manifest.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const WEB_ROOT = path.resolve(__dirname, '..');
const REPO_ROOT = path.resolve(WEB_ROOT, '..');

test('parseDayFromFilename parses numeric and ordinal filenames and rejects invalid ones', () => {
  assert.equal(parseDayFromFilename('1.py'), 1);
  assert.equal(parseDayFromFilename('1st.py'), 1);
  assert.equal(parseDayFromFilename('2nd.py'), 2);
  assert.equal(parseDayFromFilename('3rd.py'), 3);
  assert.equal(parseDayFromFilename('10th.py'), 10);
  assert.equal(parseDayFromFilename('25.py'), 25);

  assert.equal(parseDayFromFilename('Untitled-1.py'), null);
  assert.equal(parseDayFromFilename('1.md'), null);
  assert.equal(parseDayFromFilename('1.txt'), null);
  assert.equal(parseDayFromFilename('0.py'), null);
  assert.equal(parseDayFromFilename('26.py'), null);
});

test('parseDayFromAngularDir handles ordinal folders including eightth-day typo', () => {
  assert.equal(parseDayFromAngularDir('first-day'), 1);
  assert.equal(parseDayFromAngularDir('eightth-day'), 8);
  assert.equal(parseDayFromAngularDir('eighth-day'), 8);
  assert.equal(parseDayFromAngularDir('tenth-day'), 10);
  assert.equal(parseDayFromAngularDir('home'), null);
  assert.equal(parseDayFromAngularDir('service'), null);
});

test('detectImports extracts top-level Python and TypeScript modules', () => {
  const pyImports = detectImports(
    'import sys\nimport numpy as np\nfrom collections import Counter\n# import fake',
    'python',
  );
  assert.deepEqual(pyImports, ['collections', 'numpy', 'sys']);

  const tsImports = detectImports(
    "import { Component } from '@angular/core';\nimport { FileService } from '../service/file.service';",
    'typescript',
  );
  assert.deepEqual(tsImports, ['../service/file.service', '@angular/core']);
});

test('extractOpenTargets finds hardcoded filenames across open() styles', () => {
  const targets = extractOpenTargets(
    'file = open(\'1st_day.txt\', \'r\')\nitxt = open("9th.txt", mode=\'r\').read()\nfile_path = "1.csv"',
  );
  assert.deepEqual(targets.sort(), ['1.csv', '1st_day.txt', '9th.txt']);
});

test('detectStatus distinguishes completed solutions from boilerplate templates', () => {
  const pyStubNoPrint = "file = open('10th.txt', 'r')\nlines = file.readlines()\nsum = 0";
  assert.equal(detectStatus(pyStubNoPrint, 'python'), 'template');

  const pyStub2025 = `
def part_1(file_path):
    result = 0
    try:
        with open(file_path, "r") as file:
            grid = [list(line.strip()) for line in file]
    except FileNotFoundError:
        print(f"The file file_path has vanished into the void")
        return 0
    return result

def part_2(file_path):
    result = 0
    return result

if __name__ == "__main__":
    print(f"Result: {part_1('10.txt')}")
`;
  assert.equal(detectStatus(pyStub2025, 'python'), 'template');

  const pyReal = `
def part_1(file_path):
    result = 42
    return result
print(part_1("1.txt"))
`;
  assert.equal(detectStatus(pyReal, 'python'), 'completed');

  const tsStub = `import { Component, OnInit } from '@angular/core';
@Component({ selector: 'app-fourth-day' })
export class FourthDayComponent implements OnInit {
  constructor() {}
  ngOnInit() {}
}`;
  assert.equal(detectStatus(tsStub, 'typescript'), 'template');
});

test('buildCatalog indexes all 5 years without copying markdown prose or personal input data', () => {
  const metaMap = JSON.parse(
    fs.readFileSync(path.join(WEB_ROOT, 'src', 'data', 'puzzle-meta.json'), 'utf-8'),
  );
  const { index, payloads } = buildCatalog(REPO_ROOT, metaMap);

  assert.deepEqual(index.stats.years, [2025, 2024, 2022, 2021, 2020]);
  assert.ok(index.stats.totalCompleted >= 30);
  assert.ok(index.stats.totalTemplates >= 10);

  // index.json summaries must not embed raw source code or AoC prose
  for (const puzzle of index.puzzles) {
    assert.equal('code' in puzzle, false);
    assert.ok(puzzle.title.length > 0);
    assert.ok(puzzle.summary.length > 0);
    assert.ok(payloads[puzzle.id]);
    assert.ok(payloads[puzzle.id].code.length > 0);
  }

  // Spot-check specific known solutions
  assert.equal(payloads['2022-9'].imports.includes('numpy'), true);
  assert.equal(payloads['2025-1'].expectedInputFiles.includes('1.csv'), true);
  assert.equal(index.puzzles.find((p) => p.id === '2025-10')?.status, 'template');
  assert.equal(index.puzzles.find((p) => p.id === '2021-8')?.status, 'template');
  assert.equal(index.puzzles.find((p) => p.id === '2021-1')?.status, 'completed');
});
