import { portalDashboard } from "./portal-service.mjs";
import { orderExample, shopVisual } from "../ui/shop-preview.mjs";
import { contactActions } from "../ui/contact-actions.mjs";
import { renderContactDialog } from "../ui/contact.mjs";
import { renderSiteHeader } from "../ui/site-header.mjs";
import { solarIcon } from "../ui/solar-icons.mjs";
import { renderGuideTools } from "./guide-tools.mjs";
import { renderAbout } from "./about-layout.mjs";
import { renderArticleMarkdown } from "./article-markdown.mjs";
import { renderFooter } from "./footer.mjs";
import { metadata } from "./metadata.mjs";
import { renderService } from "./service-layout.mjs";
import { renderWebsitePrice } from "./website-pricing.mjs";
import { ancestors, catalog, escape, getPage, home, href, locales, opposite } from "./site.mjs";

const labels = {
  de: {
    home: "Startseite", services: "Leistungen", projects: "Projekte", about: "Über uns", contact: "Kontakt",
    articles: "Wissen", allArticles: "Alle Artikel ansehen", read: "Artikel lesen",
    articlesIntro: "Praxisnahe Artikel rund um Websites, digitale Strategien und Online-Kommunikation für Schweizer KMU.", articleContact: "Anfrage starten", legal: "Impressum", privacy: "Datenschutz", skip: "Zum Inhalt",
    breadcrumbs: "Brotkrümelnavigation", related: "Passende Leistungen und Projekte", questions: "Häufige Fragen",
    ask: "Projekt anfragen", children: "Übersicht", by: "Von",
    missing: "Seite nicht gefunden", missingCopy: "Diese Adresse führt zu keiner Seite. Unsere Leistungen und Projekte findest du über die Startseite.",
    relatedArticles: "Das könnte dich auch interessieren",
  },
  en: {
    home: "Home", services: "Services", projects: "Projects", about: "About", contact: "Contact",
    articles: "Articles", allArticles: "View all articles", read: "Read article",
    articlesIntro: "Practical articles on websites, digital strategy and online communication for Swiss SMEs.", articleContact: "Start an enquiry", legal: "Legal notice", privacy: "Privacy", skip: "Skip to content",
    breadcrumbs: "Breadcrumb", related: "Related services and projects", questions: "Frequently asked questions",
    ask: "Discuss your project", children: "Explore", by: "By",
    missing: "Page not found", missingCopy: "This address does not lead to a page. You can find our services and projects from the homepage.",
    relatedArticles: "You might also like",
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
  const recent = publishedArticles.filter((entry) => entry[locale]).slice(0, 3);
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

function archiveCards(entries, locale, base) {
  const de = locale === "de";
  const groups = [
    ["stores", de ? "Onlineshops" : "Online stores"],
    ["software", de ? "Apps und Software" : "Apps and software"],
    ["websites", de ? "Websites und Relaunch" : "Websites and relaunches"],
  ];
  const groupOf = ({ topics }) => topics.includes("ecommerce") ? "stores"
    : topics.includes("apps") || topics.includes("software-budget") ? "software" : "websites";
  return `<nav class="guide-index" aria-label="${de ? "Themen" : "Topics"}">
    ${groups.map(([id, name]) => link("#" + id, name, base)).join("")}
    </nav>${groups.map(([id, name]) =>
      `<section class="guide-group" aria-labelledby="${id}"><h2 id="${id}">${name}</h2>
        ${articleCards(entries.filter(entry => groupOf(entry) === id), locale, base)}</section>`
    ).join("")}`;
}

function relatedArticles(page, locale, base) {
  const related = publishedArticles
    .filter((entry) => entry[locale] && entry !== page
      && !page.excludeRelated?.includes(entry.id) && !entry.excludeRelated?.includes(page.id))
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
  const isProject = page.type === "project";
  const de = locale === "de";
  const isArticle = page.type === "article";
  const isArchive = page.type === "articles";
  const children = (isArchive ? publishedArticles : catalog.filter((entry) => entry.parent === page.id))
    .filter((entry) => entry[locale]);
  const related = (page.related ?? []).map(getPage).filter((entry) => entry?.[locale]);
  const crumb = missing ? "" : `<nav class="seo-breadcrumbs" aria-label="${l.breadcrumbs}"><ol>${ancestors(page).map((entry, index) => {
    const separator = index ? solarIcon('alt-arrow-right', 'breadcrumb-icon') : "";
    return entry === page
      ? `<li aria-current="page">${separator}<span>${escapeText(local.heading)}</span></li>`
      : `<li>${separator}${link(entry[locale].path, pageHeading(entry, locale), base)}</li>`;
  }).join("")}</ol></nav>`;
  const sectionLink = ({ href: target, label }) => link(target, label, base);
  const renderSection = ({ heading, text, items, links, followUp, references, websitePrice, anchor }) => `<section${references ? ' class="service-references"' : isService ? ' class="service-text-section"' : ""}${websitePrice ? ' id="website-price"' : anchor ? ` id="${escape(anchor)}"` : ""}>
    <h2>${escapeText(heading)}</h2>
    ${websitePrice ? renderWebsitePrice(locale, link(locales[locale].home + "#contact-form", l.ask, base, ' class="pill" data-contact data-quote')) : ""}
    ${text ? `<p>${escapeText(text)}</p>` : ""}
    ${references ? `<ul class="service-reference-list" role="list">${references.map(({ id, name, text: summary, ...preview }) =>
      `<li><a class="service-reference-card" href="${escape(href(getPage(id)[locale].path, base))}" data-portfolio-click="${escape(id)}" aria-labelledby="reference-${escape(id)}">
        ${renderImage(preview, base, "service-reference-image", 'loading="lazy"')}
        <h3 id="reference-${escape(id)}">${escapeText(name)}</h3>
        <p>${escapeText(summary)}</p>
        <span>${de ? "Fallstudie ansehen" : "View case study"} ↗</span>
      </a></li>`).join("")}</ul>` : ""}
    ${items?.length ? `<ul>${items.map((item) => `<li>${escapeText(item)}</li>`).join("")}</ul>` : ""}
    ${followUp ? renderArticleMarkdown(followUp, base) : ""}
    ${links?.length ? `<ul class="seo-section-links">${links.map((item) => `<li>${sectionLink(item)}</li>`).join("")}</ul>` : ""}
  </section>`;
  const sections = isService ? [] : local.sections.map(renderSection);
  const faqs = local.faqs?.length ? `<section><h2>${l.questions}</h2>${local.faqs.map(({ question, answer }) =>
    `<details data-faq><summary>${escapeText(question)}</summary><p>${escapeText(answer)}</p></details>`,
  ).join("")}</section>` : "";
  const image = local.dashboard ? `<div class="case-dashboard" aria-hidden="true">${portalDashboard(locale, local.dashboard)}</div>`
    : page.id === "weshop" ? shopVisual(locale, base)
    : !isService && local.image ? renderImage(local, base, isArticle ? "seo-article-image" : "seo-project-image", 'fetchpriority="high"') : "";
  const articleBody = local.bodyMarkdown ? renderArticleMarkdown(local.bodyMarkdown, base) : sections.join("");
  const tools = isArticle ? renderGuideTools(page, locale, base) : "";
  const priceExample = ["website-cost", "webdesign-offerten-vergleichen"].includes(page.id)
    ? renderWebsitePrice(locale, link(getPage("web-development")[locale].path + "#website-price",
      locale === "de" ? "Webdesign ansehen" : "Explore web design", base, ' class="pill" data-service-click="web-development"'))
    : "";
  const caseTopic = isProject ? (de ? "Ähnliches Projekt" : "Similar project") + " · " + local.heading.split(" · ")[0] : undefined;
  const caseSummary = isProject ? `<dl class="case-summary">
    <div><dt>${de ? "Aufgabe" : "Challenge"}</dt><dd>${escape(local.caseGoal)}</dd></div>
    <div><dt>${de ? "Lösung" : "Solution"}</dt><dd>${escape(local.caseResult)}</dd></div>
  </dl>` : "";
  const cta = isProject ? `<section class="service-enquiry case-enquiry" aria-labelledby="case-enquiry-title">
    <div><h2 id="case-enquiry-title">${de ? "Möchtest du ein ähnliches Projekt umsetzen?" : "Want to build a project like this?"}</h2>
    <p>${de ? "Was hat dir an diesem Beispiel gefallen? Erzähl uns, was deine Kundschaft damit machen soll." : "What caught your eye in this example? Tell us what you’d like your customers to do."}</p></div>
    ${contactActions(locale, base, de ? "Projekt besprechen" : "Discuss your project", { quote: true })}
  </section>` : missing ? link(locales[locale].home, l.home, base, ' class="pill"')
    : ["legal", "privacy", "service"].includes(page.type) ? ""
    : contactActions(locale, base, isArticle ? l.articleContact : l.ask);
  const switchTarget = missing ? locales[other].home : page[other]?.path;
  const articleAside = isArticle ? relatedArticles(page, locale, base) : "";
  const mainClass = isArticle ? " seo-main--article" : isArchive ? " seo-main--archive" : isService ? " seo-main--service" : ["project", "service-hub"].includes(page.type) ? " seo-main--work" : "";
  const articleClasses = local.bodyMarkdown ? "seo-copy seo-editorial" : "seo-copy";
  const updated = isArticle && page.dateModified
    ? ` · ${locale === "de" ? "Aktualisiert" : "Updated"} <time datetime="${page.dateModified}">${new Intl.DateTimeFormat(locale === "de" ? "de-CH" : "en-GB", { dateStyle: "long", timeZone: "UTC" }).format(new Date(page.dateModified))}</time>`
    : "";
  const calculatorLink = tools && page.id !== "website-relaunch"
    ? link("#cost-calculator", locale === "de" ? "Mit Schweizer Richtwerten rechnen" : "Estimate costs using Swiss market rates", base)
    : "";
  const intro = `<div class="seo-intro">${isProject ? `<p class="kicker">${de ? "Fallstudie" : "Case study"} · ${escape(local.caseType)}</p>` : ""}<h1 id="article-title">${escapeText(local.heading)}</h1><p class="lead">${escapeText(local.intro)}</p>
    ${local.address ? `<address class="seo-address">${local.address.map(escapeText).join("<br />")}</address>` : ""}
    ${page.author ? `<p>${l.by} ${link(getPage("about")[locale].path, page.author, base)}${updated}</p>` : ""}
    ${calculatorLink}
    ${isArticle || page.type === "project" ? "" : image}
    ${local.externalUrl ? `<p>${link(local.externalUrl, local.externalLabel, base, ` data-portfolio-click="${page.id}"`)}</p>` : ""}
  </div>`;
  const content = `<a class="skip" href="#main">${l.skip}</a>
    ${renderSiteHeader(locale, base, switchTarget, false, page.id)}
    ${page.type === "about" ? renderAbout(local, locale, base) : `<main id="main" class="wrap seo-main${mainClass}">
      ${isService ? renderService(page, locale, base, crumb, renderSection) : `${crumb}
      ${page.type === "project" ? `<div class="work-intro">${intro}${image}</div>${caseSummary}` : intro}
      ${isArticle ? `<div class="article-layout${articleAside ? " article-layout--related" : ""}">
        <div class="article-content">
          ${image}
          <article class="${articleClasses}" aria-labelledby="article-title">${page.id === "website-relaunch" ? tools + articleBody : articleBody + tools}${faqs}${priceExample}</article>
          ${cta}
        </div>
        ${articleAside}
      </div>` : `<div class="seo-copy">${sections.join("")}${faqs}</div>`}`}
      ${page.id === "weshop" ? orderExample(locale) : ""}
      ${page.type === "privacy" ? '<div data-cookie-settings></div>' : ""}
      ${children.length ? `<section aria-label="${isArchive ? l.allArticles : l.children}">${isArchive ? archiveCards(children, locale, base) : cards(children, locale, base)}</section>` : ""}
      ${related.length ? `<section><h2>${l.related}</h2>${cards(related, locale, base)}</section>` : ""}
      ${isArticle ? "" : cta}
    </main>`}
    ${renderFooter(locale, base)}
    ${renderContactDialog(locale, base, false, isService ? local.enquiryTopic ?? local.heading : caseTopic)}`;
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
