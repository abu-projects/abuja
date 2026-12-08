import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';

const root = resolve('dist-local');
const base = '/abuja/';
const server = createServer(async (request, response) => {
  try {
    let path = new URL(request.url, 'http://local').pathname;
    assert(path.startsWith(base));
    path = resolve(root, decodeURIComponent(path.slice(base.length)));
    assert(path.startsWith(root + sep) || path === root);
    if ((await stat(path)).isDirectory()) path = resolve(path, 'index.html');
    response.setHeader('Content-Type', {
      '.html': 'text/html', '.css': 'text/css', '.webp': 'image/webp', '.woff2': 'font/woff2', '.png': 'image/png',
    }[extname(path)] ?? 'application/octet-stream');
    response.end(await readFile(path));
  } catch {
    response.statusCode = 404;
    response.end('Not found');
  }
});

await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const origin = `http://127.0.0.1:${server.address().port}`;
const url = (path, rel = base) => new URL(path, new URL(rel, origin + base));
const field = (html, expression) => { assert.match(html, expression); return html.match(expression)[1]; };
const homepage = { de: 'index.html', en: 'en.html' };
const archive = { de: 'wissen/', en: 'insights/' };
const pages = new Set();
const imageUrls = new Set();

async function get(path, rel = base, type = 'text/html') {
  const u = url(path, rel);
  const response = await fetch(u);
  assert.equal(response.status, 200, u.href);
  assert.equal(response.headers.get('content-type'), type, u.href);
  return { response, href: u.href };
}

try {
  for (const [lang, home] of Object.entries(homepage)) {
    const page = await (await get(home)).response.text();
    assert.match(page, /<a href="#articles">(?:Wissen|Insights)<\/a>/);
    assert.doesNotMatch(page, /<!-- abuja:editorial -->/);
    assert.match(page, /<section[^>]+id="kontakt"[^>]*>(?:(?!<\/section>)[\s\S])*?<form\b[^>]+id="contact-form"/);
    const homeCards = [...page.matchAll(/class="editorial-card-link" href="([^"]+)"/g)].map((m) => m[1]);
    assert.equal(homeCards.length, 4);
    const { response: archiveRes, href: archiveUrl } = await get(archive[lang]);
    const archiveHtml = await archiveRes.text();
    assert.equal([...archiveHtml.matchAll(/class="editorial-card-link"/g)].length, 4);
    const other = lang === 'de' ? 'en' : 'de';
    assert.equal(url(field(archiveHtml, /rel="alternate" hreflang="[^"]+" href="([^"]+)"/), archiveUrl).href, url(archive[other]).href);
    for (const card of homeCards) {
      const { response, href } = await get(card, home);
      pages.add(href);
      const html = await response.text();
      assert.match(html, lang === 'de' ? /<html lang="de-CH">/ : /<html lang="en">/);
      assert.match(html, /name="robots" content="noindex,follow"/);
      assert.equal([...html.matchAll(/<h1>/g)].length, 1);
      const alternate = field(html, /rel="alternate" hreflang="[^"]+" href="([^"]+)"/);
      const alt = await get(alternate, href);
      const altHtml = await alt.response.text();
      const reverse = field(altHtml, /rel="alternate" hreflang="[^"]+" href="([^"]+)"/);
      assert.equal(url(reverse, alt.href).href, href);
      assert.match(html, /https:\/\/wa\.me\/41788129500/);
      assert.equal(url(field(html, /editorial-primary" href="([^"]+)"/), href).href, url(home + '#contact-form').href);
      assert.doesNotMatch(html, /utm_source=chatgpt|https:\/\/abuja\.ch\/#contact-form|\]\(&lt;https?:|\]\(https?:/);
      assert.match(html, /class="editorial-body">[\s\S]{1000,}/);
      const img = field(html, /class="editorial-cover" src="([^"]+)"/);
      const image = await get(img, href, 'image/webp');
      imageUrls.add(image.href);
      const bytes = Buffer.from(await image.response.arrayBuffer());
      assert.equal(bytes.subarray(0, 4).toString(), 'RIFF');
      assert.equal(bytes.subarray(8, 12).toString(), 'WEBP');
      assert(bytes.length < 300_000, 'Unexpectedly large editorial cover');
      await get(field(html, /rel="stylesheet" href="([^"]+)"/), href, 'text/css');
    }
  }
  assert.equal(pages.size, 8);
  assert.equal(imageUrls.size, 4);
  console.log('Verified both homepages, two archives, eight article pages, reciprocal locale links, four covers, both CTAs per page, and published-base asset URLs.');
} finally {
  server.close();
}
