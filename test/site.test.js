import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { gunzipSync } from 'node:zlib';
import { app } from '../server/app.js';

let server, base;
const get = (path, options) => fetch(base + path, options);
before(async () => {
  server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  base = 'http://127.0.0.1:' + server.address().port;
});
after(() => server.close());

test('contact actions open the dialer or email app directly', async () => {
  const response = await get('/');
  assert.equal(response.status, 200);
  const html = await response.text();
  const js = await (await get('/main.js')).text();
  assert.doesNotMatch(html + js, /<form\b|<textarea\b|type=.submit|onsubmit|Request service|Request an estimate|Request this service/i);
  const phone = 'tel:+18885765557';
  const mail = 'mailto:Tileman4you@aol.com';
  const allowed = [phone, mail, 'tel:+19513184468'];
  for (const [, href] of (html + js).matchAll(/<a\s[^>]*?href="([^"]+)"/g)) {
    if (href.startsWith('#')) assert.ok(html.includes('id="' + href.slice(1) + '"'), href);
    else assert.ok(allowed.includes(href), href);
  }
  const contact = html.match(/<section [^>]*id="contact"[\s\S]+?<\/section>/)[0];
  assert.match(contact, /Need help now\?[\s\S]+?class="actions"[\s\S]+?precision-van.webp/);
  for (const part of [html.split('</header>')[0], contact, html.split('<footer>')[1], js]) {
    for (const link of [phone, mail]) assert.ok(part.includes('href="' + link + '"'), link);
  }
});

test('model contains vertices and five complete indexed layers', async () => {
  const response = await get('/media/kitchen.dat');
  const model = gunzipSync(Buffer.from(await response.arrayBuffer()));
  const vertices = model.readUInt32LE(0);
  const counts = Array.from({length: 5}, (_, i) => model.readUInt32LE(4 + 4*i));
  assert.ok(vertices > 0 && counts.every(n => n > 0 && n % 3 === 0));
  assert.equal(model.length, 24 + 14 * vertices + 4 * counts.reduce((a,b) => a+b, 0));
  const engine = await (await get('/engine.js')).text();
  assert.match(engine, /gl_Position/);
  assert.match(engine, /gl\.drawElements/);
});

test('all 36 fallback angles, service photos, tour poster and van are available', async () => {
  const js = await (await get('/main.js')).text();
  const tables = js.split('const services=[')[1].split('const anchors=')[0];
  const photos = Array.from(tables.matchAll(/'([a-z0-9]+(?:-[a-z0-9]+)*)'/gi), match => match[1]);
  assert.equal(new Set(photos).size, 26);
  const files = ['precision-van', 'film', ...photos];
  for (let m = 0; m < 3; m++) {
    for (let i = 0; i < 12; i++) files.push(`angle/${m}-${i}`);
  }
  for (const file of files) {
    const res = await get('/media/' + file + '.webp', { method: 'HEAD' });
    assert.equal(res.status, 200, file);
    assert.equal(res.headers.get('content-type'), 'image/webp', file);
    assert.ok(Number(res.headers.get('content-length')) > 100, file);
  }
});

test('both film formats support seeking', async () => {
  for (const format of ['mp4', 'webm']) {
    const res = await get('/media/tour.' + format, { headers: { Range: 'bytes=48-111' } });
    assert.equal(res.status, 206);
    assert.equal(res.headers.get('content-type'), 'video/' + format);
    assert.match(res.headers.get('content-range'), /^bytes 48-111\/\d+$/);
    assert.equal((await res.arrayBuffer()).byteLength, 64);
  }
});

test('only built files are public and POST is rejected', async () => {
  for (const path of ['/package.json', '/.replit', '/server/index.js', '/client/index.html', '/.git/config', '/api/contact']) {
    assert.equal((await get(path)).status, 404, path);
  }
  for (const path of ['/', '/contact', '/api/contact']) {
    assert.equal((await get(path, {method:'POST'})).status, 405);
  }
});
