import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { getPage, href } from '../src/seo/site.mjs';
import { renderPage } from '../src/seo/render.mjs';

const template = readFileSync(new URL('../seo-page.html', import.meta.url), 'utf8');

for (const locale of ['de', 'en']) {
  test(`UX/UI prices, credit and market sources in ${locale}`, () => {
    const service = getPage('ux-ui-design');
    const article = getPage('ux-ui-design-cost');
    for (const base of ['/', '/tanja/']) {
      const render = page => renderPage(template, page, locale, base, base !== '/');
      const guide = render(article).match(/<article\b[^>]*>(.*?)<\/article>/s)[1];
      const page = render(service);
      const section = page.match(/<section [^>]*id="design-prices">(.*?)<\/section>/s)[1];
      assert.ok(page.includes('href="#design-prices"'));
      assert.ok(page.includes(`href="${href(article[locale].path, base)}"`));
      assert.ok(guide.includes(`href="${href(service[locale].path, base)}"`));
      const table = section.match(/<table .*?<\/table>/s)[0];
      assert.ok(guide.includes(table));
      for (const price of ['490', '690', '1’290', '1’990', '2’490']) assert.ok(table.includes('CHF ' + price));
      assert.match(table, locale === 'de' ? /Auf Anfrage/ : /On request/);
      for (const text of [guide, section]) assert.match(text, /CHF 3’990.*CHF 1’290.*CHF 2’700/);
      assert.ok(guide.includes('https://usertests.ch/'));
      assert.ok(guide.includes('https://dlm-digital.ch/'));
      assert.doesNotMatch(section, /usertests\.ch|dlm-digital\.ch/);
      for (const [id, price] of [['website-cost', '1’290'], ['app-development-cost', '1’990'], ['web-app-cost', '2’490']]) {
        const body = render(getPage(id)).match(/<article\b[^>]*>(.*?)<\/article>/s)[1];
        assert.ok(body.includes(`href="${href(article[locale].path, base)}"`));
        assert.ok(body.includes(`<strong>CHF ${price}</strong>`));
      }
    }
  });
}
