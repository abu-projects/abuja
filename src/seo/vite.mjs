import { websiteCheck } from '../ui/website-check.mjs';
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { renderContactDialog, renderContactForm } from "../ui/contact.mjs";
import { renderToolkit } from "../ui/toolkit.js";
import { renderProcess } from "../ui/process.js";
import { serviceActions, whatsappIcon, whatsappLink } from "../ui/contact-actions.mjs";
import { renderSiteHeader } from "../ui/site-header.mjs";
import { solarIcon } from "../ui/solar-icons.mjs";
import { shopPreview, shopMenu } from "../ui/shop-preview.mjs";
import { renderHomeTeam } from "../ui/team.mjs";
import { people } from "./about-content.mjs";
import { serviceAssets } from "./service-layout.mjs";
import { services } from "./services.mjs";
import { fillPrices, prices } from "./prices.mjs";
import { websiteMaintenance } from "./website-pricing.mjs";
import { pages } from "./content.mjs";
import { renderFooter } from "./footer.mjs";
import { metadata } from "./metadata.mjs";
import { notFound, renderPage, renderRecentArticles } from "./render.mjs";
import { escape, getPage, home, href, locales, logo, opposite, pageLocales, sitemap, socialImage } from "./site.mjs";

const routes = pages.flatMap((page) => pageLocales(page).map((locale) => [page[locale].path, { page, locale }]));
const byPath = new Map(routes);
const shopRedirects = new Map([
  ["/praxis/weshop/", getPage("mode-shop").de.path],
  ["/en/work/weshop/", getPage("mode-shop").en.path],
]);
const byCard = new Map(services.map((service) => [service.card, service]));
const stableFiles = new Set([
  whatsappIcon, shopMenu, logo, socialImage, "assets/fonts/varela-round/OFL.txt",
  ...people.map(({ image }) => image),
  ...services.flatMap(serviceAssets),
  ...routes.flatMap(([, { page, locale }]) => {
    const local = page[locale];
    const references = local.sections?.flatMap(({ references }) => references ?? []) ?? [];
    return [local.image, local.shareImage?.path, ...references.map(({ image }) => image)]
      .filter(Boolean).map((path) => path.replace(/^\//, ""));
  }),
]);
const templateName = "seo-page.html";
const robots = readFileSync(new URL("../../robots.txt", import.meta.url), "utf8");
const renderLlms = () => fillPrices(readFileSync(new URL("../../llms.txt", import.meta.url), "utf8"));
const fileNameFor = (path) => path.slice(1) + "index.html";

export function seoSite() {
  let config;
  let staging;
  return {
    name: "abuja-static-seo",
    configResolved(value) {
      config = value;
      staging = value.command !== "build" || value.mode === "staging" || value.base !== "/";
    },
    configureServer(server) {
      server.middlewares.use(async (request, response, next) => {
        const path = new URL(request.url, "http://localhost").pathname;
        if (path === "/llms.txt") {
          response.setHeader("Content-Type", "text/plain; charset=utf-8");
          return response.end(renderLlms());
        }
        const redirect = shopRedirects.get(path) ?? shopRedirects.get(path + "/");
        if (redirect) {
          response.writeHead(301, { Location: href(redirect, config.base) });
          return response.end();
        }
        const route = byPath.get(path) ?? byPath.get(path + "/");
        if (!route && path !== "/404.html") return next();
        try {
          const template = readFileSync(resolve(config.root, templateName), "utf8");
          const { page, locale } = route ?? { page: notFound, locale: "de" };
          const html = renderPage(template, page, locale, config.base, true);
          response.statusCode = route ? 200 : 404;
          response.setHeader("Content-Type", "text/html; charset=utf-8");
          response.end(await server.transformIndexHtml(path, html));
        } catch (error) {
          next(error);
        }
      });
    },
    transformIndexHtml: {
      order: "pre",
      handler(html, context) {
        if (!html.includes("<!-- abuja:homepage -->")) return html;
        const locale = context.filename.endsWith("/en.html") ? "en" : "de";
        return fillPrices(html).replace("<!-- abuja:homepage -->", () => metadata(home, locale, staging))
          .replace("<!-- abuja:header -->", () => renderSiteHeader(locale, config.base, locales[opposite(locale)].home, true))
          .replace("<!-- abuja:footer -->", () => renderFooter(locale, config.base, true))
          .replace("<!-- abuja:maintenance -->", () => {
            const path = getPage("web-development")[locale].path;
            return `<a href="${escape(href(path, config.base))}#website-price">${escape(websiteMaintenance[locale].rate)}</a>`;
          })
          .replaceAll(/<!-- abuja:service-link ([a-z]+) -->/g, (_placeholder, card) => {
            const service = byCard.get(card);
            const { path, heading, homepageLink, landing } = service[locale];
            const label = locale === "de" ? "Mehr erfahren" : "Learn more";
            const price = landing.rate ?? landing.pricing?.shortLabel ?? landing.pricing?.linkLabel ?? (card === "web"
              ? (locale === "de" ? `Firmenwebsite ab ${prices.website}` : `Business website from ${prices.website}`)
              : (locale === "de" ? "Preis auf Anfrage" : "Price on request"));
            return `<p class="service-rate">${escape(price)}</p>
              ${serviceActions(locale, config.base)}
              <a class="inline-link service-details-link" href="${escape(href(path, config.base))}" aria-label="${escape(homepageLink ?? `${label} · ${heading}`)}" data-service-click="${service.id}">${escape(homepageLink ?? label)} ${solarIcon('alt-arrow-right')}</a>`;
          })
          .replace("<!-- abuja:recent-articles -->", () => renderRecentArticles(locale, config.base))
          .replace("<!-- abuja:website-check -->", () => websiteCheck(locale))
          .replace("<!-- abuja:shop -->", () => shopPreview(locale, config.base))
          .replaceAll(/<!-- abuja:case ([a-z-]+) -->/g, (_, id) => {
            const entry = getPage(id)[locale];
            return `<a class="case-link" data-portfolio-click="${id}" href="${escape(href(entry.path, config.base))}" aria-label="${locale === "de" ? "Fallstudie ansehen" : "View case study"} · ${escape(entry.heading)}">${locale === "de" ? "Fallstudie ansehen" : "View case study"} ↗</a>`;
          })
          .replace("<!-- abuja:team -->", () => renderHomeTeam(locale, config.base))
          .replace("<!-- abuja:whatsapp-person -->", () => whatsappLink(locale, config.base, "person"))
          .replace("<!-- abuja:whatsapp-hero -->", () => whatsappLink(locale, config.base))
          .replace("<!-- abuja:contact-form -->", () => renderContactForm(locale, config.base))
          .replace("<!-- abuja:contact-dialog -->", () => renderContactDialog(locale, config.base, true))
          .replace("<!-- marknate:toolkit -->", () => renderToolkit(locale))
          .replace("<!-- marknate:process -->", () => renderProcess(locale))
          .replaceAll(/<!-- solar:([a-z-]+)(?: ([a-z-]+))? -->/g, (_placeholder, name, className) => solarIcon(name, className))
          .replaceAll(/%%ABUJA_(WEB|SHOP)_CALC%%/g, (_tag, type) => {
            const guide = getPage(type === "WEB" ? "website-cost" : "online-store-cost");
            return href(guide[locale].path, config.base) + "#cost-calculator";
          })
          .replaceAll(/%%ABUJA_(PRIVACY|LEGAL)%%/g, (_tag, type) => href(getPage(type.toLowerCase())[locale].path, config.base));
      },
    },
    generateBundle: {
      order: "post",
      handler(_options, bundle) {
        const template = bundle[templateName];
        if (!template || typeof template.source !== "string") this.error("Missing SEO page template.");
        delete bundle[templateName];
        for (const [oldPath, destination] of shopRedirects) {
          const url = escape(href(destination, config.base));
          this.emitFile({
            type: "asset", fileName: fileNameFor(oldPath),
            source: `<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url=${url}"><title>House of R-Martin</title><a href="${url}">House of R-Martin</a>`,
          });
        }
        for (const [path, { page, locale }] of routes) {
          this.emitFile({
            type: "asset", fileName: fileNameFor(path), source: renderPage(template.source, page, locale, config.base, staging),
          });
        }
        this.emitFile({ type: "asset", fileName: "404.html", source: renderPage(template.source, notFound, "de", config.base, staging) });
        this.emitFile({ type: "asset", fileName: "robots.txt", source: staging ? robots.replace(/^Sitemap:.*\n?/m, "") : robots });
        this.emitFile({ type: "asset", fileName: "llms.txt", source: renderLlms() });
        if (!staging) this.emitFile({ type: "asset", fileName: "sitemap.xml", source: sitemap() });
        for (const fileName of stableFiles) {
          this.emitFile({ type: "asset", fileName, source: readFileSync(resolve(config.root, fileName)) });
        }
      },
    },
  };
}

