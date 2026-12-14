import assert from "node:assert/strict";
import { existsSync, readFileSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
import { prices } from "../src/seo/prices.mjs";
import { abs, catalog, home, indexable, locales, opposite, pageLocales, socialImage } from "../src/seo/site.mjs";

const directory = resolve(process.argv[2] ?? "dist-local");
const builds = catalog.flatMap((page) => pageLocales(page).map((locale) => ({ page, locale })));
const toFile = (path) => join(directory, path, path.endsWith("/") ? "index.html" : "");
const contents = (path) => readFileSync(toFile(path), "utf8");
const routes = new Map(builds.map(({ page, locale }) => [page[locale].path, contents(page[locale].path)]));
const titles = new Set();
const descriptions = new Set();
const tags = (text, tag) => [...text.matchAll(new RegExp(`<${tag}\\b[^>]*>`, "gi"))].map(([element]) =>
  Object.fromEntries([...element.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|\x27([^\x27]*)\x27)/g)].map(([, name, double, single]) =>
    [name, (double ?? single).replaceAll("&amp;", "&")])),
);
const safe = /(?:streetAddress|latitude|longitude|www\.abuja\.ch|marknate\.ch|localhost|%%PRICE_|%%ABUJA_|<!-- abuja:)/i;

for (const { page, locale } of builds) {
  const { path } = page[locale];
  const html = routes.get(path);
  const link = tags(html, "link");
  const meta = tags(html, "meta");
  const [title] = [...html.matchAll(/<title>(.+?)<\/title>/gi)].map((match) => match[1]);
  const description = meta.find(({ name }) => name === "description")?.content;
  assert.ok(title && !titles.has(title), `Missing/duplicate title on ${path}`);
  assert.ok(description && !descriptions.has(description), `Missing/duplicate description on ${path}`);
  titles.add(title);
  descriptions.add(description);
  assert.equal(tags(html, "h1").length, 1, `H1 on ${path}`);
  assert.equal(tags(html, "html")[0]?.lang, locales[locale].lang, `Locale on ${path}`);
  assert.deepEqual(link.filter(({ rel }) => rel === "canonical").map(({ href }) => href), [abs(path)], `Canonical on ${path}`);
  assert.ok(!safe.test(html), `Unexpected private data, domain or template token on ${path}`);
  for (const property of ["og:title", "og:description", "og:image", "og:url", "og:locale"]) {
    assert.ok(meta.some((tag) => tag.property === property && tag.content), `Missing ${property} on ${path}`);
  }
  const alternates = link.filter(({ hreflang }) => hreflang);
  const directives = meta.filter(({ name }) => name === "robots").map(({ content }) => content);
  if (indexable(page)) {
    assert.deepEqual(directives, ["index,follow,max-image-preview:large"], `Robots on ${path}`);
    const other = opposite(locale);
    assert.deepEqual(alternates.map(({ hreflang, href }) => [hreflang, href]), page[other] ? [
      ["de-CH", abs(page.de.path)], ["en", abs(page.en.path)], ["x-default", abs(page.de.path)],
    ] : [], `Reciprocal hreflang on ${path}`);
    assert.deepEqual(meta.filter(({ property }) => property === "og:locale:alternate").map(({ content }) => content),
      page[other] ? [locales[other].og] : [], `Open Graph translation on ${path}`);
    assert.deepEqual(tags(html, "a").filter((tag) => tag["data-language-switch"]).map(({ href }) => href),
      page[other] ? [page[other].path] : [], `Language switch on ${path}`);
    const [json] = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((match) => JSON.parse(match[1]));
    const graph = json?.["@graph"];
    assert.ok(graph?.some((entry) => entry["@id"] === abs("/#organization")), `Organization on ${path}`);
    assert.ok(graph.some((entry) => entry.url === abs(path)), `Page schema on ${path}`);
    if (page.type === "service") {
      assert.ok(graph.some((entry) => entry["@type"] === "Service" && entry.provider?.["@id"] === abs("/#organization")), `Service schema on ${path}`);
    }
  } else {
    assert.deepEqual(directives, ["noindex,follow"], `Robots on ${path}`);
    assert.equal(alternates.length, 0, `Index exclusions on ${path}`);
  }
  for (const image of tags(html, "img")) {
    assert.ok(Object.hasOwn(image, "alt"), `Missing alt on ${path}: ${image.src}`);
  }
  for (const item of [...tags(html, "a"), ...tags(html, "img"), ...tags(html, "script"), ...link]) {
    const target = item.href || item.src;
    if (!target || /^(?:data:|mailto:|tel:)/i.test(target)) continue;
    const url = new URL(target, abs(path));
    if (url.origin !== new URL(abs("/")).origin) continue;
    assert.ok(existsSync(toFile(decodeURIComponent(url.pathname))) && statSync(toFile(decodeURIComponent(url.pathname))).isFile(),
      `Broken internal URL from ${path}: ${target}`);
    if (url.hash && routes.has(url.pathname)) {
      const id = decodeURIComponent(url.hash.slice(1));
      const targetHtml = routes.get(url.pathname);
      assert.ok(targetHtml.includes(`id="${id}"`) || targetHtml.includes(`id=\x27${id}\x27`), `Broken fragment from ${path}: ${target}`);
    }
  }
}

