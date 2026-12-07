import { renderFooter } from "./footer.mjs";
import { metadata } from "./metadata.mjs";
import { ancestors, brand, catalog, escape, getPage, home, href, locales, logo, opposite, booking } from "./site.mjs";

const labels = {
  de: {
    home: "Startseite", services: "Leistungen", projects: "Projekte", about: "Über uns", contact: "Kontakt",
    articles: "Wissen", allArticles: "Alle Artikel", articleContact: "Erzähl uns von deinem Projekt", legal: "Impressum", privacy: "Datenschutz", skip: "Zum Inhalt", nav: "Hauptnavigation",
    breadcrumbs: "Brotkrümelnavigation", related: "Passende Leistungen und Projekte", questions: "Häufige Fragen",
    ask: "Projekt anfragen", book: "Erstgespräch buchen", children: "Übersicht", by: "Von",
    missing: "Seite nicht gefunden", missingCopy: "Diese Adresse führt zu keiner Seite. Unsere Leistungen und Projekte findest du über die Startseite.",
    language: "English",
  },
  en: {
    home: "Home", services: "Services", projects: "Projects", about: "About", contact: "Contact",
    articles: "Articles", allArticles: "All Articles", articleContact: "Tell us about your project", legal: "Legal notice", privacy: "Privacy", skip: "Skip to content", nav: "Main navigation",
    breadcrumbs: "Breadcrumb", related: "Related services and projects", questions: "Frequently asked questions",
    ask: "Discuss your project", book: "Book an initial consultation", children: "Explore", by: "By",
    missing: "Page not found", missingCopy: "This address does not lead to a page. You can find our services and projects from the homepage.",
    language: "Deutsch",
  },
};

const navigation = { services: "#schwerpunkte", projects: "#projekte", about: "#team", contact: "#kontakt" };
const escapeText = (value) => escape(value);
const pageHeading = (entry, locale) => entry === home ? labels[locale].home : entry[locale].heading;
const tracking = (entry) => entry.type === "service" ? ` data-service-click="${entry.id}"`
  : entry.type === "project" ? ` data-portfolio-click="${entry.id}"` : "";

function link(target, text, base, attributes = "") {
  return `<a href="${escape(href(target, base))}"${attributes}>${escapeText(text)}</a>`;
}

export function routeLinks(ids, locale, base) {
  return ids.map((id) => {
    const entry = getPage(id);
    return link(entry[locale].path, labels[locale][id] ?? entry[locale].heading, base, tracking(entry));
  }).join(" ");
}

function cards(entries, locale, base) {
  return `<ul class="seo-cards">${entries.map((entry) => {
    const localized = entry[locale];
    return `<li><h3>${link(localized.path, localized.heading, base, tracking(entry))}</h3><p>${escapeText(localized.description)}</p></li>`;
  }).join("")}</ul>`;
}

export function renderRecentArticles(locale, base) {
  const l = labels[locale];
  const recent = catalog.filter((entry) => entry.type === "article" && !entry.noindex).slice(0, 3);
  return `<section class="section" id="articles" aria-labelledby="articles-heading">
    <div class="wrap">
      <h2 class="editorial-heading" id="articles-heading">${l.articles}</h2>
      ${cards(recent, locale, base)}
      <div class="seo-actions seo-article-index">${link(getPage("articles")[locale].path, l.allArticles, base, ' class="pill"')}</div>
    </div>
  </section>`;
}

