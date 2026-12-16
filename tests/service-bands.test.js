import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { getPage, logo } from '../src/seo/site.mjs';
import { serviceTiming } from '../src/anim/reify/site.js';
import { renderPage } from '../src/seo/render.mjs';

const template = readFileSync(new URL('../seo-page.html', import.meta.url), 'utf8');
const cases = {
  'web-development': ['rail-cycles', 'transpara', 'physio', 'recz'],
  'ux-ui-design': ['styleiq', 'recz-mobile'],
  'branding-marketing': ['alpine-brand'],
  ecommerce: ['mode-shop', 'naturprodukte'],
};

for (const [id, projects] of Object.entries(cases)) {
  test(id + ' has a localized scene, complete case links and accessible static content', () => {
    const page = getPage(id);
    for (const locale of ['de', 'en']) {
      for (const base of ['/', '/tanja/']) {
        const html = renderPage(template, page, locale, base, base !== '/');
        assert.ok(html.includes('src="' + base + logo + '"'));
        assert.doesNotMatch(html, /abuja-logo\.png/);
        const main = html.match(/<main\b[\s\S]+?<\/main>/)[0];
        assert.equal(main.match(/<h1\b/g)?.length, 1);
        assert.ok(main.includes('data-service-motion="' + id + '"'));
        assert.equal(main.match(/class="app-icon"/g)?.length, 3);
        assert.equal(main.match(/<details data-faq>/g)?.length, page[locale].faqs.length);
        const work = main.match(/<section class="service-references">(.+?)<\/section>/s)[1];
        if (id === 'ecommerce') {
          assert.equal(work.match(/<article class="service-case">/g)?.length, 2);
          assert.match(work, /<h3>House of R-Martin<\/h3>/);
          assert.match(work, /ageba-web-en\.webp.*ageba-app-en\.webp/s);
          assert.doesNotMatch(work, /ageba\.webp|\/work\/weshop\/|\/praxis\/weshop\//);
        }
        for (const project of projects) {
          assert.ok(work.includes('href="' + base + getPage(project)[locale].path.slice(1) + '"'));
          assert.ok(work.includes('data-portfolio-click="' + project + '"'));
        }
        for (const [, path] of main.matchAll(/<(?:img|image)\b[^>]*\s(?:src|href)="([^"]+)"/g)) {
          assert.ok(path.startsWith(base));
          assert.ok(existsSync(new URL('../' + path.slice(base.length), import.meta.url)), path);
        }
        const price = id === 'web-development' ? 'website-price' : page[locale].landing.pricing?.anchor;
        if (price) {
          assert.ok(main.includes('href="#' + price + '"'));
          assert.ok(main.includes('id="' + price + '"'));
        }
      }
    }
  });
}

test('the bottom of a held service scene stays visible even on short screens', () => {
  for (const [height, header, held, small] of [
    [844, 72, 315, true], [320, 72, 368, true], [1080, 84, 610, false],
    [600, 84, 540, false], [430, 84, 630, false],
  ]) {
    const { inset, travel } = serviceTiming(height, header, held, small);
    assert.ok(inset + held <= height - 16);
    if (height >= header + held + 32) assert.equal(inset, header + 16);
    assert.ok(travel > height / 2 && travel < height);
  }
});

test('app trials and RECZ demos keep visitors on the original page in both languages', () => {
  const destinations = {
    styleiq: 'https://testflight.apple.com/join/6ZRB4nmA',
    naturprodukte: 'https://testflight.apple.com/join/mq8HfGBA',
    'recz-mobile': 'https://abu-projects.github.io/RECZ/',
    recz: 'https://abu-projects.github.io/recz-search/',
    'mode-shop': 'https://demo.abudesigns.com/',
  };
  for (const locale of ['de', 'en']) {
    const render = id => renderPage(template, getPage(id), locale, '/tanja/', true);
    const mobile = render('app-development');
    const design = render('ux-ui-design');
    assert.ok(mobile.includes('/tanja/assets/imgs/work/ageba-app-en.webp'));
    assert.ok(!mobile.includes('recz-search.webp'));
    for (const [id, url] of Object.entries(destinations)) {
      const views = [render(id)];
      if (['styleiq', 'naturprodukte', 'recz-mobile'].includes(id)) views.push(mobile);
      if (['styleiq', 'recz-mobile'].includes(id)) views.push(design);
      if (['mode-shop', 'naturprodukte'].includes(id)) views.push(render('ecommerce'));
      for (const view of views) {
        const tag = view.match(/<a\b[^>]*>/g).find(a => a.includes(`href="${url}"`));
        assert.ok(tag, url);
        assert.match(tag, /target="_blank"/);
        assert.match(tag, /rel="noopener noreferrer"/);
      }
    }
  }
});

test('Website Check is available on design and development pages in both languages', () => {
  for (const id of ['web-development', 'ux-ui-design']) {
    for (const locale of ['de', 'en']) {
      const html = renderPage(template, getPage(id), locale, '/', false);
      assert.equal(html.match(/id="website-check"/g)?.length, 1);
      assert.ok(html.includes('href="https://check.abuja.ch/' + (locale === 'en' ? 'en' : '') + '"'));
    }
  }
});
