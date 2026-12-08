import { readFileSync } from 'node:fs';

const labels = {
  de: {
    lang: 'de-CH', archive: 'wissen', home: 'index.html', heading: 'Wissen',
    description: 'Praktische Entscheidungen rund um Websites und Onlineshops für Schweizer KMU.',
    archiveLink: 'Alle Artikel ansehen', read: 'Artikel lesen', back: 'Alle Artikel', skip: 'Zum Inhalt',
    homeLink: 'Startseite', ctaHeading: 'Sprich mit uns über dein Projekt',
    form: 'Zum Kontaktformular', whatsApp: 'Tanja auf WhatsApp schreiben',
    switchLabel: 'Read this in English', switchText: 'EN',
  },
  en: {
    lang: 'en', archive: 'insights', home: 'en.html', heading: 'Insights',
    description: 'Practical guidance on websites and online shops for Swiss SMEs.',
    archiveLink: 'View all articles', read: 'Read article', back: 'All articles', skip: 'Skip to content',
    homeLink: 'Homepage', ctaHeading: 'Talk to us about your project',
    form: 'Open contact form', whatsApp: 'Message Tanja on WhatsApp',
    switchLabel: 'Auf Deutsch lesen', switchText: 'DE',
  },
};

const topics = [
  {
    id: '01', slug: { de: 'von-wix-zur-individuellen-website', en: 'move-from-wix-to-a-custom-website' },
    category: { de: 'Website-Relaunch', en: 'Website relaunch' },
    description: {
      de: 'Wann sich ein Wechsel lohnt, was du von deiner bisherigen Website behalten kannst und welche Kosten du vergleichen solltest.',
      en: 'When a move makes sense, what you can keep from your existing website, and which costs to compare.',
    },
  },
  {
    id: '02', slug: { de: 'wix-oder-webagentur-schweiz', en: 'wix-or-web-agency-switzerland' },
    category: { de: 'Website planen', en: 'Planning a website' },
    description: {
      de: 'Selbst bauen oder eine Agentur beauftragen? Vergleiche Aufwand, Funktionen und Kosten über zwei Jahre.',
      en: 'Build it yourself or hire an agency? Compare the work, features and cost over two years.',
    },
  },
  {
    id: '03', slug: { de: 'woocommerce-shopify-individueller-onlineshop', en: 'woocommerce-shopify-or-custom-store' },
    category: { de: 'E-Commerce-Plattformen', en: 'E-commerce platforms' },
    description: {
      de: 'WooCommerce, Shopify, individueller Webshop oder Shop mit App: Entscheide nach deinem Bestellablauf.',
      en: 'WooCommerce, Shopify, a custom store or a store with an app: decide based on how orders move through your business.',
    },
  },
  {
    id: '04', slug: { de: 'ladengeschaeft-online-verkaufen', en: 'take-your-retail-shop-online' },
    category: { de: 'Online verkaufen', en: 'Selling online' },
    description: {
      de: 'Wie du mit wenigen Produkten online startest und Bestellungen mit deinem Ladenalltag verbindest.',
      en: 'Start selling a few products online and fit online orders into the way your shop already works.',
    },
  },
];

const content = new URL('../../content/articles/', import.meta.url);
const ui = new URL('./articles.css', import.meta.url);
const studio = new URL('../../assets/fonts/inter/Inter-400.woff2', import.meta.url);
const studioBold = new URL('../../assets/fonts/inter/Inter-600.woff2', import.meta.url);
const favicon = new URL('../../fav.png', import.meta.url);
const whatsapp = 'https://wa.me/41788129500';
const escape = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

