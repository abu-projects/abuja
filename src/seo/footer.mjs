import { registeredStreet } from "./content.mjs";
import { escape, getPage, href, locales, logo } from "./site.mjs";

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
            <address class="footer-address"><span class="footer-icon footer-icon--pin" aria-hidden="true"></span><span>${address}</span></address>
          </div>
          <nav class="footer-links" aria-label="${text.navigation}">
            <div class="footer-link-group">
              <a href="${path("legal")}"><span class="footer-icon footer-icon--paper" aria-hidden="true"></span>${text.legal}</a>
              <a href="${path("privacy")}" data-privacy-link><span class="footer-icon footer-icon--shield" aria-hidden="true"></span>${text.privacy}</a>
            </div>
            <div class="footer-link-group">
              <a href="${termsUrl}"${onHome ? " data-legal" : ""}><span class="footer-icon footer-icon--paper" aria-hidden="true"></span>${escape(text.terms)}</a>
              <a href="${path("articles")}"><span class="footer-icon footer-icon--book" aria-hidden="true"></span>${text.articles}</a>
            </div>
          </nav>
        </div>
      </div>
      <div class="footer-base">
        <div class="wrap footer-base-row">
          <small>© 2026 ${text.copyright} · Steinhausen, CH</small>
          <a href="#top" class="footer-top" aria-label="${text.top}"></a>
        </div>
      </div>
    </footer>`;
}
