export type PuzzleLanguage = 'python' | 'typescript';

export type PuzzleStatus = 'completed' | 'template';

export type PuzzleCategory =
  | 'Logic & Math'
  | 'Grids & Maps'
  | 'Text & Parsing'
  | 'Simulation'
  | 'Data Structures';

export interface PuzzleSummary {
  id: string;
  year: number;
  day: number;
  title: string;
  summary: string;
  approach: string;
  category: PuzzleCategory;
  language: PuzzleLanguage;
  status: PuzzleStatus;
  linesOfCode: number;
  relativePath: string;
  githubUrl: string;
  aocUrl: string;
  runnableInBrowser: boolean;
  sampleInput: string;
  imports: string[];
  visualizer?: 'safe-dial';
}

export interface CatalogStats {
  totalCompleted: number;
  totalTemplates: number;
  years: number[];
  languages: PuzzleLanguage[];
  categories: PuzzleCategory[];
}

export interface CatalogIndex {
  generatedAt: string;
  stats: CatalogStats;
  puzzles: PuzzleSummary[];
}

export interface PuzzlePayload {
  id: string;
  year: number;
  day: number;
  relativePath: string;
  language: PuzzleLanguage;
  code: string;
  imports: string[];
  expectedInputFiles: string[];
}

export type RunnerPhase =
  | 'idle'
  | 'loading-runtime'
  | 'loading-packages'
  | 'running'
  | 'done'
  | 'error';

export interface ParsedOutputItem {
  label: string;
  value: string;
}

export interface RunResult {
  stdout: string;
  stderr: string;
  durationMs: number;
  error?: string;
  parsedItems: ParsedOutputItem[];
}