function withoutLegacyContact(body) {
  return body.replace(/\s*\[[^\]\n]+\]\(https:\/\/abuja\.ch\/#contact-form\)\.?/g, '');
}

// Only the tiny, explicit Markdown subset that these editorial drafts use is supported.
function inline(s) {
  const token = /(\*\*[^*\n]+\*\*|\[[^\]\n]+\]\((?:<https:\/\/[^<>\s]+>|https:\/\/[^\s)]+)\))/g;
  let last = 0;
  let rendered = '';
  for (const m of s.matchAll(token)) {
    rendered += escape(s.slice(last, m.index));
    const raw = m[0];
    if (raw.startsWith('**')) rendered += `<strong>${escape(raw.slice(2, -2))}</strong>`;
    else {
      const [, text, wrapped] = /^\[([^\]\n]+)\]\(<?(https:\/\/[^>]+?)>?\)$/.exec(raw);
      const href = new URL(wrapped);
      if (href.searchParams.get('utm_source') === 'chatgpt.com') href.searchParams.delete('utm_source');
      rendered += `<a href="${escape(href.href)}">${escape(text)}</a>`;
    }
    last = m.index + raw.length;
  }
  return rendered + escape(s.slice(last));
}

function bodyHtml(source) {
  return withoutLegacyContact(source).trim().split(/\n\s*\n/).filter(Boolean).map((block) => {
    if (block.startsWith('## ')) return `<h2>${inline(block.slice(3))}</h2>`;
    if (block.startsWith('- ')) return `<ul>${block.split('\n').map((l) => `<li>${inline(l.replace(/^- /, ''))}</li>`).join('')}</ul>`;
    if (/^1\. /.test(block)) return `<ol>${block.split('\n').map((l) => `<li>${inline(l.replace(/^\d+\. /, ''))}</li>`).join('')}</ol>`;
    return `<p>${inline(block.replace(/\n/g, ' '))}</p>`;
  }).join('\n');
}

function getArticle(topic, lang) {
  const source = readFileSync(new URL(`${lang}/${topic.id}.md`, content), 'utf8').replaceAll('\r\n', '\n').trim();
  const [h, ...body] = source.split('\n');
  if (!h.startsWith('# ') || !body.join('').trim()) throw new Error(`Missing title or article body: ${lang}/${topic.id}`);
  return { ...topic, title: h.slice(2).trim(), html: bodyHtml(body.join('\n')) };
}

function cards(locale, root = './', heading = 'h3') {
  const l = labels[locale];
  return `<div class="editorial-cards">${topics.map((topic) => {
    const a = getArticle(topic, locale);
    const path = `${root}${l.archive}/${a.slug[locale]}/`;
    return `<article class="editorial-card">
      <a class="editorial-card-link" href="${path}">
        <img src="${root}editorial-assets/${a.id}.webp" alt="" width="1200" height="900" loading="lazy" decoding="async" />
        <div class="editorial-card-copy">
          <p class="editorial-label">${escape(a.category[locale])}</p>
          <${heading}>${escape(a.title)}</${heading}>
          <p>${escape(a.description[locale])}</p>
          <span class="editorial-read">${l.read} <span aria-hidden="true">↗</span></span>
        </div>
      </a>
    </article>`;
  }).join('\n')}</div>`;
}

function layout(locale, { root, title, description, alternate, main }) {
  const l = labels[locale];
  const other = locale === 'de' ? 'en' : 'de';
  return `<!doctype html>
<html lang="${l.lang}">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="robots" content="noindex,follow" />
<title>${escape(title)} | ABUJA</title>
<meta name="description" content="${escape(description)}" />
<link rel="alternate" hreflang="${labels[other].lang}" href="${alternate}" />
<link rel="icon" href="${root}editorial-assets/favicon.png" />
<link rel="stylesheet" href="${root}editorial-assets/articles.css" />
</head>
<body class="editorial-page">
<a class="editorial-skip" href="#editorial-main">${l.skip}</a>
<header class="editorial-top">
  <div class="editorial-shell editorial-top-inner">
    <a class="editorial-brand" href="${root}${l.home}" aria-label="ABUJA · ${l.homeLink}">ABUJA</a>
    <nav aria-label="${l.heading}">
      <a href="${root}${l.archive}/">${l.heading}</a>
      <a href="${alternate}" lang="${labels[other].lang}" hreflang="${labels[other].lang}" aria-label="${l.switchLabel}">${l.switchText}</a>
    </nav>
  </div>
</header>
<main id="editorial-main" class="editorial-shell">${main}</main>
<footer class="editorial-footer">ABUJA Digitalstudio</footer>
</body>
</html>`;
}

