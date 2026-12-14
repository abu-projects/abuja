import { formatCost } from './guide-tools-model.mjs';

const offers = {
  ecommerce: {
    de: ['Onlineshops', 'Was kostet ein Onlineshop bei ABUJA?', 'Produktmenge, Sprachen und Anbindungen beeinflussen die Offerte. Laufende Kosten für Hosting, Lizenzen und Zahlungsdienste kommen separat dazu.'],
    en: ['Online shops', 'What does an online shop cost at ABUJA?', 'Product count, languages and integrations affect the quote. Budget separately for hosting, licences and payment fees.'],
    rows: [
      [2990,
        'WooCommerce auf WordPress', 'Wir richten ein bestehendes Theme, den Produktkatalog, Warenkorb und Checkout für dein Sortiment ein.',
        'WooCommerce on WordPress', 'We set up an existing theme, product catalogue, basket and checkout for your range.'],
      [5990,
        'Individueller Onlineshop', 'Wir gestalten das Schaufenster und entwickeln den Bestellablauf für dein Sortiment. Als technische Basis kann WeShop dienen.',
        'Custom online store', 'We design the storefront and build an ordering flow around your products. We can use WeShop as the foundation.'],
    ],
  },
  'app-development': {
    de: ['Mobile Apps', 'Was kostet die App-Entwicklung bei ABUJA?', 'Für eine zweite Plattform, Benutzerkonten oder ein eigenes Backend schätzen wir den Aufwand separat. Gebühren der App-Stores kommen hinzu.'],
    en: ['Mobile apps', 'What does mobile app development cost at ABUJA?', 'We quote separately for a second platform, user accounts or a custom backend. App store fees are additional.'],
    rows: [
      [4990,
        'Mobile App für iOS oder Android', 'Eine einfache App für eine Plattform. Nutzerinnen und Nutzer können deine vorhandenen Inhalte in einer Liste durchsuchen und Details öffnen.',
        'Mobile app for iOS or Android', 'A simple app for one platform. People can browse a list of your existing content and open a detail screen.'],
    ],
  },
  'web-apps': {
    de: ['Web-Apps', 'Was kosten Web-Apps und Kundenportale bei ABUJA?', 'Der Preis hängt von den Abläufen, Zugriffsrechten und Datenquellen ab. Zusätzliche Rollen, Zahlungen und ERP-Anbindungen kalkulieren wir separat.'],
    en: ['Web apps', 'What do web apps and customer portals cost at ABUJA?', 'The quote depends on workflows, access rights and data sources. We price additional roles, payments and ERP integrations separately.'],
    rows: [
      [5990,
        'Web-App', 'Ein einfacher Ablauf im Browser. Dein Team kann zum Beispiel Anfragen erfassen und in einer Übersicht bearbeiten.',
        'Web application', 'One straightforward workflow in the browser. For example, your team can record requests and manage them in a shared list.'],
      [6990,
        'Kundenportal', 'Deine Kundschaft meldet sich an und sieht den Status der eigenen Aufträge aus einer vereinbarten Datenquelle.',
        'Customer portal', 'Customers sign in and check the status of their own orders using one agreed data source.'],
    ],
  },
};

export function developmentPricing(id, locale) {
  const offer = offers[id];
  const de = locale === 'de';
  const [name, heading, note] = offer[locale];
  const from = de ? 'ab' : 'from';
  const price = amount => formatCost([amount, amount], 'de');
  const table = [
    de ? '| Preis ab | Entwicklung bei ABUJA |' : '| From | Development at ABUJA |',
    '| --- | --- |',
    ...offer.rows.map(([amount, deName, deScope, enName, enScope]) =>
      `| ${price(amount)} | **${de ? deName : enName}** · ${de ? deScope : enScope} |`),
  ].join('\n');
  return {
    anchor: 'development-prices',
    heading,
    linkLabel: `${name} ${from} ${price(offer.rows[0][0])}`,
    text: de ? 'Einmalige Einstiegspreise für die Umsetzung. Den genauen Umfang halten wir in der Offerte fest.'
      : 'These are one-off starting prices for development. Your quote specifies the exact scope.',
    followUp: [table, note].join('\n\n'),
  };
}
