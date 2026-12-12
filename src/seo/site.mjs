import { pages } from "./content.mjs";

export const origin = "https://abuja.ch";
export const brand = "ABUJA Digitalstudio";
export const logo = "assets/imgs/abuja-logo.svg";
export const socialImage = "assets/imgs/abuja-share.png";
export const publicEmail = "info@abuja.ch";
export const whatsapp = "https://wa.me/41788129500";
export const locales = {
  de: { lang: "de-CH", og: "de_CH", home: "/" },
  en: { lang: "en", og: "en_CH", home: "/en.html" },
};

export const home = {
  id: "home",
  type: "home",
  de: {
    path: "/",
    heading: "Websites, Onlineshops und Apps für die Schweiz",
    title: "ABUJA · Webentwicklung, Shops & Apps aus Zug",
    description: "Webdesign und Entwicklung aus Steinhausen bei Zug für Schweizer KMU. Teste unseren anpassbaren Onlineshop oder plane eine individuelle Web-App.",
  },
  en: {
    path: "/en.html",
    heading: "Websites, online stores and apps for Switzerland",
    title: "ABUJA · Web development, stores & apps in Zug",
    description: "Web design and development from Steinhausen, Zug for Swiss SMEs. Try our configurable online store or plan a custom website, portal or mobile app.",
  },
};

export const indexable = (page) => !page.noindex && page.type !== "error";
export const pageLocales = (page) => Object.keys(locales).filter((locale) => page[locale]);
export const opposite = (locale) => locale === "de" ? "en" : "de";
export const abs = (path) => new URL(path, origin).href;
export const href = (path, base = "/") => path.startsWith("/") ? base + path.slice(1) : path;
export const escape = (value) => String(value).replace(/[&<>"\x27]/g, (character) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "\x27": "&#39;",
}[character]));

export const catalog = [home, ...pages];
const lookup = new Map(catalog.map((page) => [page.id, page]));
export const getPage = (id) => lookup.get(id);
export const ancestors = (page) => page.type === "home" ? [] : [
  home, ...(page.parent ? [getPage(page.parent)] : []), page,
];

export function sitemap() {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${catalog.filter(indexable).flatMap((page) => pageLocales(page).map((locale) =>
    `  <url><loc>${escape(abs(page[locale].path))}</loc></url>`,
  )).join("\n")}
</urlset>
`;
}
