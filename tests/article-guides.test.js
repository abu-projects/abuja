import test from 'node:test';
import assert from 'node:assert/strict';
import { articles } from '../src/seo/articles.mjs';
import { renderArticleMarkdown } from '../src/seo/article-markdown.mjs';

for (const locale of ['de', 'en']) {
  test(`Price sources and relaunch steps in ${locale}`, () => {
    const guide = id => articles.find(article => article.id === id)[locale];
    const cost = guide('website-cost');
    const relaunch = guide('website-relaunch');
    const prices = renderArticleMarkdown(cost.bodyMarkdown, '/');
    const steps = renderArticleMarkdown(relaunch.bodyMarkdown, '/');
    for (const host of ['www.beyondweb.ch', 'festweb.ch', 'noevu.ch']) {
      assert.ok(prices.includes(`href="https://${host}/`));
    }
    assert.ok(prices.includes(`href="${relaunch.path}"`));
    assert.ok(steps.includes(`href="${cost.path}"`));
    assert.equal(steps.match(/<ul class="seo-checklist">/g)?.length, 5);
    assert.equal(steps.match(/<label><input type="checkbox">/g)?.length, 25);
    assert.doesNotMatch(steps, /\[ \]/);
    for (const [label] of steps.matchAll(/<label>.*?<\/label>/gs)) {
      assert.doesNotMatch(label, /<a /);
    }
  });
}
