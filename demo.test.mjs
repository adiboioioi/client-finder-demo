import { once } from 'node:events';
import assert from 'node:assert/strict';
import test from 'node:test';
import { createDemoServer } from './server.mjs';
import { opportunities, score } from './examples.mjs';

test('score adds evidence, caps at 100, and leaves unknown sites unscored', () => {
  assert.equal(score([{ points: 70 }, { points: 45 }]), 100);
  assert.equal(score(opportunities.find(lead => lead.id === 'oak-stone').findings), 75);
  assert.equal(score(opportunities.find(lead => lead.status === 'unknown').findings), 0);
});

test('demo displays fictional leads, filters opportunities and renders evidence and previews', async t => {
  const server = createDemoServer();
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => new Promise(resolve => server.close(resolve)));
  const origin = 'http://127.0.0.1:' + server.address().port;
  const request = path => fetch(origin + path);
  const dashboard = await (await request('/')).text();
  assert.match(dashboard, /Fictional data/);
  assert.match(dashboard, /Oak &amp; Stone Garden Co\./);
  const filtered = await (await request('/?q=Lavender%20Lane')).text();
  assert.match(filtered, /Lavender Lane Bakery/);
  assert.doesNotMatch(filtered, /Oak &amp; Stone Garden Co\./);
  const evidence = await (await request('/evidence/oak-stone')).text();
  assert.match(evidence, /Homepage response took 1.8 seconds/);
  assert.match(evidence, /75\/100/);
  const concept = await (await request('/preview/oak-stone')).text();
  assert.match(concept, /Fictional website concept/);
  assert.match(concept, /Crafted with care/);
  assert.equal((await request('/preview/unknown')).status, 404);
  assert.equal((await request('/api/workspace')).status, 404);
  assert.equal((await request('/.env')).status, 404);
  assert.equal((await fetch(origin + '/', { method: 'POST', body: '{}' })).status, 405);
});
