import { renderContactDialog } from "../ui/contact.mjs";
import { renderSiteHeader } from "../ui/site-header.mjs";
import { solarIcon } from "../ui/solar-icons.mjs";
import { renderArticleMarkdown } from "./article-markdown.mjs";
import { renderFooter } from "./footer.mjs";
import { metadata } from "./metadata.mjs";
import { ancestors, catalog, escape, getPage, home, href, locales, opposite, booking, whatsapp } from "./site.mjs";

const labels = {
  de: {
    home: "Startseite", services: "Leistungen", projects: "Projekte", about: "Über uns", contact: "Kontakt",
    articles: "Wissen", allArticles: "Alle Artikel ansehen", read: "Artikel lesen",
    articlesIntro: "Praxisnahe Artikel rund um Websites, digitale Strategien und Online-Kommunikation für Schweizer KMU.", articleContact: "Erzähl uns von deinem Projekt", legal: "Impressum", privacy: "Datenschutz", skip: "Zum Inhalt",
    breadcrumbs: "Brotkrümelnavigation", related: "Passende Leistungen und Projekte", questions: "Häufige Fragen",
    quote: "Offerte anfragen", quoteHeading: "Was möchtest du umsetzen?",
    quoteIntro: "Erzähl uns kurz, was du vorhast und wo du Unterstützung brauchst.", ask: "Projekt anfragen", book: "Erstgespräch buchen", children: "Übersicht", by: "Von",
    missing: "Seite nicht gefunden", missingCopy: "Diese Adresse führt zu keiner Seite. Unsere Leistungen und Projekte findest du über die Startseite.",
    relatedArticles: "Das könnte dich auch interessieren", whatsapp: "Tanja auf WhatsApp schreiben",
  },
  en: {
    home: "Home", services: "Services", projects: "Projects", about: "About", contact: "Contact",
    articles: "Articles", allArticles: "View all articles", read: "Read article",
    articlesIntro: "Practical articles on websites, digital strategy and online communication for Swiss SMEs.", articleContact: "Tell us about your project", legal: "Legal notice", privacy: "Privacy", skip: "Skip to content",
    breadcrumbs: "Breadcrumb", related: "Related services and projects", questions: "Frequently asked questions",
    quote: "Request a quote", quoteHeading: "What would you like to build?",
    quoteIntro: "Tell us what you have in mind and where you need support.", ask: "Discuss your project", book: "Book an initial consultation", children: "Explore", by: "By",
    missing: "Page not found", missingCopy: "This address does not lead to a page. You can find our services and projects from the homepage.",
    relatedArticles: "You might also like", whatsapp: "Message Tanja on WhatsApp",
  },
};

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

const articleArrow = solarIcon('round-arrow-right-up');
const publishedArticles = catalog.filter((entry) => entry.type === "article" && !entry.noindex);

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
          <span id="read-${entry.id}">${labels[locale].read}</span> ${articleArrow}
        </a>
      </div>
    </li>`;
  }).join("")}</ul>`;
}

export function renderRecentArticles(locale, base) {
  const l = labels[locale];
  const recent = publishedArticles.slice(0, 3);
  return `<section class="section article-preview" id="articles" aria-labelledby="articles-heading">
    <div class="wrap">
      <div class="article-preview-heading">
        <div><h2 id="articles-heading">${l.articles}</h2><p>${l.articlesIntro}</p></div>
        <a class="pill article-index-link" href="${escape(href(getPage("articles")[locale].path, base))}">${l.allArticles} ${articleArrow}</a>
      </div>
      ${articleCards(recent, locale, base, true)}
    </div>
  </section>`;
}