export function renderPage(template, page, locale, base = "/", staging = false) {
  const l = labels[locale];
  const other = opposite(locale);
  const missing = page.type === "error";
  const local = missing ? { heading: l.missing, intro: l.missingCopy, sections: [], title: `${l.missing} | ABUJA`, description: l.missingCopy } : page[locale];
  const children = catalog.filter((entry) => entry.parent === page.id);
  const related = (page.related ?? []).map(getPage);
  const crumb = missing ? "" : `<nav class="seo-breadcrumbs" aria-label="${l.breadcrumbs}"><ol>${ancestors(page).map((entry) =>
    entry === page ? `<li aria-current="page">${escapeText(local.heading)}</li>` : `<li>${link(entry[locale].path, pageHeading(entry, locale), base)}</li>`,
  ).join("")}</ol></nav>`;
  const sectionLink = ({ href: target, label }) => link(target, label, base, target === booking ? " data-consultation" : "");
  const sections = local.sections.map(({ heading, text, items, links }) => `<section>
    <h2>${escapeText(heading)}</h2><p>${escapeText(text)}</p>
    ${items?.length ? `<ul>${items.map((item) => `<li>${escapeText(item)}</li>`).join("")}</ul>` : ""}
    ${links?.length ? `<ul class="seo-section-links">${links.map((item) => `<li>${sectionLink(item)}</li>`).join("")}</ul>` : ""}
  </section>`).join("");
  const faqs = local.faqs?.length ? `<section><h2>${l.questions}</h2>${local.faqs.map(({ question, answer }) =>
    `<details data-faq><summary>${escapeText(question)}</summary><p>${escapeText(answer)}</p></details>`,
  ).join("")}</section>` : "";
  const image = local.image ? `<img class="seo-project-image" src="${href("/" + local.image.replace(/^\//, ""), base)}" width="${local.imageWidth}" height="${local.imageHeight}" alt="${escape(local.imageAlt)}" fetchpriority="high" decoding="async" />` : "";
  const contact = locales[locale].home + "#kontakt";
  const cta = missing ? link(locales[locale].home, l.home, base, " class=\"pill\"")
    : ["legal", "privacy", "articles"].includes(page.type) ? ""
      : page.type === "article" ? `<div class="seo-actions">${link(contact, l.articleContact, base, ' class="pill"')}</div>`
      : `<div class="seo-actions">${link(contact, l.ask, base, " class=\"pill\"")}${link(booking, l.book, base, " data-consultation")}</div>`;
  const switchTarget = missing ? locales[other].home : page[other].path;
  const content = `<a class="skip" href="#main">${l.skip}</a>
    <header class="site-head"><div class="wrap bar seo-bar">
      <a class="wordmark" href="${href(locales[locale].home, base)}"><img src="${href("/" + logo, base)}" alt="${brand}" width="88" height="39" /></a>
      <nav aria-label="${l.nav}" class="seo-nav">${Object.entries(navigation).map(([id, anchor]) => link(locales[locale].home + anchor, l[id], base)).join(" ")}</nav>
      ${link(switchTarget, l.language, base, ` class="lang" lang="${locales[other].lang}" hreflang="${locales[other].lang}" data-language-switch="${locales[other].lang}"`)}
    </div></header>
    <main id="main" class="wrap seo-main">
      ${crumb}
      <div class="seo-intro"><h1 id="article-title">${escapeText(local.heading)}</h1><p class="lead">${escapeText(local.intro)}</p>
      ${local.address ? `<address class="seo-address">${local.address.map(escapeText).join("<br />")}</address>` : ""}
      ${page.author ? `<p>${l.by} ${escapeText(page.author)}</p>` : ""}
      ${image}
      ${local.externalUrl ? `<p>${link(local.externalUrl, local.externalLabel, base, ` data-portfolio-click="${page.id}"`)}</p>` : ""}
      </div>
      ${page.type === "article" ? `<article class="seo-copy" aria-labelledby="article-title">${sections}${faqs}</article>` : `<div class="seo-copy">${sections}${faqs}</div>`}
      ${page.type === "privacy" ? '<div data-cookie-settings></div>' : ""}
      ${children.length ? `<section aria-label="${l.allArticles}">${cards(children, locale, base)}</section>` : ""}
      ${related.length ? `<section><h2>${l.related}</h2>${cards(related, locale, base)}</section>` : ""}
      ${cta}
    </main>
    ${renderFooter(locale, base)}`;
  const type = ({
    project: "case-study", "project-hub": "projects", "service-hub": "services",
    "insights-hub": "insights", article: "insights",
  })[page.type] ?? page.type;
  return template.replace(/<html lang="[^"]+">/, `<html lang="${locales[locale].lang}">`)
    .replace("<body class=\"seo-page\">", `<body id="top" class="seo-page" data-page-type="${type}" data-page-topic="${page.id}">`)
    .replace("<!-- abuja:seo -->", () => metadata(missing ? { ...page, [locale]: local } : page, locale, staging))
    .replace("<!-- abuja:page -->", () => content);
}

export const notFound = { id: "not-found", type: "error" };