const services = catalog.filter(({ type }) => type === "service");
for (const [locale, { home }] of Object.entries(locales)) {
  const homepage = contents(home);
  const cards = [...homepage.matchAll(/<article\b[^>]*data-service="([^"]+)"[^>]*>([\s\S]*?)<\/article>/g)];
  assert.deepEqual(cards.map(([, card]) => card).sort(), services.map(({ card }) => card).sort(),
    `Homepage service cards on ${home}`);
  for (const service of services) {
    const { card, id } = service;
    const { path } = service[locale];
    const [, , markup] = cards.find(([, key]) => key === card);
    assert.deepEqual(tags(markup, "a").filter((tag) => tag["data-service-click"] === id).map((tag) => tag.href),
      [path], `Dedicated link on homepage card ${card} on ${home}`);
  }
}

const webDesign = catalog.find(({ id }) => id === "web-development");
const purchaseGuides = ["website-cost", "wix-oder-webagentur-schweiz", "von-wix-zur-individuellen-website", "website-relaunch"];

for (const locale of Object.keys(locales)) {
  const service = webDesign[locale];
  const serviceHtml = contents(service.path);
  const serviceLinks = tags(serviceHtml, "a");
  assert.equal([...serviceHtml.matchAll(/<a\b[^>]*\bdata-contact data-quote>/g)].length, 4);
  assert.ok(serviceHtml.includes(`<option selected>${service.enquiryTopic}</option>`));
  const [, references] = serviceHtml.match(/<section class="service-references">([\s\S]*?)<\/section>/);
  const referenceCases = ["rail-cycles", "transpara", "physio", "recz"].map(id =>
    catalog.find(page => page.id === id)[locale]);
  assert.deepEqual(tags(references, "a").map(tag => tag.href), referenceCases.map(entry => entry.path),
    `Case study links on ${service.path}`);
  for (const entry of referenceCases) {
    assert.ok(tags(contents(entry.path), "a").some(tag => tag.href === entry.externalUrl && tag.target === "_blank"),
      `External reference on ${entry.path}`);
  }
  assert.equal(tags(references, "h3").length, 4);
  assert.doesNotMatch(serviceHtml, /class="service-image"/);
  assert.deepEqual(tags(references, "img").map(({ src }) => src), [
    "/assets/imgs/work/rail-screen.webp",
    "/assets/imgs/work/transpara-desktop.webp",
    "/assets/imgs/work/physio-screen.webp",
    "/assets/imgs/work/recz-search.webp",
  ], `Project screenshots on ${service.path}`);
  assert.ok(tags(references, "img").every(({ alt, loading }) => alt && loading === "lazy"));
  for (const [index, id] of purchaseGuides.entries()) {
    const { path } = catalog.find((page) => page.id === id)[locale];
    const [, body] = contents(path).match(/<article\b[^>]*>([\s\S]*?)<\/article>/);
    const links = tags(body, "a");
    assert.equal(links.filter((tag) => tag.href === service.path).length, 1, `Inline service link on ${path}`);
    assert.ok(!links.some((tag) => tag.href === webDesign[opposite(locale)].path), `Wrong service language on ${path}`);
    if (index === 0 || index === 2) {
      assert.ok(serviceLinks.some((tag) => tag.href === path), `Missing guide ${path} on ${service.path}`);
    }
  }
}

