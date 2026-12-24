import { services } from './services.mjs';
import { designGuideOffer, designNote } from './design-pricing.mjs';
import { readFileSync } from 'node:fs';

const articleCover = (slug) => ({
  image: `/assets/imgs/articles/${slug}.webp`, imageWidth: 1200, imageHeight: 900,
});

const portfolioCover = (slug, imageWidth, imageHeight) => ({
  image: `/assets/imgs/work/${slug}.webp`, imageWidth, imageHeight,
});

function developmentOffer(serviceId, includeDesign = false) {
  const service = services.find(item => item.id === serviceId);
  return (locale, articleId) => {
    const { path, landing: { pricing } } = service[locale];
    const label = locale === 'de' ? 'Leistung und Umfang ansehen' : 'Explore the service and scope';
    const sections = [`## ${pricing.heading}`, pricing.text, pricing.followUp, `[${label}](${path}#${pricing.anchor})`];
    if (includeDesign) sections.push(designNote(locale, articleId));
    return sections.join('\n\n');
  };
}

const editorial = (id, topics, translations, { cover = articleCover(id), dateModified, supplement } = {}) => ({
  id, topics, dateModified, type: 'article', parent: 'articles', author: 'ABUJA Digitalstudio',
  ...Object.fromEntries(Object.entries(translations).map(([locale, [slug, category, description, imageAlt, { title = null, shareImage } = {}]]) => {
    const file = new URL(`../../content/articles/${locale}/${id}.md`, import.meta.url);
    const [header, ...lines] = readFileSync(file, 'utf8').trim().split(/\r?\n/);
    const bodyMarkdown = lines.join('\n').trim();
    if (!header.startsWith('# ') || !bodyMarkdown) throw new Error(`Missing title or body in ${file.pathname}`);
    const heading = header.slice(2).trim();
    const archive = locale === 'de' ? 'wissen' : 'en/insights';
    return [locale, {
      ...cover, imageAlt, category, heading, description, intro: description, sections: [],
      bodyMarkdown: supplement ? [bodyMarkdown, supplement(locale, id)].join('\n\n') : bodyMarkdown,
      title: title ?? `${heading} | ABUJA`, shareImage, path: `/${archive}/${slug}/`,
    }];
  })),
});

// Keep articles newest first for the homepage and the archive.
const quoteComparison = 'webdesign-offerten-vergleichen';

