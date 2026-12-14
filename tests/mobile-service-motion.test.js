import { deckTiming, deckPhases } from '../src/anim/reify/site.js';
import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { projectPose } from '../src/seo/mobile-service-motion.js';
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
    'app-development': ['styleiq', 'recz-mobile', 'naturprodukte'],
    'web-apps': ['transpara', 'customer-portal', 'team-workflow'],
  };
  for (const base of ['/', '/tanja/']) {
    for (const locale of ['de', 'en']) {
      for (const [service, ids] of Object.entries(cases)) {
        const page = getPage(service);
        const html = renderPage(template, page, locale, base, base !== '/');
        const section = html.match(/<section class="app-band app-work".*?<\/section>/s)?.[0];
        assert.ok(section);
        const cards = [...section.matchAll(/<a class="app-project-link" href="([^"]+)" data-portfolio-click="([^"]+)" aria-labelledby="([^"]+)"/g)];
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

test('phones assemble after the title clears and before the three panels separate',()=>{
  for(const [w,h] of [[320,600],[390,844],[810,1080],[1280,720],[1920,1080],[2560,1440]]){
    for (const app of [true,false]){
      const t=deckTiming(w,h,540,app);
      assert.ok(t.assemble>=540);
      if(app) assert.ok(Math.abs(t.spread-t.assemble)>=h*.6-1e-6);
      assert.ok(Math.abs(t.details-t.spread-h*.5)<1e-6);
      assert.ok(Math.abs(t.end-t.details-h*.5)<1e-6);
      assert.deepEqual(deckPhases(-1,t),[0,0,0,0]);
      assert.deepEqual(deckPhases(t.end+1,t),[1,1,1,1]);
      assert.deepEqual(deckPhases(t.details,t),[1,1,1,0]);
      assert.deepEqual(deckPhases(t.spread,t),[1,1,0,0]);
      assert.deepEqual(deckPhases(t.assemble,t),[1,0,0,0]);
    }
  }
});
