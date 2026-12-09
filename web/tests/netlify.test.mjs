import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const WEB_ROOT = path.resolve(__dirname, '..');
const REPO_ROOT = path.resolve(WEB_ROOT, '..');

test('netlify.toml defines root build command, web/dist publish dir, redirects, and headers', () => {
  const tomlPath = path.join(REPO_ROOT, 'netlify.toml');
  assert.equal(fs.existsSync(tomlPath), true, 'netlify.toml must exist at repo root');

  const toml = fs.readFileSync(tomlPath, 'utf-8');
  assert.match(toml, /command\s*=\s*"npm --prefix web ci && npm --prefix web run build"/);
  assert.match(toml, /publish\s*=\s*"web\/dist"/);
  assert.match(toml, /NODE_VERSION\s*=\s*"22"/);
  assert.match(toml, /from\s*=\s*"\/generated\/\*"[\s\S]*?status\s*=\s*404/);
  assert.match(toml, /from\s*=\s*"\/\*"[\s\S]*?to\s*=\s*"\/index\.html"[\s\S]*?status\s*=\s*200/);
  assert.match(toml, /X-Frame-Options\s*=\s*"DENY"/);
  assert.match(toml, /X-Content-Type-Options\s*=\s*"nosniff"/);
  assert.match(toml, /for\s*=\s*"\/assets\/\*"[\s\S]*?immutable/);
});

test('.gitignore excludes generated outputs, build outputs, node_modules, and .netlify', () => {
  const gitignore = fs.readFileSync(path.join(REPO_ROOT, '.gitignore'), 'utf-8');
  for (const pattern of [
    'web/node_modules/',
    'web/dist/',
    'web/public/generated/',
    '.netlify/',
  ]) {
    assert.equal(gitignore.includes(pattern), true, `.gitignore must exclude ${pattern}`);
  }
});

test('favicon.svg exists and is referenced in web/index.html with metadata', () => {
  const faviconPath = path.join(WEB_ROOT, 'public', 'favicon.svg');
  assert.equal(fs.existsSync(faviconPath), true, 'web/public/favicon.svg must exist');

  const html = fs.readFileSync(path.join(WEB_ROOT, 'index.html'), 'utf-8');
  assert.match(html, /href="\/favicon\.svg"/);
  assert.match(html, /name="theme-color"\s+content="#051424"/);
  assert.match(html, /property="og:title"/);
});

test('package-lock.json includes Linux x64 native binaries for Netlify build environment', () => {
  const lockfile = fs.readFileSync(path.join(WEB_ROOT, 'package-lock.json'), 'utf-8');
  assert.equal(
    lockfile.includes('@rollup/rollup-linux-x64-gnu'),
    true,
    'package-lock.json must include @rollup/rollup-linux-x64-gnu',
  );
  assert.equal(
    lockfile.includes('@tailwindcss/oxide-linux-x64-gnu'),
    true,
    'package-lock.json must include @tailwindcss/oxide-linux-x64-gnu',
  );
});
