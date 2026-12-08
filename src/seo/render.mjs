import { renderContactDialog } from "../ui/contact.mjs";
import { renderArticleMarkdown } from "./article-markdown.mjs";
import { renderFooter } from "./footer.mjs";
import { metadata } from "./metadata.mjs";
import { ancestors, brand, catalog, escape, getPage, home, href, locales, logo, opposite, booking, whatsapp } from "./site.mjs";

const labels = {
  de: {
    home: "Startseite", services: "Leistungen", projects: "Projekte", about: "Über uns", contact: "Kontakt",
    articles: "Wissen", allArticles: "Alle Artikel ansehen", read: "Artikel lesen",
    articlesIntro: "Praxisnahe Artikel rund um Websites, digitale Strategien und Online-Kommunikation für Schweizer KMU.", articleContact: "Erzähl uns von deinem Projekt", legal: "Impressum", privacy: "Datenschutz", skip: "Zum Inhalt", nav: "Hauptnavigation",
    breadcrumbs: "Brotkrümelnavigation", related: "Passende Leistungen und Projekte", questions: "Häufige Fragen",
    ask: "Projekt anfragen", book: "Erstgespräch buchen", children: "Übersicht", by: "Von",
    missing: "Seite nicht gefunden", missingCopy: "Diese Adresse führt zu keiner Seite. Unsere Leistungen und Projekte findest du über die Startseite.",
    language: "English", whatsapp: "Tanja auf WhatsApp schreiben",
  },
  en: {
    home: "Home", services: "Services", projects: "Projects", about: "About", contact: "Contact",
    articles: "Articles", allArticles: "View all articles", read: "Read article",
    articlesIntro: "Practical articles on websites, digital strategy and online communication for Swiss SMEs.", articleContact: "Tell us about your project", legal: "Legal notice", privacy: "Privacy", skip: "Skip to content", nav: "Main navigation",
    breadcrumbs: "Breadcrumb", related: "Related services and projects", questions: "Frequently asked questions",
    ask: "Discuss your project", book: "Book an initial consultation", children: "Explore", by: "By",
    missing: "Page not found", missingCopy: "This address does not lead to a page. You can find our services and projects from the homepage.",
    language: "Deutsch", whatsapp: "Message Tanja on WhatsApp",
  },
};

const navigation = { services: "#schwerpunkte", projects: "#projekte", about: "#team", articles: "#articles", contact: "#contact-form" };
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

const arrow = '<span aria-hidden="true">↗</span>';

function renderImage(local, base, className, loading) {
  return `<img class="${className}" src="${escape(href("/" + local.image.replace(/^\//, ""), base))}" width="${local.imageWidth}" height="${local.imageHeight}" alt="${escape(local.imageAlt)}" ${loading} decoding="async" />`;
}

function articleCards(entries, locale, base, onHome = false) {
  return `<ul class="article-cards">${entries.map((entry) => {
    const local = entry[locale];
    return `<li class="article-card">
      ${renderImage(local, base, "article-card-image", onHome ? 'loading="lazy" vite-ignore' : 'loading="lazy"')}
      <div class="article-card-body">
        <p class="article-category">${escape(local.category)}</p>
        <h3 id="title-${entry.id}">${escape(local.heading)}</h3>
        <p class="article-summary">${escape(local.description)}</p>
        <a class="article-read" href="${escape(href(local.path, base))}" aria-labelledby="read-${entry.id} title-${entry.id}">
          <span id="read-${entry.id}">${labels[locale].read}</span> ${arrow}
        </a>
      </div>
    </li>`;
  }).join("")}</ul>`;
}

export function renderRecentArticles(locale, base) {
  const l = labels[locale];
  const recent = catalog.filter((entry) => entry.type === "article" && !entry.noindex).slice(0, 3);
  return `<section class="section article-preview" id="articles" aria-labelledby="articles-heading">
    <div class="wrap">
      <div class="article-preview-heading">
        <div><h2 id="articles-heading">${l.articles}</h2><p>${l.articlesIntro}</p></div>
        <a class="pill article-index-link" href="${escape(href(getPage("articles")[locale].path, base))}">${l.allArticles} ${arrow}</a>
      </div>
      ${articleCards(recent, locale, base, true)}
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
  const image = local.image ? renderImage(local, base, page.type === "article" ? "seo-article-image" : "seo-project-image", 'fetchpriority="high"') : "";
  const contact = locales[locale].home + "#contact-form";
  const articleBody = local.bodyMarkdown ? renderArticleMarkdown(local.bodyMarkdown, base) : sections;
  const cta = missing ? link(locales[locale].home, l.home, base, ' class="pill"')
    : ["legal", "privacy", "articles"].includes(page.type) ? ""
      : page.type === "article" ? `<div class="seo-actions">${link(contact, l.articleContact, base, ' class="pill" data-contact')}${link(whatsapp, l.whatsapp, base, ' class="pill seo-whatsapp"')}</div>`
      : `<div class="seo-actions">${link(contact, l.ask, base, ' class="pill" data-contact')}${link(booking, l.book, base, " data-consultation")}</div>`;
  const switchTarget = missing ? locales[other].home : page[other].path;
  const content = `<a class="skip" href="#main">${l.skip}</a>
    <header class="site-head"><div class="wrap bar seo-bar">
      <a class="wordmark" href="${href(locales[locale].home, base)}"><img src="${href("/" + logo, base)}" alt="${brand}" width="88" height="39" /></a>
      <nav aria-label="${l.nav}" class="seo-nav">${Object.entries(navigation).map(([id, anchor]) => link(locales[locale].home + anchor, l[id], base, id === "contact" ? " data-contact" : "")).join(" ")}</nav>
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
      ${page.type === "article" ? `<article class="seo-copy${local.bodyMarkdown ? " seo-editorial" : ""}" aria-labelledby="article-title">${articleBody}${faqs}</article>` : `<div class="seo-copy">${sections}${faqs}</div>`}
      ${page.type === "privacy" ? '<div data-cookie-settings></div>' : ""}
      ${children.length ? `<section aria-label="${l.allArticles}">${page.type === "articles" ? articleCards(children, locale, base) : cards(children, locale, base)}</section>` : ""}
      ${related.length ? `<section><h2>${l.related}</h2>${cards(related, locale, base)}</section>` : ""}
      ${cta}
    </main>
    ${renderFooter(locale, base)}
    ${renderContactDialog(locale, base)}`;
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
