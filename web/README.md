# Advent Showcase (`web/`)

Interactive, non-technical portfolio showcase for the Advent of Code solutions in `2020/`, `2021/`, `2022/`, `2024/`, and `2025/`.

## Zero-Duplication Architecture

- Solutions remain exclusively in their original `YYYY/` directories.
- `scripts/generate-manifest.mjs` runs automatically during `predev` and `prebuild` to index all solutions into gitignored JSON payloads under `public/generated/`.
- Python solutions execute client-side in an isolated Pyodide WebAssembly Web Worker with a read-only `open()` shim redirecting file reads to the editable sample input.

## Local Commands

Run from the repository root:

```bash
npm --prefix web test       # Run unit & catalog integration tests
npm --prefix web run dev    # Start Vite dev server on http://localhost:5173
npm --prefix web run build  # Generate manifests, type-check, and build web/dist/
```

## Deploying to Netlify

The root [`netlify.toml`](../netlify.toml) is already configured for zero-setting Netlify builds:

- **Build command**: `npm --prefix web ci && npm --prefix web run build`
- **Publish directory**: `web/dist`
- **Node version**: `22`
- **Routing & Headers**: SPA fallback (`/* -> /index.html`), `404` preservation for missing `/generated/*` files, security headers, and cache-control rules.

### Option 1: Git Auto-Deploy (Recommended)

1. Push this repository (including `netlify.toml`, `web/`, and `2020/`–`2025/`) to GitHub.
2. In Netlify, choose **Add new site → Import an existing project** and select the GitHub repository.
3. Keep the build settings detected from `netlify.toml` (leave **Base directory** blank so Netlify rebuilds whenever you add solutions in `2025/` or other year folders) and click **Deploy site**.

### Option 2: Manual CLI Deploy

From the repository root:

```bash
npm --prefix web run build
npx netlify-cli deploy --prod
```
