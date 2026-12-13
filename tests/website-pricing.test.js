import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { renderPage } from '../src/seo/render.mjs';
import { getPage, href, locales, pageLocales } from '../src/seo/site.mjs';
import { websiteMaintenance, websiteMaintenancePrice, websitePrice } from '../src/seo/website-pricing.mjs';
import { seoSite } from '../src/seo/vite.mjs';

const template = readFileSync(new URL('../seo-page.html', import.meta.url), 'utf8');
const service = getPage('web-development');

test('the website offer shows the same scope and first-year terms in the service and guides', () => {
  assert.equal(websitePrice, 'CHF 1’990');
  for (const base of ['/', '/tanja/']) {
    for (const page of [service, getPage('website-cost'), getPage('webdesign-offerten-vergleichen')]) {
      for (const locale of pageLocales(page)) {
        const output = renderPage(template, page, locale, base);
        const de = locale === 'de';
        const parts = output.split('<div class="website-price">');
        assert.equal(parts.length, 2, page.id);
        const offer = parts[1].split(/<\/div>\s*<\/div>/)[0];
        assert.ok(offer.includes(websitePrice));
        assert.match(offer, de ? /5 Seiten in einer Sprache/ : /5 pages in one language/);
        assert.match(offer, de ? /Hosting und geschäftliche E-Mail.*ersten Jahr/ : /Hosting and business email.*first year/);
        assert.match(offer, de ? /Offerte.*zweiten Jahr/ : /written quote.*year two/);
        assert.ok(offer.includes(websiteMaintenance[locale].rate));
        assert.ok(offer.includes(websiteMaintenance[locale].scope));
        assert.doesNotMatch(offer, /CHF (149|25|990)\b/);
        if (page === service) {
          assert.match(parts[0], /href="#website-price".*CHF 1’990/);
          assert.equal(output.match(/id="website-price"/g)?.length, 1);
          assert.ok(offer.includes(`href="${href(locales[locale].home, base)}#contact-form"`));
          assert.match(offer, /data-contact/);
        } else {
          assert.ok(offer.includes(`href="${href(service[locale].path, base)}#website-price"`));
          if (page.id === 'website-cost') assert.match(parts[0], /data-market="web"/);
        }
      }
    }
  }
});

test('only website maintenance has an annual starting price', () => {
  assert.equal(websiteMaintenancePrice, 'CHF 200');
  for (const locale of Object.keys(locales)) {
    const de = locale === 'de';
    const { rate, extra } = websiteMaintenance[locale];
    assert.match(rate, de ? /ab CHF 200 pro Jahr/ : /from CHF 200 per year/);
    assert.ok(renderPage(template, service, locale).includes(extra));
    for (const id of ['ecommerce', 'app-development', 'web-apps']) {
      const html = renderPage(template, getPage(id), locale);
      assert.doesNotMatch(html, /CHF 200\b/);
      assert.match(html, de ? /Wartung[^]*Aufgaben/ : /maintenance[^]*tasks/);
    }
    const filename = de ? 'index.html' : 'en.html';
    const source = readFileSync(new URL('../' + filename, import.meta.url), 'utf8');
    for (const base of ['/', '/tanja/']) {
      const plugin = seoSite();
      plugin.configResolved({ command: 'build', mode: 'production', base });
      const home = plugin.transformIndexHtml.handler(source, { filename: '/' + filename });
      assert.ok(home.includes(`href="${href(service[locale].path, base)}#website-price">${rate}</a>`));
    }
  }
});