const quoteGuide = catalog.find(({ id }) => id === "webdesign-offerten-vergleichen");
assert.deepEqual(pageLocales(quoteGuide), ["de"], "Swiss German only for the offerten guide");
const quotePath = quoteGuide.de.path;
const quoteHtml = contents(quotePath);
// Check editorial links separately from the shared service menu.
const quoteLinks = tags(quoteHtml.match(/<article\b[^>]*>([\s\S]*?)<\/article>/)[1], "a");
assert.equal(tags(quoteHtml, "table").length, 1);
assert.equal(tags(quoteHtml, "th").filter(({ scope }) => scope === "row").length, 8);
assert.equal(tags(quoteHtml, "blockquote").length, 1);
assert.equal(quoteLinks.filter(({ href }) => href === webDesign.de.path).length, 1);
assert.ok(!quoteLinks.some(({ href }) => href === catalog.find(({ id }) => id === "website-cost").de.path));
assert.ok(existsSync(toFile(quoteGuide.de.shareImage.path)));
for (const locale of Object.keys(locales)) {
  const archivePath = catalog.find(({ id }) => id === "articles")[locale].path;
  assert.equal(tags(contents(archivePath), "a").filter(({ href }) => href === quotePath).length, locale === "de" ? 1 : 0);
}

const sitemap = contents("/sitemap.xml");
assert.deepEqual([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]).sort(),
  builds.filter(({ page }) => indexable(page)).map(({ page, locale }) => abs(page[locale].path)).sort());
assert.match(contents("/robots.txt"), /^Sitemap: https:\/\/abuja\.ch\/sitemap\.xml$/m);
assert.match(contents("/404.html"), /<meta name="robots" content="noindex,follow"/);
const llms = contents("/llms.txt");
assert.ok(!safe.test(llms));
for (const price of Object.values(prices)) assert.ok(llms.includes(price), `Missing ${price} in llms.txt`);

const faqPrices = {
  [home.id]: ["website", "annualMaintenance", "wooCommerce", "customShop", "mobileApp", "webApp", "portal", "audit"],
  "web-development": ["website", "annualMaintenance"],
  ecommerce: ["wooCommerce", "customShop"],
  "app-development": ["mobileApp"],
  "web-apps": ["webApp", "portal"],
  "ux-ui-design": ["audit", "landingDesign", "websiteDesign", "mobileDesign", "dashboardDesign"],
};
for (const { page, locale } of builds) {
  if (!faqPrices[page.id]) continue;
  const path = page[locale].path;
  const html = routes.get(path);
  const faq = page === home ? html.split('id="fragen"')[1]?.split("</section>")[0]
    : html.match(/<details data-faq[^>]*>[\s\S]*?<\/details>/g)?.join("");
  for (const key of faqPrices[page.id]) {
    assert.ok(faq?.includes(prices[key]), `Missing ${key} price in FAQ on ${path}`);
  }
}
assert.ok(existsSync(toFile("/" + socialImage)));
assert.ok(!existsSync(toFile("/seo-page.html")));
console.log(`SEO release checked: ${routes.size} pages, ${titles.size} unique titles, ${builds.filter(({ page }) => indexable(page)).length} sitemap URLs, links, metadata and schema.`);
