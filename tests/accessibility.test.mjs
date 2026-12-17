import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

const [html, app] = await Promise.all([
  readFile(new URL('../index.html', import.meta.url), 'utf8'),
  readFile(new URL('../src/app.mjs', import.meta.url), 'utf8')
]);

test('language toggle exposes its initial unpressed state', () => {
  assert.match(html, /id="language"[^>]*aria-pressed="false"/);
});

test('language toggle updates its pressed state with the selected language', () => {
  assert.match(app, /document\.documentElement\.lang=lang\?'ar':'en'/);
  assert.match(app, /document\.documentElement\.dir=lang\?'rtl':'ltr'/);
  assert.match(app, /setAttribute\('aria-pressed',String\(lang===1\)\)/);
});
