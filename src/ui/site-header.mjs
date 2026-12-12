import { escape, getPage, href, locales, logo, opposite } from '../seo/site.mjs';
import { whatsappLink } from './contact-actions.mjs';

const sections = ['#projekte', '#schwerpunkte', '#ablauf', '#team', '#articles'];
const copy = {
  de: {
    links: ['Projekte', 'Leistungen', 'Ablauf', 'Über uns', 'Wissen'],
    contact: 'Anfrage starten', navigation: 'Hauptnavigation', mobile: 'Mobile Navigation', menu: 'Menü',
    language: 'English', languageCode: 'EN',
  },
  en: {
    links: ['Projects', 'Services', 'Process', 'About us', 'Articles'],
    contact: 'Start an enquiry', navigation: 'Main navigation', mobile: 'Mobile navigation', menu: 'Menu',
    language: 'Deutsch', languageCode: 'DE',
  },
};

export function renderSiteHeader(locale, base, languagePath, onHome = false) {
  const text = copy[locale];
  const other = opposite(locale);
  const home = onHome ? '' : href(locales[locale].home, base);
  const subpages = { '#articles': 'articles', '#team': 'about' };
  const navigation = sections.map((anchor, index) => {
    const target = !onHome && subpages[anchor] ? href(getPage(subpages[anchor])[locale].path, base) : home + anchor;
    return `<a href="${escape(target)}">${text.links[index]}</a>`;
  }).join('');
  const contact = `href="${escape(home + '#contact-form')}" data-contact`;
  const image = href('/' + logo, base) + (onHome ? '?no-inline' : '');

  return `<noscript><style>.mobile-nav { display: grid; padding-block: 1rem; }.menu-toggle { display: none; }</style></noscript>
    <header class="site-head">
      <div class="wrap bar">
        <a class="wordmark" href="${escape(home || '#top')}"><img src="${escape(image)}" alt="Abuja" width="88" height="39" /></a>
        <nav class="main-nav" aria-label="${text.navigation}">${navigation}</nav>
        <div class="nav-end">
          <a class="pill small" ${contact}>${text.contact}</a>
          ${whatsappLink(locale, base, 'header')}
          ${languagePath ? `<a class="lang" lang="${other}" hreflang="${locales[other].lang}" aria-label="${text.languageCode} · ${text.language}" href="${escape(href(languagePath, base))}" data-language-switch="${locales[other].lang}">${text.languageCode}</a>` : ""}
          <button class="menu-toggle" type="button" aria-controls="mobile-nav" aria-expanded="false">${text.menu}</button>
        </div>
      </div>
      <nav id="mobile-nav" class="wrap mobile-nav" aria-label="${text.mobile}">
        ${navigation}<a ${contact}>${text.contact}</a>
      </nav>
    </header>`;
}
