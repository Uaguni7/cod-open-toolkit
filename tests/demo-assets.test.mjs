import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const html = await readFile(resolve(root, 'index.html'), 'utf8');

test('public entry point declares responsive, accessible document metadata', () => {
  assert.match(html, /<html\b[^>]*\blang=["'][^"']+["']/i);
  assert.match(html, /<meta\s+name=["']viewport["']/i);
  assert.match(html, /<title>\s*[^<]+\s*<\/title>/i);
  assert.match(html, /<meta\s+name=["']description["']/i);
});

test('all local stylesheet and script entrypoints exist', async () => {
  const refs = [...html.matchAll(/<(?:script|link)\b[^>]*?(?:src|href)=["']([^"']+)["'][^>]*>/gi)]
    .map(match => match[1])
    .filter(ref => !/^(?:[a-z]+:|\/\/|#)/i.test(ref));
  assert.ok(refs.length > 0, 'expected at least one local asset reference');
  for (const ref of refs) {
    await access(resolve(root, ref.split(/[?#]/, 1)[0]));
  }
});

test('application module imports resolve to existing local files', async () => {
  const app = await readFile(resolve(root, 'src/app.mjs'), 'utf8');
  const imports = [...app.matchAll(/(?:from\s*|import\s*)["'](\.{1,2}\/[^"']+)["']/g)].map(match => match[1]);
  assert.ok(imports.length > 0, 'expected local module imports');
  for (const ref of imports) await access(resolve(root, 'src', ref));
});
