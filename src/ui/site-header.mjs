import { escape, getPage, href, locales, logo, opposite } from '../seo/site.mjs';
import { whatsappLink } from './contact-actions.mjs';
import { solarIcon } from './solar-icons.mjs';

const serviceLinks = [
  ['web-development', 'monitor', 'Websites', 'Websites'],
  ['ecommerce', 'layers', 'Onlineshops', 'Online shops'],
  ['app-development', 'phone', 'Mobile Apps', 'Mobile apps'],
  ['web-apps', 'code', 'Web-Apps & Kundenportale', 'Web apps & customer portals'],
  ['workflow-automation', 'checklist', 'Prozessautomatisierung & Integrationen', 'Workflow Automation & Integrations'],
  ['ux-ui-design', 'pen', 'UX/UI-Design', 'UX/UI design'],
  ['branding-marketing', 'target', 'Marketing & Branding', 'Marketing & branding'],
];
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

export function renderSiteHeader(locale, base, languagePath, onHome = false, pageId = '') {
  const text = copy[locale];
  const other = opposite(locale);
  const home = onHome ? '' : href(locales[locale].home, base);
  const pageLink = (id, label, icon) => {
    const target = escape(href(getPage(id)[locale].path, base));
    const current = pageId === id ? ' aria-current="page"' : '';
    const tracking = icon ? ` data-service-click="${id}"` : '';
    return `<a href="${target}"${current}${tracking}>${icon ? solarIcon(icon) : ''}${escape(label)}</a>`;
  };
  const services = serviceLinks.map(([id, icon, de, en]) =>
    pageLink(id, locale === 'de' ? de : en, icon)).join('');
  const [projects, offer, process, about, articles] = text.links;
  const navigation = `
    <a href="${escape(home)}#projekte">${projects}</a>
    <details class="nav-services">
      <summary>${offer}${solarIcon('alt-arrow-up')}</summary>
      <div class="nav-service-list">${services}</div>
    </details>
    <a href="${escape(home)}#ablauf">${process}</a>
    ${pageLink('about', about)}
    ${pageLink('articles', articles)}`;
  const contact = `href="${escape(home + '#contact-form')}" data-contact`;
  const image = href('/' + logo, base) + (onHome ? '?no-inline' : '');

  return `<noscript><style>@media(max-width:850px){.site-head{position:static}.mobile-nav{display:grid;padding-block:1rem}.menu-toggle{display:none}}</style></noscript>
    <header class="site-head">
      <div class="wrap bar">
        <a class="wordmark" href="${escape(home || '#top')}"><img src="${escape(image)}" alt="Abuja" width="88" height="39" /></a>
        <nav class="main-nav" aria-label="${text.navigation}">${navigation}</nav>
        <div class="nav-end">
          <a class="pill small" ${contact}>${text.contact}</a>
          ${whatsappLink(locale, base, 'header')}
          ${languagePath ? `<a class="lang" lang="${other}" hreflang="${locales[other].lang}" aria-label="${text.languageCode} · ${text.language}" href="${escape(href(languagePath, base))}" data-language-switch="${locales[other].lang}">${text.languageCode}</a>` : ""}
          <button class="menu-toggle" type="button" aria-controls="mobile-nav" aria-expanded="false" aria-label="${text.menu}">
            ${solarIcon('hamburger-menu')}
            ${solarIcon('close')}
          </button>
        </div>
      </div>
      <nav id="mobile-nav" class="wrap mobile-nav" aria-label="${text.mobile}">
        ${navigation}<a ${contact}>${text.contact}</a>
      </nav>
    </header>`;
}
