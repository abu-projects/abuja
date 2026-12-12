import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { appStoryPose } from '../src/seo/mobile-service-motion.js';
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
