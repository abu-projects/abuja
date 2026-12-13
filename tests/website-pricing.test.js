import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { renderPage } from '../src/seo/render.mjs';
import { getPage, href, locales, pageLocales } from '../src/seo/site.mjs';
import { websitePrice } from '../src/seo/website-pricing.mjs';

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
