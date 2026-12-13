import test from 'node:test';
import assert from 'node:assert/strict';
import { budgetExample, calculateBudget, fitsMessage, formatCost, guides, maxCost, readProgress } from '../src/seo/guide-tools-model.mjs';
import { escape, getPage } from '../src/seo/site.mjs';
import { renderGuideTools } from '../src/seo/guide-tools.mjs';

test('Swiss reference budgets include a single build and all months of operation', () => {
  const years = 1;
  assert.deepEqual(guides.web.scenarios.map(item => calculateBudget(item, years).total), [
    [5600, 15600], [1300, 4100], [11800, 33000],
  ]);
  assert.deepEqual(guides.shop.scenarios.map(item => calculateBudget(item, years).total), [
    [4600, 9800], [11800, 29800], [29800, 74400],
  ]);
  assert.deepEqual(calculateBudget(guides.shop.scenarios[2], 3).total, [39400, 103200]);
  assert.equal(formatCost([4600, 9800], 'de'), 'CHF 4’600–9’800');
  assert.equal(formatCost([1234567, 1234567], 'de'), 'CHF 1’234’567');
  assert.equal(formatCost([4600, 9800], 'en'), 'CHF 4,600–9,800');
});

test('custom figures replace the chosen reference and allow zero', () => {
  const site = guides.web.scenarios[0];
  // Reproduce the 24-month example in the Swiss quote comparison guide.
  assert.deepEqual(calculateBudget(site, 2, '500', '150').total, [4100, 4100]);
  assert.deepEqual(calculateBudget(site, 5, '8000', '25').total, [9500, 9500]);
  assert.equal(formatCost(calculateBudget(site, 5, '8000', '25').total, 'en'), 'CHF 9,500');
  assert.deepEqual(calculateBudget(site, 1, '', '0').total, site.setup);
  assert.deepEqual(calculateBudget(site, 1, '0').total, [600, 600]);
  for (const invalid of ['-1', '0.1', 'NaN', 'Infinity', String(maxCost + 1)]) {
    assert.equal(calculateBudget(site, 1, invalid), null);
    assert.equal(calculateBudget(site, 1, '', invalid), null);
  }
  assert.equal(calculateBudget(site, 0), null);
  assert.equal(calculateBudget(null, 5), null);
});

test('checklist restores flags only when the saved format and task count match', () => {
  assert.deepEqual(readProgress('101', 3), [true, false, true]);
  for (const invalid of ['1100', '11', '1A0', '', null]) assert.equal(readProgress(invalid, 3), null);
});

for (const locale of ['de', 'en']) {
  test(`calculator and brief attribute each figure separately in ${locale}`, () => {
    const manual = locale === 'de' ? 'Eigene Eingabe' : 'Entered manually';
    for (const guide of Object.values(guides)) {
      const scenario = guide.scenarios[0];
      const term = locale === 'de' ? '1 Jahr' : '1 year';
      const example = (setup, monthly) => budgetExample(guide, scenario, calculateBudget(scenario, 1, setup, monthly), term, locale);
      const published = guide.name + ' (2026)';
      const reference = example('', '');
      assert.equal(reference.monthlySource, published);
      assert.equal(reference.buildSource, published);
      assert.ok(reference.text.includes(locale === 'de' ? 'unabhängig von ABUJA-Preisen' : 'independent of ABUJA pricing'));
      const mixed = example('0', '');
      assert.equal(mixed.buildSource, manual);
      assert.equal(mixed.monthlySource, published);
      assert.ok(mixed.text.includes('CHF 0 · ' + manual));
      const reverse = example('', '50');
      assert.equal(reverse.buildSource, published);
      assert.equal(reverse.monthlySource, manual);
      const own = example('1000', '50');
      assert.equal(own.text.includes(guide.name), false);
      assert.equal(own.text.split(manual).length, 3);
    }
  });

  test(`localised, base-aware tools for ${locale}`, () => {
    const render = id => renderGuideTools(getPage(id), locale, '/preview/');
    for (const [article, market] of [
      ['website-cost', 'web'], ['online-store-cost', 'shop'],
    ]) {
      const html = render(article);
      const intro = html.slice(0, html.indexOf('<div class="guide-budget">'));
      assert.ok(intro.includes(locale === 'de' ? 'keine Offerte von ABUJA' : 'independent of ABUJA pricing'));
      assert.ok(intro.includes(guides[market].name));
      assert.match(html, /data-build-source/);
      assert.match(html, /data-monthly-source/);
      assert.match(html, /type="checkbox" id="include-cost"/);
      assert.doesNotMatch(html, /id="include-cost"[^>]*checked/);
      assert.ok(html.includes(`href="${guides[market].url}"`));
      for (const item of guides[market].scenarios) assert.ok(html.includes(item[locale]));
      assert.ok(html.includes(locale === 'de' ? 'href="/preview/#contact-form"' : 'href="/preview/en.html#contact-form"'));
      assert.match(html, /id="cost-calculator"/);
      assert.match(html, /id="project-brief"/);
      assert.match(html, /data-copy/);
      assert.match(html, /data-download/);
      assert.doesNotMatch(html, /<form|type="submit"|data-quote/);
    }
    for (const [id, de, en] of [
      ['web-development', 'Seiten und Inhalte', 'Pages and content'],
      ['ecommerce', 'Produkte und Varianten', 'Products and variants'],
      ['app-development', 'Rollen und Aufgaben', 'Roles and tasks'],
      ['ux-ui-design', 'Stolperstellen', 'Pain points'],
      ['branding-marketing', 'Vorhandenes Material', 'Existing brand assets'],
    ]) {
      const html = render(id);
      assert.match(html, /id="project-brief"/);
      assert.match(html, /data-contact/);
      assert.doesNotMatch(html, /cost-calculator|include-cost|Beyondweb|Brackmedia/);
      assert.ok(html.includes(locale === 'de' ? de : en));
      for (const card of getPage(id)[locale].landing.cards) assert.ok(html.includes(`<option>${escape(card)}</option>`));
    }
    const brief = renderGuideTools({ type: 'service', [locale]: { heading: 'Apps & "design"' } }, locale);
    assert.match(brief, /data-project="Apps &amp; &quot;design&quot;"/);
    assert.doesNotMatch(brief, /id="cost-calculator"|id="include-cost"/);
    assert.match(render('website-relaunch'), /id="checklist-progress"/);
    assert.equal(render('privacy'), '');
  });
}

test('brief handoff respects native maxlength and the PHP multipart byte limit', () => {
  assert.equal(fitsMessage('brief', 4), false);
  assert.equal(fitsMessage('brief', 5), true);
  assert.equal(fitsMessage('ö'.repeat(5000), -1), true);
  assert.equal(fitsMessage('ö'.repeat(5001), -1), false);
  assert.equal(fitsMessage('a'.repeat(9999) + '\n', -1), false);
});
