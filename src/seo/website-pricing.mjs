// ABUJA's starting price is independent of the market rates in the guide calculators.
export const websitePrice = 'CHF 1’990';
export const websiteMaintenancePrice = 'CHF 200';

export const websiteMaintenance = {
  de: {
    rate: `Optionale Website-Wartung ab ${websiteMaintenancePrice} pro Jahr`,
    scope: 'Wir prüfen die Erreichbarkeit, das SSL-Zertifikat und das Kontaktformular und sichern die Website.',
    extra: 'Bei WordPress vereinbaren wir zusätzlich, wie oft wir WordPress, Themes und Plugins aktualisieren und danach die wichtigsten Funktionen testen. Den Aufwand für neue Inhalte und Funktionen berechnen wir separat.',
  },
  en: {
    rate: `Optional website maintenance from ${websiteMaintenancePrice} per year`,
    scope: 'We check that the site is online, verify the SSL certificate, test the contact form and back up the site.',
    extra: 'For WordPress, we also agree how often to update WordPress, themes and plugins and test key features afterwards. We quote separately for new content and features.',
  },
};

const offer = {
  de: {
    name: 'Firmenwebsite bei ABUJA',
    from: 'ab',
    basis: 'einmalig',
    scope: 'Bis zu 5 Seiten in einer Sprache',
    build: 'Wir gestalten deine Website für Handy und Desktop und richten ein Kontaktformular ein. Du lieferst Texte und Bilder.',
    included: 'Hosting und geschäftliche E-Mail sind im ersten Jahr inklusive.',
    renewal: 'Vor dem Auftrag siehst du in der Offerte, was Hosting und E-Mail ab dem zweiten Jahr kosten.',
  },
  en: {
    name: 'Business website by ABUJA',
    from: 'from',
    basis: 'one-off fee',
    scope: 'Up to 5 pages in one language',
    build: 'We design your site for mobile and desktop and set up a contact form. You supply the text and images.',
    included: 'Hosting and business email are included for the first year.',
    renewal: 'Before you commit, your written quote shows what hosting and email cost from year two.',
  },
};

export function websitePriceLink(locale) {
  const t = offer[locale];
  return `<a class="website-price-link" href="#website-price">${t.name} ${t.from} ${websitePrice} <span aria-hidden="true">↓</span></a>`;
}

export function renderWebsitePrice(locale, action) {
  const t = offer[locale];
  const maintenance = websiteMaintenance[locale];
  return `<div class="website-price">
    <div>
      <strong>${t.name}</strong>
      <p class="website-price-amount">${t.from} <strong>${websitePrice}</strong> <small>${t.basis}</small></p>
      ${action}
    </div>
    <div>
      <strong>${t.scope}</strong>
      <p>${t.build}</p>
      <p><strong>${t.included}</strong></p>
      <p class="website-price-renewal">${t.renewal}</p>
      <p class="website-price-maintenance"><strong>${maintenance.rate}</strong> ${maintenance.scope}</p>
    </div>
  </div>`;
}
