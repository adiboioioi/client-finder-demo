import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';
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

test('hosted filters react to typing and dropdown changes without submitting the form', async () => {
  const script = await readFile(new URL('./public/filter.js', import.meta.url), 'utf8');
  const search = Object.assign(new EventTarget(), { value: '' });
  const status = Object.assign(new EventTarget(), { value: '', options: [{ value: '' }, { value: 'missing' }] });
  const form = Object.assign(new EventTarget(), { elements: { q: search, status } });
  const leads = [
    { dataset: { search: 'bakery|winchester', status: 'missing' } },
    { dataset: { search: 'studio|southampton', status: 'needs-work' } }
  ];
  const count = {};
  const empty = {};
  const location = new URL('https://example.com/client-finder-demo/');
  runInNewContext(script, {
    document: {
      querySelector: selector => ({ '.demo-filters': form, '#lead-count': count, '#lead-empty': empty })[selector],
      querySelectorAll: () => leads
    },
    history: { replaceState: (_state, _title, url) => { location.href = url.href; } },
    location, URL, URLSearchParams
  });

  search.value = 'Southampton';
  search.dispatchEvent(new Event('input'));
  assert.deepEqual(leads.map(lead => lead.hidden), [true, false]);
  assert.match(count.textContent, /^1 business /);
  assert.equal(location.searchParams.get('q'), 'Southampton');

  status.value = 'missing';
  status.dispatchEvent(new Event('change'));
  assert.deepEqual(leads.map(lead => lead.hidden), [true, true]);
  assert.equal(empty.hidden, false);
  assert.equal(location.searchParams.get('status'), 'missing');

  search.value = '';
  search.dispatchEvent(new Event('input'));
  assert.deepEqual(leads.map(lead => lead.hidden), [false, true]);
  assert.match(count.textContent, /^1 business /);
  assert.equal(empty.hidden, true);
  assert.equal(location.searchParams.has('q'), false);
  assert.equal(location.searchParams.get('status'), 'missing');

  status.value = '';
  status.dispatchEvent(new Event('change'));
  assert.deepEqual(leads.map(lead => lead.hidden), [false, false]);
  assert.match(count.textContent, /^2 businesses /);
  assert.equal(location.search, '');
});
