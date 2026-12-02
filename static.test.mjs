import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { buildStatic } from './build-static.mjs';
import { opportunities } from './examples.mjs';

test('the static demo links its dashboard, evidence, and previews under a project subpath', async () => {
  const output = await mkdtemp(join(tmpdir(), 'client-finder-static-'));
  try {
    await buildStatic(output);
    const html = await readFile(join(output, 'index.html'), 'utf8');
    assert.match(html, /src="\.\/filter\.js"/);
    assert.match(html, /data-search="oak &amp; stone garden co\./);
    assert.match(html, /data-status="needs-work"/);
    for (const { id } of opportunities) {
      assert.ok(html.includes('href="./evidence/' + id + '/"'));
      const evidence = await readFile(join(output, 'evidence', id, 'index.html'), 'utf8');
      assert.ok(evidence.includes('href="../../style.css"'));
      assert.ok(evidence.includes('href="../../preview/' + id + '/"'));
      const concept = await readFile(join(output, 'preview', id, 'index.html'), 'utf8');
      assert.ok(concept.includes('href="../../evidence/' + id + '/"'));
    }
  } finally {
    await rm(output, { recursive: true, force: true });
  }
});
