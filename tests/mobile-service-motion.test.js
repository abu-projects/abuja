import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { projectPose, previewPose } from '../src/seo/mobile-service-motion.js';
import { getPage } from '../src/seo/site.mjs';
import { renderPage } from '../src/seo/render.mjs';

test('project cards straighten before spreading, then stay put as the page scrolls', () => {
  for (const narrow of [false, true]) {
    for (const index of [0, 1, 2]) {
      const stacked = projectPose(0, index, narrow);
      const straight = projectPose(.45, index, narrow);
      const settled = projectPose(1, index, narrow);
      assert.ok(stacked.tilt < 0 && stacked.collapse > .7);
      assert.equal(Math.abs(straight.tilt), 0);
      assert.ok(straight.collapse > 0 && straight.collapse < stacked.collapse);
      assert.equal(settled.scale, 1);
      assert.equal(settled.collapse, 0);
      assert.equal(Math.abs(settled.rotation), 0);
      assert.deepEqual(projectPose(2, index, narrow), settled);
      assert.deepEqual(projectPose(-1, index, narrow), stacked);
    }
  }
});

test('three linked project cards precede a direct enquiry and WhatsApp in either language and base', () => {
  const template = readFileSync(new URL('../seo-page.html', import.meta.url), 'utf8');
  const cases = {
    'app-development': ['styleiq', 'recz', 'naturprodukte'],
    'web-apps': ['transpara', 'customer-portal', 'team-workflow'],
  };
  for (const base of ['/', '/tanja/']) {
    for (const locale of ['de', 'en']) {
      for (const [service, ids] of Object.entries(cases)) {
        const page = getPage(service);
        const html = renderPage(template, page, locale, base, base !== '/');
        const section = html.match(/<section class="app-band app-work".*?<\/section>/s)?.[0];
        assert.ok(section);
        const cards = [...section.matchAll(/<a class="app-project" href="([^"]+)" data-portfolio-click="([^"]+)" aria-labelledby="([^"]+)"/g)];
        assert.deepEqual(cards.map(match => match[2]), ids);
        for (const [, url, id, labelledBy] of cards) {
          assert.equal(url, base + getPage(id)[locale].path.slice(1));
          for (const key of labelledBy.split(' ')) assert.ok(section.includes(`id="${key}"`));
        }
        assert.match(section, /<\/ol>.*?data-contact data-quote.*?https:\/\/wa\.me\//s);
        assert.doesNotMatch(section, /data-app-phone|app-device-stage|data-app-story/);
        assert.match(html, /class="site-head"/);
        assert.match(html, /class="site-footer"/);
        if (service === 'app-development') {
          assert.match(html, /<option selected>App<\/option>/);
          assert.ok(section.includes('src="' + base + 'assets/imgs/work/recz.webp"'));
        } else {
          assert.match(html, /<option selected>Web[ -][aA]pp &amp; [^<]+<\/option>/);
          assert.match(section, /portal-ui--1.*portal-ui--2/s);
          assert.ok(html.includes(base + getPage('web-app-cost')[locale].path.slice(1)));
        }
      }
    }
  }
});

test('preview straightens before unfolding and reverses with scroll', () => {
  const stack = previewPose(0, false);
  const open = previewPose(1, false);
  assert.ok(stack.rotateY < 0 && stack.fan > 0 && stack.spread < 40);
  assert.equal(previewPose(.25, false).spread, stack.spread);
  assert.equal(Math.abs(previewPose(.5, false).rotateY), 0);
  assert.ok(open.spread > 100);
  assert.equal(open.scale, 1);
  assert.deepEqual(previewPose(-1, false), stack);
  assert.deepEqual(previewPose(2, false), open);
  for (const [step, progress] of [0, .5, 1].entries()) {
    const { panels } = previewPose(progress, true);
    assert.equal(panels[step].slide, 0);
    assert.equal(panels[step].visibility, 1);
    assert.equal(panels.filter(panel => panel.visibility === 1).length, 1);
  }
});

test('both app heroes expose a localized service switcher and three concept screens', () => {
  const template = readFileSync(new URL('../seo-page.html', import.meta.url), 'utf8');
  const services = ['app-development', 'web-apps'];
  for (const locale of ['de', 'en']) {
    for (const id of services) {
      const html = renderPage(template, getPage(id), locale, '/tanja/', true);
      const nav = html.match(/<nav class="app-switcher"[^>]*>(.*?)<\/nav>/s)?.[1];
      assert.ok(nav);
      for (const target of services) {
        const path = '/tanja' + getPage(target)[locale].path;
        const attribute = id === target ? 'aria-current="page"' : `data-service-click="${target}"`;
        assert.ok(nav.includes(`href="${path}" ${attribute}>`));
      }
      assert.equal((nav.match(/aria-current=/g) ?? []).length, 1);
      assert.equal((html.match(/data-preview-step=/g) ?? []).length, 3);
      assert.ok(html.includes(locale === 'de' ? 'Konzept ·' : 'Concept ·'));
      if (id === 'app-development') assert.ok(html.includes('/tanja/assets/imgs/work/rail-model.webp'));
    }
  }
});
