import assert from 'node:assert/strict';
import test from 'node:test';
import { readFile } from 'node:fs/promises';

test('le build contient la page', async () =>
  assert.match(await readFile('dist/index.html', 'utf8'), /Build généré avec GitHub Actions/)
);