function relatedArticles(page, locale, base) {
  const related = publishedArticles
    .filter((entry) => entry !== page)
    .map((entry) => ({ entry, score: entry.topics?.filter((topic) => page.topics?.includes(topic)).length ?? 0 }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
  if (!related.length) return "";
  return `<aside class="article-related" aria-labelledby="article-related-title">
    <h2 id="article-related-title">${labels[locale].relatedArticles}</h2>
    <ul>${related.map(({ entry }) => {
      const local = entry[locale];
      return `<li><a href="${escape(href(local.path, base))}">
        ${renderImage({ ...local, imageAlt: "" }, base, "article-related-image", 'loading="lazy"')}
        <span>${escapeText(local.heading)}</span>
      </a></li>`;
    }).join("")}</ul>
  </aside>`;
}

export function renderPage(template, page, locale, base = "/", staging = false) {
  const l = labels[locale];
  const other = opposite(locale);
  const missing = page.type === "error";
  const local = missing ? { heading: l.missing, intro: l.missingCopy, sections: [], title: `${l.missing} | ABUJA`, description: l.missingCopy } : page[locale];
  const isService = page.type === "service";
  const isArticle = page.type === "article";
  const isArchive = page.type === "articles";
  const children = isArchive ? publishedArticles : catalog.filter((entry) => entry.parent === page.id);
  const related = (page.related ?? []).map(getPage);
  const crumb = missing ? "" : `<nav class="seo-breadcrumbs" aria-label="${l.breadcrumbs}"><ol>${ancestors(page).map((entry, index) => {
    const separator = index ? solarIcon('alt-arrow-right', 'breadcrumb-icon') : "";
    return entry === page
      ? `<li aria-current="page">${separator}<span>${escapeText(local.heading)}</span></li>`
      : `<li>${separator}${link(entry[locale].path, pageHeading(entry, locale), base)}</li>`;
  }).join("")}</ol></nav>`;
  const sectionLink = ({ href: target, label }) => link(target, label, base, target === booking ? " data-consultation" : "");
  const renderSection = ({ heading, text, items, links, followUp, references }) => `<section${references ? ' class="service-references"' : ""}>
    <h2>${escapeText(heading)}</h2>
    ${text ? `<p>${escapeText(text)}</p>` : ""}
    ${references ? `<ul class="service-reference-list" role="list">${references.map(({ id, name, url, action, text: summary, ...preview }) =>
      `<li><a class="service-reference-card" href="${escape(url)}" data-portfolio-click="${escape(id)}" aria-labelledby="reference-${escape(id)}">
        ${renderImage(preview, base, "service-reference-image", 'loading="lazy"')}
        <h3 id="reference-${escape(id)}">${escapeText(name)}</h3>
        <p>${escapeText(summary)}</p>
        <span>${escapeText(action)}</span>
      </a></li>`).join("")}</ul>` : ""}
    ${items?.length ? `<ul>${items.map((item) => `<li>${escapeText(item)}</li>`).join("")}</ul>` : ""}
    ${followUp ? renderArticleMarkdown(followUp, base) : ""}
    ${links?.length ? `<ul class="seo-section-links">${links.map((item) => `<li>${sectionLink(item)}</li>`).join("")}</ul>` : ""}
  </section>`;
  const sections = local.sections.map(renderSection);
  const faqs = local.faqs?.length ? `<section><h2>${l.questions}</h2>${local.faqs.map(({ question, answer }) =>
    `<details data-faq><summary>${escapeText(question)}</summary><p>${escapeText(answer)}</p></details>`,
  ).join("")}</section>` : "";
  const image = local.image ? renderImage(local, base, isArticle ? "seo-article-image" : isService ? "service-image" : "seo-project-image", 'fetchpriority="high"') : "";
  const contact = locales[locale].home + "#contact-form";
  const articleBody = local.bodyMarkdown ? renderArticleMarkdown(local.bodyMarkdown, base) : sections.join("");
  const quote = isService ? `<div class="seo-actions">${link(contact, l.quote, base, ' class="pill" data-contact data-quote')}</div>` : "";
  const cta = missing ? link(locales[locale].home, l.home, base, ' class="pill"')
    : ["legal", "privacy", "articles", "service"].includes(page.type) ? ""
      : page.type === "article" ? `<div class="seo-actions">${link(contact, l.articleContact, base, ' class="pill" data-contact')}<a href="${whatsapp}" class="pill seo-whatsapp">${solarIcon('chat-round-call')}${l.whatsapp}</a></div>`
      : `<div class="seo-actions">${link(contact, l.ask, base, ' class="pill" data-contact')}${link(booking, l.book, base, " data-consultation")}</div>`;
  const switchTarget = missing ? locales[other].home : page[other].path;
  const articleAside = isArticle ? relatedArticles(page, locale, base) : "";
  const mainClass = isArticle ? " seo-main--article" : isArchive ? " seo-main--archive" : isService ? " seo-main--service" : "";
  const articleClasses = local.bodyMarkdown ? "seo-copy seo-editorial" : "seo-copy";
  const intro = `<div class="seo-intro"><h1 id="article-title">${escapeText(local.heading)}</h1><p class="lead">${escapeText(local.intro)}</p>
    ${quote}
    ${local.address ? `<address class="seo-address">${local.address.map(escapeText).join("<br />")}</address>` : ""}
    ${page.author ? `<p>${l.by} ${escapeText(page.author)}</p>` : ""}
    ${isArticle || isService ? "" : image}
    ${local.externalUrl ? `<p>${link(local.externalUrl, local.externalLabel, base, ` data-portfolio-click="${page.id}"`)}</p>` : ""}
  </div>`;
  const serviceHero = !isService ? "" : image
    ? `<figure class="service-figure">${image}<figcaption>${escapeText(local.imageCaption)}</figcaption></figure>`
    : `<div class="service-inclusions">${sections[0]}</div>`;
  const serviceDetails = isService ? `<div class="seo-copy service-details">
    ${(image ? sections : sections.slice(1)).join("")}${faqs}
    <section class="service-enquiry"><h2>${l.quoteHeading}</h2><p>${l.quoteIntro}</p>${quote}</section>
  </div>` : "";
  const content = `<a class="skip" href="#main">${l.skip}</a>
    ${renderSiteHeader(locale, base, switchTarget)}
    <main id="main" class="wrap seo-main${mainClass}">
      ${crumb}
      ${isService ? `<div class="service-hero">${intro}${serviceHero}</div>` : intro}
      ${isArticle ? `<div class="article-layout${articleAside ? " article-layout--related" : ""}">
        <div class="article-content">
          ${image}
          <article class="${articleClasses}" aria-labelledby="article-title">${articleBody}${faqs}</article>
          ${cta}
        </div>
        ${articleAside}
      </div>` : isService ? serviceDetails : `<div class="seo-copy">${sections.join("")}${faqs}</div>`}
      ${page.type === "privacy" ? '<div data-cookie-settings></div>' : ""}
      ${children.length ? `<section aria-label="${l.allArticles}">${isArchive ? articleCards(children, locale, base) : cards(children, locale, base)}</section>` : ""}
      ${related.length ? `<section><h2>${l.related}</h2>${cards(related, locale, base)}</section>` : ""}
      ${isArticle ? "" : cta}
    </main>
    ${renderFooter(locale, base)}
    ${renderContactDialog(locale, base, false, isService ? local.enquiryTopic ?? local.heading : undefined)}`;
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
