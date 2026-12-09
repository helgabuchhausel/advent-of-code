import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const REPO_GITHUB_BLOB_BASE = 'https://github.com/helgabuchhausel/advent-of-code/blob/main';

const ORDINAL_DAY_MAP = new Map([
  ['first-day', 1],
  ['second-day', 2],
  ['third-day', 3],
  ['fourth-day', 4],
  ['fifth-day', 5],
  ['sixth-day', 6],
  ['seventh-day', 7],
  ['eightth-day', 8],
  ['eighth-day', 8],
  ['ninth-day', 9],
  ['tenth-day', 10],
]);

/**
 * Extracts Advent of Code day (1..25) from filenames like `1.py`, `1st.py`, `10th.py`.
 * Returns null for unrelated scripts like `Untitled-1.py` or non-Python files.
 */
export function parseDayFromFilename(filename) {
  const match = String(filename).match(/^(\d+)(?:st|nd|rd|th)?\.py$/i);
  if (!match) return null;
  const day = Number.parseInt(match[1], 10);
  if (day < 1 || day > 25) return null;
  return day;
}

/**
 * Maps Angular day component directories in 2021 to numeric days.
 */
export function parseDayFromAngularDir(dirName) {
  return ORDINAL_DAY_MAP.get(String(dirName).toLowerCase()) ?? null;
}

/**
 * Extracts top-level imported module names from Python or TypeScript source code.
 */
export function detectImports(code, language) {
  const imports = new Set();
  const lines = String(code).split(/\r?\n/);

  if (language === 'python') {
    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line || line.startsWith('#')) continue;
      const fromMatch = line.match(/^from\s+([a-zA-Z0-9_]+)/);
      if (fromMatch) {
        imports.add(fromMatch[1]);
        continue;
      }
      const importMatch = line.match(/^import\s+(.+)$/);
      if (importMatch) {
        for (const part of importMatch[1].split(',')) {
          const mod = part.trim().split(/\s+as\s+/)[0].split('.')[0].trim();
          if (mod) imports.add(mod);
        }
      }
    }
  } else if (language === 'typescript') {
    for (const rawLine of lines) {
      const line = rawLine.trim();
      const tsMatch = line.match(/^import\s+.*?\s+from\s+['"]([^'"]+)['"]/);
      if (tsMatch) {
        imports.add(tsMatch[1]);
      }
    }
  }

  return Array.from(imports).sort();
}

/**
 * Finds hardcoded file names passed to Python `open(...)` or Angular `url = ...`.
 */