export const articles = [
  editorial('automation-costs', ['software-planning', 'software-budget'], {
    de: ['prozessautomatisierung-kmu-kosten', 'Prozessautomatisierung', 'Was kostet Prozessautomatisierung? Rechne am Beispiel einer Schweizer Velowerkstatt aus, ab wie vielen Anfragen sich die Investition lohnt.', 'Reparaturzettel und Smartphone auf der Werkbank neben einem Kettenblatt', { title: 'Prozessautomatisierung für KMU in der Schweiz – Kosten | ABUJA' }],
    en: ['workflow-automation-costs-switzerland', 'Workflow automation', 'What does workflow automation cost in Switzerland? Use a bike workshop example to calculate how many enquiries would cover your first year.', 'Repair tickets and a phone beside a chainring on a workbench', { title: 'Workflow automation costs for Swiss SMEs | ABUJA' }],
  }, { dateModified: '2026-12-24' }),
  editorial('ux-ui-design-cost', ['website-planning', 'software-budget', 'apps'], {
    de: ['ux-ui-design-kosten-schweiz', 'UX/UI-Design', 'Vergleiche Schweizer Preise für UX-Audits, Website-Design und Designsysteme. Sieh, wie ABUJA bereits bezahltes Design bei der Umsetzung anrechnet.', 'Drei Ansichten der mobilen RECZ-Designstudie'],
    en: ['ux-ui-design-costs-switzerland', 'UX/UI design', 'Compare Swiss prices for UX audits, website interfaces and design systems. See how ABUJA credits design fees when you go ahead with development.', 'Three screens from the RECZ mobile design study'],
  }, { cover: portfolioCover('recz', 680, 453), dateModified: '2026-12-13', supplement: designGuideOffer }),
  editorial('online-store-cost', ['ecommerce', 'store-budget'], {
    de: ['onlineshop-kosten-schweiz', 'Shop-Budget', 'Vergleiche Schweizer Preise für Aufbau und Betrieb und berechne am Beispiel einer Rösterei, was ein Shop im ersten Jahr kostet.', 'Modeshop von House of R-Martin auf einem Laptop'],
    en: ['online-store-cost-switzerland', 'Shop budget', 'Compare Swiss prices for building and running an online store and work out the first year’s cost for a coffee roaster.', 'House of R-Martin fashion store on a laptop'],
  }, { cover: portfolioCover('r-martin', 680, 453), dateModified: '2026-12-14', supplement: developmentOffer('ecommerce') }),
  editorial('app-development-cost', ['apps', 'software-budget'], {
    de: ['app-entwicklung-kosten-schweiz', 'App-Entwicklung', 'Was kosten iOS und Android? Vergleiche Schweizer Richtwerte, den Aufwand für gemeinsame Funktionen und die Gebühren der App-Stores.', 'StyleIQ mit Outfitvorschlägen auf einem Smartphone'],
    en: ['app-development-cost-switzerland', 'App development', 'Compare Swiss iOS and Android estimates, see how shared features affect the scope and budget for app store fees.', 'StyleIQ outfit suggestions on a smartphone'],
  }, { cover: portfolioCover('styleiq', 680, 453), dateModified: '2026-12-14', supplement: developmentOffer('app-development', true) }),
  editorial('developer-zug', ['website-planning', 'software-planning'], {
    de: ['entwickler-zug-finden', 'Zusammenarbeit', 'Mit einem kurzen Auftrag für eine Sprachschule in Baar prüfst du Referenzen, Betreuung vor Ort und die Kosten für das erste Jahr.', 'Besprechungstisch mit Laptop und Layoutentwürfen'],
    en: ['choosing-a-developer-in-zug', 'Choosing a team', 'Use a short brief for a language school in Baar to check references, local support and first-year costs before hiring a developer.', 'Meeting table with a laptop and layout drafts'],
  }, { cover: articleCover('wix-oder-webagentur-schweiz'), dateModified: '2026-12-12' }),
  editorial('store-choice', ['ecommerce', 'platform-choice'], {
    de: ['fertiger-oder-individueller-onlineshop', 'Shop-Systeme', 'Prüfe mit drei Bestellungen aus einem Velogeschäft, wann ein Standardshop genügt und wo sich eine eigene Lösung lohnt.', 'Handgefertigtes Stahlvelo auf der Startseite von RAIL Cycles'],
    en: ['ready-made-vs-custom-store', 'Shop platforms', 'Try three orders from a bike shop to see when a ready-made store works and which parts of the process are worth customising.', 'Handmade steel bicycle on the RAIL Cycles homepage'],
  }, { cover: portfolioCover('rail-screen', 1300, 573), dateModified: '2026-12-12' }),
  editorial('web-app-cost', ['software-budget', 'software-planning', 'apps'], {
    de: ['web-app-entwicklung-kosten', 'Web-Apps', 'Vergleiche Schweizer Einstiegspreise für Portale und Buchungssysteme. Kalkuliere den Betrieb und kläre, wer Buchungen ändern darf.', 'Startseite der TransPARA-Buchungsdemo mit einem Gleitschirm über Teneriffa'],
    en: ['web-app-development-costs', 'Web apps', 'Compare Swiss starting prices for customer portals and booking systems. Estimate running costs and decide who can change a booking.', 'TransPARA booking demo with a paraglider over Tenerife'],
  }, { cover: portfolioCover('transpara-desktop', 1440, 850), dateModified: '2026-12-14', supplement: developmentOffer('web-apps', true) }),
  editorial('monthly-store-costs', ['ecommerce', 'store-budget'], {
    de: ['onlineshop-monatliche-kosten', 'Laufende Kosten', 'Rechne Abo und Zahlungsgebühren für 100 Bestellungen durch und prüfe, bei welchem Umsatz sich ein Tarifwechsel lohnt.', 'Taschenrechner, Notizbuch und Laptop auf einem Schreibtisch'],
    en: ['monthly-online-store-costs', 'Running costs', 'Calculate subscription and payment fees for 100 orders and see when the savings on card fees could pay for a different plan.', 'Calculator, notebook and laptop on a desk'],
  }, { cover: articleCover('website-cost'), dateModified: '2026-12-12' }),
  editorial('custom-software', ['software-planning', 'software-budget'], {
    de: ['individualsoftware-kmu', 'Software für KMU', 'Vom Arbeitsrapport bis zur Rechnung. Prüfe, ob eine Schnittstelle genügt und wie viele Stunden eine eigene Anwendung einspart.', 'Drei Smartphones mit Startseite, Einführung und Anmeldung von RECZ'],
    en: ['custom-software-for-smes', 'Software for SMEs', 'Follow a job sheet through to invoicing. Check whether an integration will do and how many hours a custom application could save.', 'Three phones showing the RECZ welcome, introduction and sign-in screens'],
  }, { cover: portfolioCover('recz', 680, 453), dateModified: '2026-12-12' }),
  editorial('store-app', ['apps', 'ecommerce'], {
    de: ['onlineshop-mit-app', 'Mobiler Einkauf', 'Wie Küche und Büro gemeinsam nachbestellen und wie du Preise, Verfügbarkeit und Freigaben auf Handy und Computer testest.', 'Smartphone auf einem Stativ neben einer Keramiktasse auf einem Ladentresen'],
    en: ['online-store-with-mobile-app', 'Mobile commerce', 'Follow a repeat order from kitchen to office and test how a mobile app and web store share prices, stock and approvals.', 'Phone on a tabletop tripod next to a ceramic cup on a shop counter'],
  }, { cover: articleCover('ladengeschaeft-online-verkaufen'), dateModified: '2026-12-12' }),
  {
    ...editorial(quoteComparison, ['website-planning', 'website-budget'], {
      de: [
        quoteComparison,
        'Kosten & Budget',
        'Zwei Offerten für deine Website, zwei Preise? Vergleiche Leistungen, Folgekosten, Vertragslaufzeit und Support mit einer Checkliste für Schweizer KMU.',
        'Zwei ausgedruckte Website-Entwürfe nebeneinander auf einem Holztisch',
        {
          title: 'Webdesign-Offerten vergleichen: 500 oder über 4’000 Franken?',
          shareImage: { path: `/assets/imgs/articles/${quoteComparison}-social.jpg`, width: 1200, height: 630 },
        },
      ],
    }, { dateModified: '2026-12-13' }),
    excludeRelated: ['website-cost'],
  },
  editorial('von-wix-zur-individuellen-website', ['website-planning', 'relaunch', 'website-budget'], {
    de: ['von-wix-zur-individuellen-website', 'Website-Relaunch', 'Wann sich ein Wechsel lohnt, was du von deiner bestehenden Website behalten kannst und welche Kosten du vergleichen solltest.', 'Laptop und lose Entwürfe für ein Webseitenlayout am Fenster', { title: 'Von Wix zur individuellen Website | ABUJA' }],
    en: ['move-from-wix-to-a-custom-website', 'Website relaunch', 'When a move makes sense, what you can keep from your existing website, and which costs to compare.', 'Laptop and loose website layout drafts by a window', { title: 'Moving from Wix to a custom website | ABUJA' }],
  }, { dateModified: '2026-12-12' }),
  editorial('wix-oder-webagentur-schweiz', ['website-planning', 'website-budget'], {
    de: ['wix-oder-webagentur-schweiz', 'Website planen', 'Selbst bauen oder eine Agentur beauftragen? Vergleiche Aufwand, Funktionen und Kosten über zwei Jahre.', 'Besprechungstisch mit Laptop und Layoutentwürfen', { title: 'Wix oder Webagentur für Schweizer KMU? | ABUJA' }],
    en: ['wix-or-web-agency-switzerland', 'Planning a website', 'Build it yourself or hire an agency? Compare the work, features and costs over two years.', 'Meeting table with a laptop and layout drafts', { title: 'Wix or a web agency for your Swiss business? | ABUJA' }],
  }, { dateModified: '2026-12-12' }),
  editorial('woocommerce-shopify-individueller-onlineshop', ['ecommerce', 'platform-choice'], {
    de: ['woocommerce-shopify-individueller-onlineshop', 'E-Commerce-Plattformen', 'Vergleiche WooCommerce, Shopify, einen eigenen Onlineshop und einen Webshop mit App nach Kosten, Anpassbarkeit und Bestellablauf.', 'Packtisch für einen Onlineshop mit Laptop, Etikettendrucker und Kartons', { title: 'WooCommerce, Shopify oder eigener Shop? | ABUJA' }],
    en: ['woocommerce-shopify-or-custom-store', 'E-commerce platforms', 'Compare WooCommerce, Shopify, your own online store and a web store with an app by cost, flexibility and order workflow.', 'Online shop packing bench with a laptop, label printer and boxes', { title: 'WooCommerce, Shopify or a custom store? | ABUJA' }],
  }, { dateModified: '2026-12-14', supplement: developmentOffer('ecommerce') }),
  editorial('ladengeschaeft-online-verkaufen', ['ecommerce', 'platform-choice'], {
    de: ['ladengeschaeft-online-verkaufen', 'Online verkaufen', 'Wie du mit wenigen Produkten online startest und Bestellungen mit deinem Ladenalltag verbindest.', 'Smartphone auf einem kleinen Stativ neben einer Keramiktasse auf einem Ladentresen', { title: 'Vom Ladengeschäft zum Onlineshop | ABUJA' }],
    en: ['take-your-retail-shop-online', 'Selling online', 'Start selling a few products online and fit online orders into the way your shop already works.', 'Phone on a tabletop tripod next to a ceramic cup on a shop counter', { title: 'Taking your retail shop online | ABUJA' }],
  }, { dateModified: '2026-12-12' }),
  editorial('website-cost', ['website-budget', 'website-planning'], {
    de: ['website-kosten-kmu-schweiz', 'Kosten & Budget', 'Vergleiche Schweizer Richtpreise für Websites und rechne am Beispiel einer Praxis aus, was Aufbau und Betrieb über fünf Jahre kosten.', 'Taschenrechner, Notizbuch und Laptop auf einem Schreibtisch'],
    en: ['website-cost-swiss-sme', 'Costs & Budget', 'Compare Swiss website price ranges and use a sample practice website to work out what you would spend over five years.', 'Calculator, notebook and laptop on a desk'],
  }, { dateModified: '2026-12-13', supplement: designNote }),
  editorial('multilingual-website', ['website-planning', 'relaunch'], {
    de: ['mehrsprachige-website-schweiz', 'Internationalisierung', 'So planst du Sprachversionen, Seitenadressen, Übersetzungen und Kontaktformulare für eine mehrsprachige Website in der Schweiz.', 'Varianten eines Website-Layouts als Ausdrucke auf einem Tisch'],
    en: ['multilingual-website-switzerland', 'Internationalisation', 'Plan language versions, URLs, translations and contact forms for a multilingual business website in Switzerland.', 'Printed variations of a website layout on a table'],
  }, { dateModified: '2026-12-12' }),
  editorial('website-relaunch', ['relaunch', 'website-planning'], {
    de: ['website-relaunch-checkliste', 'Relaunch & Optimierung', '25 Schritte zum Abhaken für deinen Website-Relaunch. Prüfe Inhalte, Weiterleitungen, E-Mail und Anfragen vor und nach dem Wechsel.', 'Pinnwand mit Entwürfen für einen Website-Relaunch', { title: 'Website-Relaunch: Checkliste für Schweizer KMU | ABUJA' }],
    en: ['website-relaunch-checklist', 'Relaunch & Optimisation', 'Tick off 25 steps for your website relaunch. Check content, redirects, email and customer enquiries before and after the switch.', 'Pinboard with drafts for a website relaunch', { title: 'Website relaunch checklist for Swiss SMEs | ABUJA' }],
  }, { dateModified: '2026-12-12' }),
];
