import { readFile } from 'node:fs/promises';
import test from 'node:test';
import assert from 'node:assert/strict';

test('le build contient la page de l’application', async () => {
  const page = await readFile('dist/index.html', 'utf8');

  assert.match(page, /Build généré avec GitHub Actions/);
});
