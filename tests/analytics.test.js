import assert from 'node:assert/strict';
import test from 'node:test';
import { eventParameters, observeGuideUsage, pageContext, parseConsent, resolveConfig } from '../src/analytics/core.js';

const origin = 'https://abuja.ch';
const home = new URL('/', origin);
const production = {
  PROD: true,
  VITE_ANALYTICS_ENABLED: 'true',
  VITE_GA4_MEASUREMENT_ID: 'G-TEST',
};

test('only an enabled production page with one valid tag destination can configure analytics', () => {
  assert.deepEqual(resolveConfig(production, home, home), { gaId: 'G-TEST', debug: false });
  assert.deepEqual(resolveConfig({
    ...production,
    VITE_GA4_MEASUREMENT_ID: '',
    VITE_GTM_CONTAINER_ID: 'GTM-TEST',
  }, home, home), { gtmId: 'GTM-TEST', debug: false });

  for (const [env, location, canonical] of [
    [{ ...production, PROD: false }, home, home],
    [{ ...production, MODE: "staging" }, home, home],
    [production, new URL("/tanja/", origin), home],
    [{ ...production, VITE_ANALYTICS_ENABLED: 'false' }, home, home],
    [{ ...production, VITE_GA4_MEASUREMENT_ID: 'invalid' }, home, home],
    [{ ...production, VITE_GTM_CONTAINER_ID: 'GTM-TEST' }, home, home],
    [production, new URL('https://staging.abuja.ch'), home],
    [production, home, new URL('https://legacy.example/')],
    [production, home, new URL('/?email=visitor@example.test', origin)],
  ]) assert.equal(resolveConfig(env, location, canonical), undefined);
});

test('consent accepts only unexpired, explicitly affirmative or negative choices', () => {
  const now = Date.UTC(2026, 11, 6);
  const cases = [
    [JSON.stringify({ analytics: true, savedAt: now }), true],
    [JSON.stringify({ analytics: false, savedAt: now - 1000 }), false],
    [JSON.stringify({ analytics: true, savedAt: now - 181 * 86400000 }), null],
    [JSON.stringify({ analytics: true, savedAt: now + 1000 }), null],
    [JSON.stringify({ analytics: 'true', savedAt: now }), null],
    ['corrupt', null],
    [null, null],
  ];
  for (const [raw, expected] of cases) assert.equal(parseConsent(raw, now), expected);
});

test('attribution preserves supported search origins while dropping private page and referrer URL data', () => {
  const canonical = new URL('/en/services/web-design/', origin);
  canonical.search = '?email=visitor@example.test';
  canonical.hash = 'private';
  assert.deepEqual(pageContext(canonical, 'https://www.google.ch/search?q=visitor@example.test', 'en', 'service'), {
    page_location: 'https://abuja.ch/en/services/web-design/',
    page_referrer: 'https://www.google.ch/',
    page_language: 'en',
    page_type: 'service',
  });
  assert.equal(pageContext(home, 'https://private.example.test/path', 'de-CH', 'home').page_referrer, '');
});

test('event payloads accept only documented, constrained parameters', () => {
  assert.deepEqual(eventParameters('generate_lead', {
    form_id: 'project-enquiry', email: 'visitor@example.test', message: 'private',
  }), { form_id: 'project-enquiry' });
  assert.deepEqual(eventParameters('contact_form_error', {
    form_id: 'project-enquiry', error_type: 'visitor@example.test',
  }), { form_id: 'project-enquiry' });
  assert.deepEqual(eventParameters('external_link_click', {
    destination_domain: 'https://example.test/path?secret=private',
  }), {});
  assert.equal(eventParameters('appointment_booked'), undefined);
});

test('guide engagement records only the first consented edit per tool with no input data', () => {
  const nodes = new Map();
  const root = {
    querySelectorAll(selector) {
      const elements = [new EventTarget(), new EventTarget()];
      nodes.set(selector, elements);
      return elements;
    },
  };
  const calls = [];
  let allowed = false;
  observeGuideUsage(root, () => allowed, (...args) => calls.push(args));
  const edit = node => node.dispatchEvent(new Event('input'));
  for (const [first] of nodes.values()) edit(first);
  assert.deepEqual(calls, []);
  allowed = true;
  for (const group of nodes.values()) {
    for (const element of group) {
      edit(element);
      edit(element);
    }
  }
  assert.deepEqual(calls, [
    ['website_calculator_use'], ['shop_calculator_use'], ['project_brief_use'], ['relaunch_checklist_use'],
  ]);
  for (const [name] of calls) {
    assert.deepEqual(eventParameters(name, { message: 'private', amount: 5000, done: 3, email: 'person@example.test' }), {});
  }
});
