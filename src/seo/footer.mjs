import { registeredStreet } from "./content.mjs";
import { escape, getPage, href, locales, logo } from "./site.mjs";
import { solarIcon } from "../ui/solar-icons.mjs";

const copy = {
  de: {
    tagline: "Digitale Lösungen aus der Schweiz",
    navigation: "Rechtliches und Wissen",
    legal: "Impressum",
    privacy: "Datenschutzerklärung",
    terms: "AGB",
    articles: "Wissen",
    copyright: "Abuja ist ein Angebot der Tanja Jans GmbH",
    top: "Zurück nach oben",
  },
  en: {
    tagline: "Digital solutions from Switzerland",
    navigation: "Legal and articles",
    legal: "Legal notice",
    privacy: "Privacy policy",
    terms: "Terms & Conditions",
    articles: "Articles",
    copyright: "Abuja is a service by Tanja Jans GmbH",
    top: "Back to top",
  },
};

export function renderFooter(locale, base, onHome = false) {
  const text = copy[locale];
  const homeUrl = escape(href(locales[locale].home, base));
  const path = (id) => escape(href(getPage(id)[locale].path, base));
  const termsUrl = (onHome ? "" : homeUrl) + "#agb-modal";
  const logoUrl = href("/" + logo, base) + (onHome ? "?no-inline" : "");
  const address = [...registeredStreet, "CH"].map(escape).join(", ");

  return `<footer class="site-footer" id="footer">
      <div class="footer-landscape">
        <div class="wrap footer-grid">
          <div class="footer-brand">
            <a href="${homeUrl}"><img src="${escape(logoUrl)}" alt="Abuja" width="160" height="71" /></a>
            <p>${text.tagline}</p>
            <address class="footer-address">${solarIcon('map-point', 'footer-icon')}<span>${address}</span></address>
          </div>
          <nav class="footer-links" aria-label="${text.navigation}">
            <div class="footer-link-group">
              <a href="${path("legal")}">${solarIcon('document-text', 'footer-icon')}${text.legal}</a>
              <a href="${path("privacy")}" data-privacy-link>${solarIcon('shield-check', 'footer-icon')}${text.privacy}</a>
            </div>
            <div class="footer-link-group">
              <a href="${termsUrl}"${onHome ? " data-legal" : ""}>${solarIcon('document-text', 'footer-icon')}${escape(text.terms)}</a>
              <a href="${path("zug")}">${solarIcon('map-point', 'footer-icon')}${locale === "de" ? "Webagentur Zug" : "Web agency in Zug"}</a>
              <a href="${path("articles")}">${solarIcon('book-bookmark', 'footer-icon')}${text.articles}</a>
            </div>
          </nav>
        </div>
      </div>
      <div class="footer-base">
        <div class="wrap footer-base-row">
          <small>© 2026 ${text.copyright} · Steinhausen, CH</small>
          <a href="#top" class="footer-top" aria-label="${text.top}">${solarIcon('alt-arrow-up')}</a>
        </div>
      </div>
    </footer>`;
}
