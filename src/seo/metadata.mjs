import { people } from "./about-content.mjs";
import { searchDiscovery } from "../agents/search-discovery.mjs";
import { abs, ancestors, brand, escape, indexable, locales, logo, pageLocales, publicEmail, socialImage } from "./site.mjs";

const organizationId = abs("/#organization");
const websiteId = abs("/#website");
const country = { "@type": "Country", name: "Switzerland", identifier: "CH" };

function structuredData(page, locale) {
  const { lang } = locales[locale];
  const { path, heading, description } = page[locale];
  const url = abs(path);
  const itemId = `${url}#main`;
  const item = {
    "@type": { service: "Service", project: "CreativeWork", article: "Article" }[page.type],
    "@id": itemId, name: heading, description, url,
  };
  const webPage = {
    "@type": { about: "AboutPage", contact: "ContactPage", "service-hub": "CollectionPage", "project-hub": "CollectionPage", articles: "CollectionPage" }[page.type] ?? "WebPage",
    "@id": `${url}#webpage`, url, name: heading, description, inLanguage: lang,
    isPartOf: { "@id": websiteId }, about: { "@id": organizationId },
  };
  const graph = [{
    "@type": "Organization", "@id": organizationId, name: brand, url: abs("/"),
    logo: abs(logo), email: publicEmail, areaServed: country,
    telephone: "+41788129500",
    address: { "@type": "PostalAddress", addressLocality: "Steinhausen", addressRegion: "ZG", postalCode: "6312", addressCountry: "CH" },
    description: locale === "de" ? "Digitalstudio für KMU in der Schweiz mit Sitz in Steinhausen, Zug." : "Digital studio for Swiss SMEs based in Steinhausen, Zug.",
  }, {
    "@type": "WebSite", "@id": websiteId, url: abs("/"), name: brand,
    publisher: { "@id": organizationId }, inLanguage: Object.values(locales).map(({ lang }) => lang),
  }, webPage];
  if (page.type === "about" || page.type === "home") {
    webPage.mentions = people.map(person => ({
      "@type": "Person", name: person.name, jobTitle: person[locale].role,
      image: abs(person.image), sameAs: [person.linkedin], worksFor: { "@id": organizationId },
    }));
  }
  if (page.type !== "home") {
    webPage.breadcrumb = { "@id": `${url}#breadcrumbs` };
    graph.push({
      "@type": "BreadcrumbList", "@id": webPage.breadcrumb["@id"],
      itemListElement: ancestors(page).map((entry, index) => ({
        "@type": "ListItem", position: index + 1, name: index === 0
          ? (locale === "de" ? "Startseite" : "Home") : entry[locale].heading,
        item: abs(entry[locale].path),
      })),
    });
  }
  if (item["@type"]) {
    webPage.mainEntity = { "@id": itemId };
    if (page.type === "service") Object.assign(item, {
      serviceType: heading, provider: { "@id": organizationId }, areaServed: country,
    });
    else Object.assign(item, {
      inLanguage: lang, ...(page.type === "article" ? { creator: { "@id": organizationId } } : {}),
      ...(page.type === "article" ? { headline: heading, author: { "@id": organizationId }, publisher: { "@id": organizationId } } : {}),
      ...(page[locale].image ? { image: abs(page[locale].image) } : {}),
    });
    if (page.type === "article") {
      item.mainEntityOfPage = { "@id": webPage["@id"] };
      if (page.dateModified) item.dateModified = page.dateModified;
    }
    graph.push(item);
  }
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replaceAll("<", "\\u003c");
}

const meta = (key, value, attribute = "name") => `<meta ${attribute}="${key}" content="${escape(value)}" />`;
const og = (key, value) => meta(`og:${key}`, value, "property");

export function metadata(page, locale, staging = false) {
  const { path, title, description } = page[locale];
  const url = abs(path);
  const cover = ["article", "project"].includes(page.type) ? page[locale] : {};
  const preview = abs(cover.shareImage?.path ?? cover.image ?? socialImage);
  const translations = pageLocales(page);
  const previewAlt = cover.imageAlt ?? brand;
  const tags = [`<title>${escape(title)}</title>`, meta("description", description),
    meta("robots", !staging && indexable(page) ? "index,follow,max-image-preview:large" : "noindex,follow"),
    meta("theme-color", "#073f2e")];
  if (page.type === "error") return tags.join("\n    ");
  if (!staging) tags.push(...Object.entries(searchDiscovery).map(([key, value]) => meta(`agent:${key}`, value)));
  tags.push(`<link rel="canonical" href="${escape(url)}" />`);
  if (indexable(page) && translations.length > 1) {
    for (const key of translations) {
      tags.push(`<link rel="alternate" hreflang="${locales[key].lang}" href="${escape(abs(page[key].path))}" />`);
    }
    if (page.de) tags.push(`<link rel="alternate" hreflang="x-default" href="${escape(abs(page.de.path))}" />`);
  }
  tags.push(og("type", page.type === "article" ? "article" : "website"), og("site_name", brand), og("title", title),
    og("description", description), og("url", url), og("locale", locales[locale].og),
    ...translations.filter((key) => key !== locale).map((key) => og("locale:alternate", locales[key].og)), og("image", preview),
    og("image:width", cover.shareImage?.width ?? cover.imageWidth ?? 1200),
    og("image:height", cover.shareImage?.height ?? cover.imageHeight ?? 630), og("image:alt", previewAlt),
    meta("twitter:card", "summary_large_image"), meta("twitter:title", title), meta("twitter:description", description),
    meta("twitter:image", preview), meta("twitter:image:alt", previewAlt));
  if (indexable(page)) tags.push(`<script type="application/ld+json">${structuredData(page, locale)}</script>`);
  return tags.join("\n    ");
}