export function extractOpenTargets(code) {
  const targets = new Set();
  const text = String(code);

  const openRegex = /\bopen\(\s*(['"])([^'"]+)\1/g;
  for (const match of text.matchAll(openRegex)) {
    targets.add(match[2]);
  }

  const varAssignRegex = /\b(?:file_path|INPUT_FILE|url)\s*=\s*(['"])([^'"]+\.(?:txt|csv))\1/g;
  for (const match of text.matchAll(varAssignRegex)) {
    targets.add(match[2]);
  }

  return Array.from(targets);
}

/**
 * Distinguishes working solutions from starter boilerplate templates.
 */
export function detectStatus(code, language) {
  const text = String(code);

  if (language === 'python') {
    const noComments = text
      .split(/\r?\n/)
      .map((line) => line.replace(/#.*$/, ''))
      .join('\n');

    if (!/\bprint\s*\(/.test(noComments)) {
      return 'template';
    }

    const beforeMain = noComments.split(/if\s+__name__\s*==\s*['"]__main__['"]\s*:/)[0];
    const hasPartStubs = /def\s+part_1\s*\(/.test(beforeMain) && /def\s+part_2\s*\(/.test(beforeMain);
    const resultAssignments = beforeMain.match(/\bresult\s*[+\-*/]?=[^\r\n]*/g) ?? [];
    const mutatesResult = resultAssignments.some((stmt) => !/^result\s*=\s*0\s*$/.test(stmt.trim()));
    const nonErrorPrints = beforeMain.replace(
      /print\s*\([^)]*(?:vanished into the void|lack authority to view)[^)]*\)/g,
      '',
    );
    const printsInBody = /\bprint\s*\(/.test(nonErrorPrints);

    if (hasPartStubs && !mutatesResult && !printsInBody) {
      return 'template';
    }

    return 'completed';
  }

  if (language === 'typescript') {
    if (text.length < 450 && /ngOnInit\s*\(\s*\)\s*\{\s*\}/.test(text) && !/onClick1\s*\(/.test(text)) {
      return 'template';
    }
    return 'completed';
  }

  return 'completed';
}

function countNonEmptyLines(code) {
  return String(code)
    .split(/\r?\n/)
    .filter((line) => line.trim().length > 0).length;
}

/**
 * Scans the repository root for year folders and produces a split index + per-day payload map.
 * Never includes `.md` puzzle prose or `.txt`/`.csv` personal input data.
 */
export function buildCatalog(repoRoot, metaMap = {}) {
  const puzzles = [];
  const payloads = {};

  const entries = fs.readdirSync(repoRoot, { withFileTypes: true });
  const yearDirs = entries
    .filter((entry) => entry.isDirectory() && /^\d{4}$/.test(entry.name))
    .map((entry) => Number.parseInt(entry.name, 10))
    .sort((a, b) => b - a);

  for (const year of yearDirs) {
    const yearPath = path.join(repoRoot, String(year));
    const yearItems = fs.readdirSync(yearPath, { withFileTypes: true });

    // Python solutions in YYYY/
    for (const item of yearItems) {
      if (!item.isFile()) continue;
      const day = parseDayFromFilename(item.name);
      if (day === null) continue;

      const relativePath = `${year}/${item.name}`;
      const fullPath = path.join(yearPath, item.name);
      const code = fs.readFileSync(fullPath, 'utf-8');
      const id = `${year}-${day}`;
      const meta = metaMap[id] ?? {};
      const status = detectStatus(code, 'python');
      const imports = detectImports(code, 'python');
      const expectedInputFiles = extractOpenTargets(code);

      puzzles.push({
        id,
        year,
        day,
        title: meta.title ?? `Day ${day} Solution`,
        summary: meta.summary ?? `Advent of Code ${year} Day ${day} Python solution.`,
        approach: meta.approach ?? 'Solves the puzzle input using standard Python.',
        category: meta.category ?? 'Logic & Math',
        language: 'python',
        status,
        linesOfCode: countNonEmptyLines(code),
        relativePath,
        githubUrl: `${REPO_GITHUB_BLOB_BASE}/${relativePath}`,
        aocUrl: `https://adventofcode.com/${year}/day/${day}`,
        runnableInBrowser: true,
        sampleInput: meta.sampleInput ?? '',
        imports,
        ...(meta.visualizer ? { visualizer: meta.visualizer } : {}),
      });

      payloads[id] = {
        id,
        year,
        day,
        relativePath,
        language: 'python',
        code,
        imports,
        expectedInputFiles,
      };
    }

    // Angular/Ionic TypeScript components in 2021/aoc2021-main/aoc/src/app/*-day/
    const angularAppRoot = path.join(yearPath, 'aoc2021-main', 'aoc', 'src', 'app');
    if (fs.existsSync(angularAppRoot)) {
      const angularDirs = fs.readdirSync(angularAppRoot, { withFileTypes: true });
      for (const dir of angularDirs) {
        if (!dir.isDirectory()) continue;
        const day = parseDayFromAngularDir(dir.name);
        if (day === null) continue;

        const tsFilename = `${dir.name}.component.ts`;
        const fullPath = path.join(angularAppRoot, dir.name, tsFilename);
        if (!fs.existsSync(fullPath)) continue;

        const relativePath = `${year}/aoc2021-main/aoc/src/app/${dir.name}/${tsFilename}`;
        const code = fs.readFileSync(fullPath, 'utf-8');
        const id = `${year}-${day}`;
        const meta = metaMap[id] ?? {};
        const status = detectStatus(code, 'typescript');
        const imports = detectImports(code, 'typescript');
        const expectedInputFiles = extractOpenTargets(code);

        puzzles.push({
          id,
          year,
          day,
          title: meta.title ?? `Day ${day} Angular Component`,
          summary: meta.summary ?? `Advent of Code ${year} Day ${day} TypeScript/Ionic solution.`,
          approach: meta.approach ?? 'Implemented inside an Angular/Ionic page component.',
          category: meta.category ?? 'Logic & Math',
          language: 'typescript',
          status,
          linesOfCode: countNonEmptyLines(code),
          relativePath,
          githubUrl: `${REPO_GITHUB_BLOB_BASE}/${relativePath}`,
          aocUrl: `https://adventofcode.com/${year}/day/${day}`,
          runnableInBrowser: false,
          sampleInput: meta.sampleInput ?? '',
          imports,
        });

        payloads[id] = {
          id,
          year,
          day,
          relativePath,
          language: 'typescript',
          code,
          imports,
          expectedInputFiles,
        };
      }
    }
  }

  puzzles.sort((a, b) => (b.year !== a.year ? b.year - a.year : a.day - b.day));

  const completed = puzzles.filter((p) => p.status === 'completed');
  const templates = puzzles.filter((p) => p.status === 'template');

  const index = {
    generatedAt: new Date().toISOString(),
    stats: {
      totalCompleted: completed.length,
      totalTemplates: templates.length,
      years: Array.from(new Set(puzzles.map((p) => p.year))).sort((a, b) => b - a),
      languages: Array.from(new Set(puzzles.map((p) => p.language))).sort(),
      categories: Array.from(new Set(puzzles.map((p) => p.category))).sort(),
    },
    puzzles,
  };

  return { index, payloads };
}

export function writeCatalogFiles(repoRoot, webRoot) {
  const metaPath = path.join(webRoot, 'src', 'data', 'puzzle-meta.json');
  const metaMap = fs.existsSync(metaPath)
    ? JSON.parse(fs.readFileSync(metaPath, 'utf-8'))
    : {};

  const { index, payloads } = buildCatalog(repoRoot, metaMap);

  const generatedDir = path.join(webRoot, 'public', 'generated');
  const solutionsDir = path.join(generatedDir, 'solutions');

  fs.rmSync(generatedDir, { recursive: true, force: true });
  fs.mkdirSync(solutionsDir, { recursive: true });

  fs.writeFileSync(path.join(generatedDir, 'index.json'), JSON.stringify(index, null, 2));

  for (const [id, payload] of Object.entries(payloads)) {
    fs.writeFileSync(path.join(solutionsDir, `${id}.json`), JSON.stringify(payload, null, 2));
  }

  return {
    totalPuzzles: index.puzzles.length,
    completedCount: index.stats.totalCompleted,
    templateCount: index.stats.totalTemplates,
    years: index.stats.years,
  };
}

const isDirectExecution = process.argv[1] && path.resolve(process.argv[1]) === __filename;
if (isDirectExecution) {
  const webRoot = path.resolve(__dirname, '..');
  const repoRoot = path.resolve(webRoot, '..');
  const summary = writeCatalogFiles(repoRoot, webRoot);
  console.log(
    `Generated manifest: ${summary.totalPuzzles} puzzles (${summary.completedCount} completed, ${summary.templateCount} templates) across years [${summary.years.join(', ')}]`,
  );
}
