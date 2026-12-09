# Advent of Code

[Advent of Code](https://adventofcode.com/) is a yearly December advent calendar of small programming puzzles for a variety of skill levels that can be solved in any programming language. People use them for interview prep, practice problems, company training, and problem-solving challenges.

This repository houses solutions across multiple years alongside a zero-duplication interactive web showcase in [`web/`](web/README.md) so non-technical visitors can explore plain-English summaries and run the Python solutions live in their browser.

## Solutions Overview

| Year | Folder | Language | Completed | Templates | Total Indexed |
| :--- | :--- | :--- | :---: | :---: | :---: |
| 2025 | [`2025/`](2025/) | Python | 8 | 4 | 12 |
| 2024 | [`2024/`](2024/) | Python | 4 | 0 | 4 |
| 2022 | [`2022/`](2022/) | Python | 10 | 6 | 16 |
| 2021 | [`2021/`](2021/) | TypeScript (Angular / Ionic) | 3 | 7 | 10 |
| 2020 | [`2020/`](2020/) | Python | 9 | 0 | 9 |
| **Total** | | | **34** | **17** | **51** |

## Interactive Web Showcase (`web/`)

- **Zero source duplication**: [`web/scripts/generate-manifest.mjs`](web/scripts/generate-manifest.mjs) scans `2020/`–`2025/` during `predev` and `prebuild` and writes gitignored JSON payloads to `web/public/generated/` without copying puzzle files or republishing AoC prose/personal inputs.
- **In-browser Python execution**: Runs unmodified `.py` solutions inside an isolated [Pyodide Web Worker](web/src/workers/pyodide.worker.ts) with a read-only `open()` shim ([`pythonShim.ts`](web/src/lib/pythonShim.ts)) that pipes editable sample input to each script, automatic `numpy` loading when needed, and a 10-second execution timeout.
- **Dark Telemetry UI**: Includes a multi-year progress map, 25-day Advent calendar grid, plain-English summaries, an interactive SVG dial simulation for `2025` Day 1, and a secondary source code viewer.

## Local Development & Testing

Run from the repository root:

```bash
npm --prefix web install    # Install frontend dependencies
npm --prefix web run dev    # Generate manifest & start Vite dev server (http://localhost:5173)
npm --prefix web test       # Run unit & catalog integration tests
npm --prefix web run build  # Build production bundle into web/dist/
```

## Adding New Solutions

1. Add your solution file in the corresponding year folder (e.g., `2025/10.py`).
2. *(Optional)* Add a plain-English title, summary, approach, category, and synthetic `sampleInput` under `"2025-10"` in [`web/src/data/puzzle-meta.json`](web/src/data/puzzle-meta.json).
3. Run `npm --prefix web run dev` or `npm --prefix web run build`—the manifest generator picks up new files automatically.

## Deploying to Netlify

Root [`netlify.toml`](netlify.toml) is configured for zero-setting Netlify builds:

- **Build command**: `npm --prefix web ci && npm --prefix web run build`
- **Publish directory**: `web/dist`
- **Node version**: `22`
- **Routing & Headers**: SPA fallback (`/* -> /index.html`), `404` preservation for missing `/generated/*` files, security headers, and cache-control headers.

### Git Auto-Deploy (Recommended)

1. Push the repository to GitHub.
2. In Netlify, choose **Add new site → Import an existing project** and select this repository.
3. Leave **Base directory** blank so Netlify uses [`netlify.toml`](netlify.toml) at the root and rebuilds automatically whenever new solutions are added in `2020/`–`2025/`.

### Manual CLI Deploy

```bash
npm --prefix web run build
npx netlify-cli deploy --prod
```