function articlePage(locale, topic) {
  const root = '../../';
  const l = labels[locale];
  const other = locale === 'de' ? 'en' : 'de';
  const a = getArticle(topic, locale);
  return layout(locale, {
    root, title: a.title, description: a.description[locale], alternate: `${root}${labels[other].archive}/${a.slug[other]}/`,
    main: `<a class="editorial-back" href="../">← ${l.back}</a>
    <article class="editorial-story">
      <header class="editorial-story-head"><p class="editorial-label">${escape(a.category[locale])}</p><h1>${escape(a.title)}</h1><p class="editorial-deck">${escape(a.description[locale])}</p></header>
      <img class="editorial-cover" src="${root}editorial-assets/${a.id}.webp" alt="" width="1200" height="900" fetchpriority="high" />
      <div class="editorial-body">${a.html}</div>
      <aside class="editorial-cta" aria-labelledby="editorial-cta-title">
        <h2 id="editorial-cta-title">${l.ctaHeading}</h2>
        <div class="editorial-actions"><a class="editorial-button editorial-primary" href="${root}${l.home}#contact-form">${l.form}</a><a class="editorial-button" href="${whatsapp}">${l.whatsApp} <span aria-hidden="true">↗</span></a></div>
      </aside>
    </article>`,
  });
}

function homepage(locale) {
  const l = labels[locale];
  return `<section class="editorial-home" id="articles" aria-labelledby="editorial-home-title">
    <div class="editorial-shell">
      <header class="editorial-home-head"><div><p class="editorial-label">ABUJA</p><h2 id="editorial-home-title">${l.heading}</h2><p>${l.description}</p></div><a class="editorial-index-link" href="./${l.archive}/">${l.archiveLink} <span aria-hidden="true">↗</span></a></header>
      ${cards(locale)}
    </div>
  </section>`;
}

function output() {
  const files = new Map([
    ['editorial-assets/articles.css', readFileSync(ui)],
    ['editorial-assets/favicon.png', readFileSync(favicon)],
    ['editorial-assets/Inter-400.woff2', readFileSync(studio)],
    ['editorial-assets/Inter-600.woff2', readFileSync(studioBold)],
  ]);
  for (const t of topics) files.set(`editorial-assets/${t.id}.webp`, readFileSync(new URL(`covers/${t.id}.webp`, content)));
  for (const locale of ['de', 'en']) {
    const l = labels[locale];
    const root = '../';
    const other = labels[locale === 'de' ? 'en' : 'de'];
    files.set(`${l.archive}/index.html`, layout(locale, {
      root, title: l.heading, description: l.description, alternate: `${root}${other.archive}/`,
      main: `<header class="editorial-archive-head"><p class="editorial-label">ABUJA</p><h1>${l.heading}</h1><p class="editorial-deck">${l.description}</p></header><section aria-label="${l.archiveLink}">${cards(locale, root, 'h2')}</section>`,
    }));
    for (const t of topics) files.set(`${l.archive}/${t.slug[locale]}/index.html`, articlePage(locale, t));
  }
  return files;
}

export function editorialPlugin() {
  return {
    name: 'abuja-editorial',
    transformIndexHtml: {
      order: 'post',
      handler(html, context) {
        if (!html.includes('<!-- abuja:editorial -->')) return html;
        const locale = context.filename.endsWith('/en.html') ? 'en' : 'de';
        return html.replace('</head>', '  <link rel="stylesheet" href="./editorial-assets/articles.css" />\n</head>')
          .replace('<!-- abuja:editorial -->', homepage(locale));
      },
    },
    generateBundle() {
      for (const [fileName, source] of output()) this.emitFile({ type: 'asset', fileName, source });
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const key = new URL(req.url, 'http://vite.local').pathname.replace(/^\/+/, '').replace(/\/$/, '/index.html');
        if (!/^(wissen|insights|editorial-assets)\//.test(key)) return next();
        const file = output().get(key);
        if (!file) return next();
        const ext = key.split('.').at(-1);
        res.setHeader('Content-Type', { html: 'text/html; charset=utf-8', css: 'text/css; charset=utf-8', webp: 'image/webp', png: 'image/png', woff2: 'font/woff2' }[ext] ?? 'application/octet-stream');
        res.end(file);
      });
    },
  };
}
