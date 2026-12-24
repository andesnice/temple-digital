import { test } from 'node:test';
import assert from 'node:assert/strict';
import worker from './worker.mjs';

const origin = 'https://site.example';
const request = (path = '/api/public-projects', init) => new Request(origin + path, init);

test('only public fields and safe links leave the relay; visitor headers are not forwarded', async t => {
  t.mock.method(globalThis, 'fetch', async (url, options) => {
    assert.equal(url, 'https://zero-n8n.duckdns.org/webhook/personal-site-projects-v1');
    assert.deepEqual(options.headers, { Accept: 'application/json' });
    assert.equal(options.method, 'GET');
    assert.equal(options.redirect, 'error');
    assert.equal(options.cache, 'no-store');
    return Response.json({ projects: [
      { title: 'Public', summary: 'Summary', category: 'Tools', url: 'https://example.com/', secret: 'never expose' },
      { title: 'No unsafe link', url: 'javascript:alert(1)' }, null,
    ], internal: 'never expose' }, { headers: { 'Set-Cookie': 'private=never' } });
  });
  const response = await worker.fetch(request(undefined, { headers: { Cookie: 'visitor=secret', Authorization: 'Bearer private' } }), {});
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('cache-control'), 'no-store');
  assert.equal(response.headers.get('set-cookie'), null);
  assert.deepEqual(await response.json(), { projects: [
    { title: 'Public', summary: 'Summary', category: 'Tools', url: 'https://example.com/' },
    { title: 'No unsafe link' },
  ] });
});

test('write methods and arbitrary query targets never reach upstream', async t => {
  t.mock.method(globalThis, 'fetch', () => { throw new Error('must not fetch'); });
  assert.equal((await worker.fetch(request(undefined, { method: 'POST' }), {})).status, 405);
  assert.equal((await worker.fetch(request('/api/public-projects?url=https://private.example'), {})).status, 400);
});

test('errors cannot leak an upstream body or stale records; empty lists remain empty', async t => {
  const mock = t.mock.method(globalThis, 'fetch', async () => new Response('private diagnostic', { status: 500 }));
  const failure = await worker.fetch(request(), {});
  assert.equal(failure.status, 503);
  assert.equal((await failure.text()).includes('private diagnostic'), false);
  mock.mock.mockImplementation(async () => Response.json({ projects: [] }));
  assert.deepEqual(await (await worker.fetch(request(), {})).json(), { projects: [] });
  mock.mock.mockImplementation(async () => Response.json({ unexpected: 'schema changed' }));
  assert.equal((await worker.fetch(request(), {})).status, 503);
});

test('HEAD returns no body; unknown paths use only the asset binding', async t => {
  t.mock.method(globalThis, 'fetch', async () => Response.json({ projects: [] }));
  assert.equal(await (await worker.fetch(request(undefined, { method: 'HEAD' }), {})).text(), '');
  let requested;
  const response = await worker.fetch(request('/STATUS.md'), { ASSETS: { fetch: async req => {
    requested = req.url;
    return new Response('Not found', { status: 404 });
  } } });
  assert.equal(requested, origin + '/STATUS.md');
  assert.equal(response.status, 404);
});
