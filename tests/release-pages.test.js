import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { catalog, pageLocales, getPage, locales } from '../src/seo/site.mjs';
import { seoSite } from '../src/seo/vite.mjs';
import { renderPage } from '../src/seo/render.mjs';

const serviceCount = catalog.filter(page => page.type === 'service').length;
const template = readFileSync(new URL('../seo-page.html', import.meta.url), 'utf8');

test('all service and project references work in production and under the preview prefix', () => {
  for (const base of ['/', '/tanja/']) {
    for (const page of catalog.filter(p => ['service', 'project', 'service-hub'].includes(p.type))) {
      for (const locale of Object.keys(locales)) {
        const output = renderPage(template, page, locale, base, base !== '/');
        const main = output.match(/<main\b[\s\S]+?<\/main>/)[0];
        assert.doesNotMatch(main, /undefined|\[object Object\]/);
        const ids = [...main.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
        assert.equal(ids.length, new Set(ids).size, page.id);
        for (const [,path] of main.matchAll(/<a\b[^>]*\shref="(\/[^"#?]*)/g)) {
          assert.ok(catalog.some(p => p[locale] && base + p[locale].path.slice(1) === path), page.id + ' → ' + path);
        }
        if (page.type === 'service') {
          assert.ok(ids.includes('project-brief'));
          assert.ok(!ids.includes('cost-calculator'));
          assert.ok(!ids.includes('include-cost'));
          const demo = page[locale].landing.demo;
          if (demo) assert.ok(main.includes('href="' + getPage(demo.id)[locale].externalUrl + '"'));
        }
      }
    }
  }
});

test('articles have a matching visible revision and structured author, working archive and calculator anchors', () => {
  for (const locale of Object.keys(locales)) {
    const archive = renderPage(template, getPage('articles'), locale);
    for (const article of catalog.filter(p => p.type === 'article' && pageLocales(p).includes(locale))) {
      const output = renderPage(template, article, locale);
      const data = JSON.parse(output.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1]);
      const entity = data['@graph'].find(node => node['@type'] === 'Article');
      assert.ok(entity.author['@id'].endsWith('#organization'));
      assert.equal(entity.dateModified, article.dateModified);
      if (article.dateModified) assert.ok(output.includes('<time datetime="' + article.dateModified + '">'));
      assert.equal(archive.split('href="' + article[locale].path + '"').length, 2);
      if (['website-cost','online-store-cost'].includes(article.id)) {
        assert.match(output, /href="#cost-calculator"/);
        assert.match(output, /id="cost-calculator"/);
      }
    }
  }
});

test('homepage calculator links stay inside the correct language and deployment path', () => {
  for (const base of ['/', '/tanja/']) {
    const plugin = seoSite();
    plugin.configResolved({ command: 'build', mode: 'production', base });
    for (const [locale, file] of [['de', 'index.html'], ['en', 'en.html']]) {
      const source = readFileSync(new URL('../' + file, import.meta.url), 'utf8');
      const output = plugin.transformIndexHtml.handler(source, { filename: '/' + file });
      assert.doesNotMatch(output, /shirt-size|data-sell|data-stock-controls/);
      assert.match(output, /class="shop-illustration"/);
      const shop = renderPage(template, getPage('mode-shop'), locale, base, base !== '/');
      assert.ok(shop.includes('src="' + base + 'assets/imgs/work/weshop-menu.webp"'));
      assert.ok(output.includes('href="' + getPage('mode-shop')[locale].externalUrl + '"'));
      const links = [...output.matchAll(/href="([^"]+#cost-calculator)"/g)].map(match => match[1]);
      assert.deepEqual(links, ['website-cost', 'online-store-cost'].map(id =>
        base + getPage(id)[locale].path.slice(1) + '#cost-calculator'));
    }
  }
});

test('the header and enquiry sections use the WhatsApp logo and Tanja’s direct link in both builds', () => {
  for (const base of ['/', '/tanja/']) {
    const plugin = seoSite();
    plugin.configResolved({ command: 'build', mode: 'production', base });
    for (const page of catalog) {
      for (const locale of pageLocales(page)) {
        const file = locale === 'de' ? 'index.html' : 'en.html';
        const html = page.type === 'home'
          ? plugin.transformIndexHtml.handler(readFileSync(new URL('../' + file, import.meta.url), 'utf8'), { filename: '/' + file })
          : renderPage(template, page, locale, base, base !== '/');
        const name = page[locale].path;
        const menu = html.match(/<button class="menu-toggle"[^>]*>[\s\S]*?<\/button>/)?.[0];
        assert.ok(menu?.includes('aria-label="' + (locale === 'de' ? 'Menü' : 'Menu') + '"'), name);
        assert.match(menu, /aria-controls="mobile-nav" aria-expanded="false"/);
        assert.match(menu, /data-solar-icon="hamburger-menu"[\s\S]*data-solar-icon="close"/);
        assert.doesNotMatch(html, /calendly|data-consultation|chat-round-call|Gespräch buchen|Book a call/i, name);
        const contacts = [...html.matchAll(/<a [^>]*href="https:\/\/wa\.me\/([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)];
        const hasPrice = page.type === 'service' && (page[locale].landing.pricing || page.id === 'web-development');
        const count = { legal: 1, privacy: 1, service: hasPrice || page[locale].offers ? 5 : 4, home: serviceCount + 3 }[page.type] ?? 2;
        if (page.type === 'home' || page.type === 'service') {
          const pairs = [...html.matchAll(/<div class="seo-actions service-actions direct-actions">([\s\S]*?)<\/div>/g)];
          assert.equal(pairs.length, page.type === 'home' ? serviceCount : hasPrice ? 2 : 1, name);
          for (const [, pair] of pairs) {
            assert.ok(pair.includes('data-contact data-quote>' + (locale === 'de' ? 'Anfrage starten' : 'Start an enquiry')));
            assert.match(pair, /seo-whatsapp.*<span>WhatsApp<\/span>/);
          }
          if (page.type === 'home') assert.equal(html.match(/class="service-rate">[^<]+<\/p>\s*<div class="seo-actions service-actions direct-actions">/g)?.length, serviceCount);
        }
        assert.equal(contacts.length, count, name);
        for (const [, number, content] of contacts) {
          assert.equal(number, '41788129500');
          assert.ok(content.includes('src="' + base + 'assets/imgs/whatsapp.svg"'), name);
        }
        if (page.type === 'article') {
          assert.match(html, /<\/article>\s*<div class="seo-actions">\s*<a [^>]+data-contact[^>]*>[^<]+<\/a>\s*<a [^>]+href="https:\/\/wa\.me\//, name);
        }
      }
    }
  }
});

test('every project is a bilingual case study with a relevant enquiry and every service links to cases', () => {
  const projects = catalog.filter(page => page.type === 'project');
  for (const locale of Object.keys(locales)) {
    for (const base of ['/', '/tanja/']) {
      const render = page => renderPage(template, page, locale, base, base !== '/').match(/<main\b[\s\S]+?<\/main>/)[0];
      const linked = new Set();
      for (const service of catalog.filter(page => page.type === 'service')) {
        const main = render(service);
        const cases = projects.filter(p => main.includes('href="' + base + p[locale].path.slice(1) + '"'));
        assert.ok(cases.length, service.id);
        cases.forEach(p => linked.add(p.id));
        assert.equal((main.match(/class="seo-actions service-actions"/g) ?? []).length, 1 + (service[locale].offers?.length ?? 1), service.id);
      }
      for (const page of projects) {
        assert.ok(linked.has(page.id), page.id);
        const local = page[locale];
        const main = render(page);
        for (const key of ['caseType', 'caseGoal', 'caseResult']) assert.ok(local[key]?.length, page.id + ' ' + key);
        assert.ok(local.sections.length >= 2);
        assert.match(main, /class="case-summary"/);
        assert.doesNotMatch(main, /undefined|\[object Object\]/);
        assert.match(main, /id="case-enquiry-title"[\s\S]+data-contact data-quote[\s\S]+https:\/\/wa\.me\/41788129500[\s\S]+<\/section>\s*<\/main>/);
        const form = renderPage(template, page, locale, base);
        assert.ok(form.includes('<option selected>' + (locale === 'de' ? 'Ähnliches Projekt' : 'Similar project') + ' · '));
      }
    }
  }
});

test('automation and CRM have separate scoped enquiry buttons in both languages', () => {
  const page = getPage('workflow-automation');
  for (const locale of ['de','en']) {
    const html = renderPage(template, page, locale, '/');
    assert.equal(page[locale].path, locale==='de' ? '/leistungen/prozessautomatisierung/' : '/en/services/workflow-automation/');
    const offers = html.split('class="workflow-offers">')[1].split('</article>');
    assert.match(offers[0].replaceAll('&nbsp;', ' '), /CHF 1(,|’|&#39;)000.*CHF 200/);
    assert.doesNotMatch(offers[1], /CHF/);
    page[locale].offers.forEach(([topic,,,cta],i)=>{
      assert.ok(offers[i].includes(`data-topic="${topic}" data-contact data-quote>${cta}</a>`));
      assert.ok(html.includes(`>${topic}</option>`));
    });
  }
});

test('automation scene, guide and offers are connected in each locale and build', () => {
  const service = getPage('workflow-automation');
  const guide = getPage('automation-costs');
  for (const locale of Object.keys(locales)) {
    for (const base of ['/', '/tanja/']) {
      const render = page => renderPage(template, page, locale, base, base !== '/');
      const html = render(service);
      const article = render(guide);
      assert.match(html, /data-service-motion="workflow-automation"/);
      assert.equal(html.match(/class="workflow-icon"/g)?.length, 3);
      assert.ok(html.includes('href="' + base + guide[locale].path.slice(1) + '"'));
      assert.ok(article.includes('href="' + base + service[locale].path.slice(1) + '#offers"'));
      assert.ok(render(getPage('articles')).includes('href="' + base + guide[locale].path.slice(1) + '"'));
      assert.ok(article.includes(guide[locale].image));
      assert.match(article, /CHF 3[’,]400/);
      assert.equal(service[locale].sections.length, service[locale].offers.length);
    }
  }
});

test('legacy automation URLs redirect to the corresponding service', () => {
  const rules = readFileSync(new URL('../hosting/.htaccess', import.meta.url), 'utf8')
    .split('\n').filter(line => line.startsWith('RewriteRule ')).map(line => line.split(' '));
  for (const [locale, path] of Object.entries({ de: 'leistungen/automatisierung', en: 'en/services/automation' })) {
    for (const suffix of ['', '/', '/index.html', '/index.md']) {
      const rule = rules.find(([, pattern]) => new RegExp(pattern).test(path + suffix));
      assert.equal(rule[2], 'https://abuja.ch' + getPage('workflow-automation')[locale].path);
      assert.equal(rule[3], '[R=301,END]');
    }
  }
});
