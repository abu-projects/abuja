import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { renderPage } from '../src/seo/render.mjs';
import { services } from '../src/seo/services.mjs';
import { getPage, href, locales } from '../src/seo/site.mjs';
import { seoSite } from '../src/seo/vite.mjs';

const template = readFileSync(new URL('../seo-page.html', import.meta.url), 'utf8');

function checkNavigation(html, locale, base, current) {
  const header = html.match(/<header class="site-head">([\s\S]*?)<\/header>/)[1];
  const menus = [...header.matchAll(/<nav [^>]+>([\s\S]+?)<\/nav>/g)];
  assert.equal(menus.length, 2);
  for (const [, menu] of menus) {
    const home = current ? href(locales[locale].home, base) : '';
    for (const section of ['#projekte', '#ablauf']) assert.ok(menu.includes('href="' + home + section + '"'));
    for (const id of ['articles', 'about']) assert.ok(menu.includes('href="' + href(getPage(id)[locale].path, base) + '"'));
    const list = menu.match(/<details class="nav-services">([\s\S]+?)<\/details>/)[1];
    const targets = [...list.matchAll(/<a href="([^"]+)"/g)].map(m => m[1]);
    assert.deepEqual(targets.sort(), services.map(s => href(s[locale].path, base)).sort());
    const marked = [...menu.matchAll(/<a href="([^"]+)" aria-current="page"/g)].map(m => m[1]);
    assert.deepEqual(marked, current ? [href(current[locale].path, base)] : []);
  }
}

test('both menus link to every service, including on nested and preview URLs', () => {
  for (const base of ['/', '/tanja/']) {
    const plugin = seoSite();
    plugin.configResolved({ command: 'build', mode: 'production', base });
    for (const [locale, file] of [['de', 'index.html'], ['en', 'en.html']]) {
      const source = readFileSync(new URL('../' + file, import.meta.url), 'utf8');
      const homepage = plugin.transformIndexHtml.handler(source, { filename: '/' + file });
      checkNavigation(homepage, locale, base);
      for (const page of [...services, getPage('articles'), getPage('about')]) {
        checkNavigation(renderPage(template, page, locale, base), locale, base, page);
      }
      const cards = [...homepage.matchAll(/<article data-service="([^"]+)"[^>]*>([\s\S]*?)<\/article>/g)];
      const controls = [...homepage.matchAll(/data-service-index="(\d+)" aria-label="([^"]+)"/g)];
      assert.equal(controls.length, services.length);
      assert.deepEqual(cards.map(m => m[1]).sort(), services.map(s => s.card).sort());
      cards.forEach(([, key, body], index) => {
        const [, position, label] = controls[index];
        assert.equal(+position, index);
        assert.ok(body.includes('<span class="service-label">' + label + '</span>'));
        const linkIds = [...body.matchAll(/data-service-click="([^"]+)"/g)].map(m => m[1]);
        assert.deepEqual(linkIds, [services.find(s => s.card === key).id]);
      });
    }
  }
});
