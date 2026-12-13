import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { appStoryPose, previewPose } from '../src/seo/mobile-service-motion.js';
import { getPage } from '../src/seo/site.mjs';
import { renderPage } from '../src/seo/render.mjs';

test('the same scroll position yields the same pose and a different chapter changes the screen', () => {
  for (let i=0; i<3; i++) {
    const first=appStoryPose(i+.03);
    const close=appStoryPose(i+.45);
    const back=appStoryPose(i+.97);
    assert.equal(first.chapter,i);
    assert.equal(close.zoom,1);
    assert.equal(back.zoom,0);
    assert.notEqual(first.rotateY, back.rotateY);
    assert.deepEqual(appStoryPose(i+.45),close);
    assert.ok(Math.abs(appStoryPose(i+.03,3,true).rotateY)<Math.abs(first.rotateY));
  }
  assert.equal(appStoryPose(3).chapter,2);
});
test('both existing app routes expose three text chapters and one decorative phone with the shared chrome', () => {
  const template=readFileSync(new URL('../seo-page.html',import.meta.url),'utf8');
  for (const locale of ['de','en']) {
    const page=renderPage(template,getPage('app-development'),locale,'/tanja/',true);
    assert.equal((page.match(/data-app-phone\b/g)??[]).length,1);
    assert.equal((page.match(/data-app-step\b/g)??[]).length,3);
    assert.equal((page.match(/class="app-still"/g)??[]).length,3);
    assert.match(page,/class="site-head"/);
    assert.match(page,/class="site-footer"/);
    assert.match(page,/name="interest"[\s\S]*?<option selected>App<\/option>/);
    assert.match(page,/src="\/tanja\/assets\/imgs\/work\/recz\.webp"/);
  }
});

test('web apps have their own bilingual route, three storyboard chapters and preselected enquiry', () => {
  const template = readFileSync(new URL('../seo-page.html', import.meta.url), 'utf8');
  for (const locale of ['de', 'en']) {
    const page = getPage('web-apps');
    const html = renderPage(template, page, locale, '/tanja/', true);
    assert.equal((html.match(/data-app-step/g) ?? []).length, 3);
    assert.equal((html.match(/data-app-phone/g) ?? []).length, 1);
    assert.match(html, /data-portal-story/);
    assert.ok(html.includes('/tanja' + getPage('app-development')[locale].path));
    assert.ok(html.includes('/tanja' + getPage('web-app-cost')[locale].path));
    assert.match(html, /<option selected>Web[ -][aA]pp &amp; [^<]+<\/option>/);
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
