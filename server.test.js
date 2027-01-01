const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp } = require('./server');

async function withServer(fn) {
  const app = createApp();
  const server = await new Promise((resolve) => {
    const s = app.listen(0, '127.0.0.1', () => resolve(s));
  });
  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}`;
  try {
    await fn(baseUrl);
  } finally {
    await new Promise((resolve, reject) =>
      server.close((err) => (err ? reject(err) : resolve()))
    );
  }
}

test('serves index.html at root', async () => {
  await withServer(async (baseUrl) => {
    const res = await fetch(`${baseUrl}/`);
    assert.equal(res.status, 200);
    const html = await res.text();
    assert.match(html, /Graphic Design Portfolio/i);
  });
});

test('serves HTML pages with spaces and subpages', async () => {
  await withServer(async (baseUrl) => {
    const albumRes = await fetch(`${baseUrl}/Album%20Studio.html`);
    assert.equal(albumRes.status, 200);
    const portfolioRes = await fetch(`${baseUrl}/Portfolio.html`);
    assert.equal(portfolioRes.status, 200);
  });
});

test('serves static image assets with Unicode and spaces in path', async () => {
  await withServer(async (baseUrl) => {
    const url = `${baseUrl}/${encodeURI('img/hình new final/file FINAL_trang bìa .jpg')}`;
    const res = await fetch(url);
    assert.equal(res.status, 200);
    assert.match(res.headers.get('content-type') || '', /^image\//);
  });
});

test('blocks access to server config and dotfiles', async () => {
  await withServer(async (baseUrl) => {
    for (const blocked of ['/server.js', '/package.json', '/metadata.json', '/.github/workflows/static.yml']) {
      const res = await fetch(`${baseUrl}${blocked}`);
      assert.equal(res.status, 404, `Expected 404 for ${blocked}`);
    }
  });
});
