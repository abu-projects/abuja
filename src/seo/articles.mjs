import { webDevelopment } from './services.mjs';
import { readFileSync } from 'node:fs';

const section = (heading, text, links) => ({ heading, text, links });

const cover = (slug, imageAlt) => ({
  image: `/assets/imgs/articles/${slug}.webp`,
  imageWidth: 1200,
  imageHeight: 900,
  imageAlt,
});

const editorial = (id, topics, translations) => ({
  id, topics, type: 'article', parent: 'articles', author: 'ABUJA Digitalstudio',
  ...Object.fromEntries(Object.entries(translations).map(([locale, [slug, category, description, imageAlt, { title = null, shareImage } = {}]]) => {
    const file = new URL(`../../content/articles/${locale}/${id}.md`, import.meta.url);
    const [header, ...lines] = readFileSync(file, 'utf8').trim().split(/\r?\n/);
    const bodyMarkdown = lines.join('\n').trim();
    if (!header.startsWith('# ') || !bodyMarkdown) throw new Error(`Missing title or body in ${file.pathname}`);
    const heading = header.slice(2).trim();
    const archive = locale === 'de' ? 'wissen' : 'en/insights';
    return [locale, {
      ...cover(id, imageAlt), category, heading, description, intro: description, sections: [], bodyMarkdown,
      title: title ?? `${heading} | ABUJA`, shareImage, path: `/${archive}/${slug}/`,
    }];
  })),
});

// Keep articles newest first for the homepage and the archive.
const quoteComparison = 'webdesign-offerten-vergleichen';

export const articles = [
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
    }),
    excludeRelated: ['website-cost'],
  },
  editorial('von-wix-zur-individuellen-website', ['website-planning', 'relaunch', 'website-budget'], {
    de: ['von-wix-zur-individuellen-website', 'Website-Relaunch', 'Wann sich ein Wechsel lohnt, was du von deiner bestehenden Website behalten kannst und welche Kosten du vergleichen solltest.', 'Laptop und lose Entwürfe für ein Webseitenlayout am Fenster'],
    en: ['move-from-wix-to-a-custom-website', 'Website relaunch', 'When a move makes sense, what you can keep from your existing website, and which costs to compare.', 'Laptop and loose website layout drafts by a window'],
  }),
  editorial('wix-oder-webagentur-schweiz', ['website-planning', 'website-budget'], {
    de: ['wix-oder-webagentur-schweiz', 'Website planen', 'Selbst bauen oder eine Agentur beauftragen? Vergleiche Aufwand, Funktionen und Kosten über zwei Jahre.', 'Besprechungstisch mit Laptop und Layoutentwürfen'],
    en: ['wix-or-web-agency-switzerland', 'Planning a website', 'Build it yourself or hire an agency? Compare the work, features and costs over two years.', 'Meeting table with a laptop and layout drafts'],
  }),
  editorial('woocommerce-shopify-individueller-onlineshop', ['ecommerce', 'platform-choice'], {
    de: ['woocommerce-shopify-individueller-onlineshop', 'E-Commerce-Plattformen', 'Vergleiche WooCommerce, Shopify, einen eigenen Onlineshop und einen Webshop mit App nach Kosten, Anpassbarkeit und Bestellablauf.', 'Packtisch für einen Onlineshop mit Laptop, Etikettendrucker und Kartons'],
    en: ['woocommerce-shopify-or-custom-store', 'E-commerce platforms', 'Compare WooCommerce, Shopify, your own online store and a web store with an app by cost, flexibility and order workflow.', 'Online shop packing bench with a laptop, label printer and boxes'],
  }),
  editorial('ladengeschaeft-online-verkaufen', ['ecommerce', 'platform-choice'], {
    de: ['ladengeschaeft-online-verkaufen', 'Online verkaufen', 'Wie du mit wenigen Produkten online startest und Bestellungen mit deinem Ladenalltag verbindest.', 'Smartphone auf einem kleinen Stativ neben einer Keramiktasse auf einem Ladentresen'],
    en: ['take-your-retail-shop-online', 'Selling online', 'Start selling a few products online and fit online orders into the way your shop already works.', 'Phone on a tabletop tripod next to a ceramic cup on a shop counter'],
  }),
  {
    id: 'website-cost',
    topics: ['website-budget', 'website-planning'],
    type: 'article',
    parent: 'articles',
    author: 'ABUJA Digitalstudio',
    de: {
      category: 'Kosten & Budget',
      ...cover('website-cost', 'Taschenrechner, Notizbuch und Laptop auf einem Schreibtisch'),
      path: '/wissen/website-kosten-kmu-schweiz/',
      title: 'Was kostet eine Website für ein KMU in der Schweiz? | ABUJA',
      heading: 'Was kostet eine Website für ein KMU in der Schweiz?',
      description: 'Welche Leistungen bestimmen den Preis einer KMU-Website? So vergleichst du Schweizer Webdesign-Offerten und planst laufende Kosten in CHF.',
      intro: 'Die Kosten einer KMU-Website in der Schweiz hängen davon ab, welche Seiten und Funktionen du brauchst. Eine Website mit wenigen Leistungsseiten und einem Kontaktformular ist ein anderes Projekt als ein mehrsprachiger Auftritt mit Buchungssystem oder Onlineshop.',
      sections: [
        {
          heading: 'Landingpage oder mehrsprachige Website?',
          text: 'Bei einer Landingpage konzentriert sich der Aufwand auf eine Seite und einen Kontaktweg. Bei einer mehrsprachigen Firmenwebsite kommen Seitentypen, Übersetzungen und Tests in jeder Sprache dazu.',
          followUp: `Wenn du den Umfang kennst, kannst du für dein [Website-Projekt eine Offerte anfragen](${webDevelopment.de.path}).`,
        },
        section('Was gehört in die Offertanfrage?', 'Beschreibe deine Zielkundschaft, die wichtigsten Leistungen und den nächsten Schritt für Besucherinnen und Besucher. Liste die benötigten Seitentypen auf und halte fest, wer Texte, Fotos und Übersetzungen liefert. Gib an, welche Systeme bereits vorhanden sind, etwa ein Kalender oder ein Shop.'),
        section('Vergleiche einmalige und wiederkehrende Kosten', 'Bitte um eine Aufteilung in CHF. Einmalig fallen je nach Umfang Konzeption, Gestaltung, Entwicklung, Inhaltsübernahme und Tests an. Wiederkehrend können Hosting, Lizenzen und Wartung dazukommen. Kläre, ob die Beträge inklusive oder exklusive MWST angegeben sind und wie Zusatzaufwand abgerechnet wird.'),
        section('Plane den ersten Launch', 'Wenn das Budget begrenzt ist, priorisiere die Seiten, über die Kundschaft deine Leistungen versteht und dich erreicht. Kläre vor der Zusage, wer nach dem Launch Inhalte bearbeiten kann und wer Zugang zu Domain und Hosting hat.'),
      ],
    },
    en: {
      category: 'Costs & Budget',
      ...cover('website-cost', 'Calculator, notebook and laptop on a desk'),
      path: '/en/insights/website-cost-swiss-sme/',
      title: 'How much does a website cost for a Swiss SME? | ABUJA',
      heading: 'How much does a website cost for a Swiss SME?',
      description: 'What drives the price of a Swiss small-business website? Compare design quotes and budget for one-off and ongoing costs in CHF.',
      intro: 'The cost of a website for a Swiss SME depends on the pages and features you need. A few service pages and a contact form take different work from a multilingual website with appointments or an online store.',
      sections: [
        {
          heading: 'Landing page or multilingual website?',
          text: 'A landing page focuses the work on one page and one contact route. A multilingual company website adds page types, translation and testing in each language.',
          followUp: `Once you know the scope, [request an estimate for your website](${webDevelopment.en.path}).`,
        },
        section('What to include in your brief', 'Describe your customers, your main services and the action you want visitors to take. List the types of pages you need and who will provide copy, photos and translations. Flag any existing systems the website must use, such as a booking calendar or shop.'),
        section('Compare one-off and ongoing costs', 'Ask for an itemised quote in CHF. Planning, design, development, content migration and testing may be charged once. Hosting, licences and maintenance can recur. Check how VAT is shown, what is included and how additional work is billed.'),
        section('Scope the first launch', 'If your budget is tight, prioritise the pages that explain your services and help customers reach you. Before approving a quote, agree who will edit content after launch and who will have access to your domain and hosting.'),
      ],
    },
  },
  {
    id: 'multilingual-website',
    topics: ['website-planning', 'relaunch'],
    type: 'article',
    parent: 'articles',
    author: 'ABUJA Digitalstudio',
    de: {
      category: 'Internationalisierung',
      ...cover('multilingual-website', 'Varianten eines Website-Layouts als Ausdrucke auf einem Tisch'),
      path: '/wissen/mehrsprachige-website-schweiz/',
      title: 'Mehrsprachige Website für Schweizer KMU planen | ABUJA',
      heading: 'Mehrsprachige Website für Schweizer KMU planen',
      description: 'So planst du Sprachversionen, Seitenadressen, Übersetzungen und Kontaktformulare für eine mehrsprachige Website in der Schweiz.',
      intro: 'Wenn du eine mehrsprachige Website in der Schweiz planst, wähle die Sprachen nach deinem Einzugsgebiet und deiner Kundschaft. Prüfe, in welchen Sprachen du Anfragen heute beantworten kannst und welche Leistungen du in der jeweiligen Region anbietest.',
      sections: [
        section('Beginne mit den wichtigsten Seiten', 'Plane pro Sprache zuerst die Startseite, die wichtigsten Leistungen und den Kontaktweg. Übersetze auch Formulare, Bestätigungen und Fehlermeldungen. Halte fest, wer Preise, Öffnungszeiten und Leistungsbeschreibungen nach dem Launch in jeder Sprache pflegt.'),
        section('Gib jeder Sprachversion eine eigene Adresse', 'Lege für übersetzte Seiten eigene URLs an und verknüpfe ihre entsprechenden Sprachvarianten mit hreflang. Führe den Sprachwechsel möglichst zur gleichen Seite in der anderen Sprache. So behält jemand, der bereits eine Leistung gefunden hat, den Kontext.', [{ href: 'https://developers.google.com/search/docs/specialty/international/localized-versions', label: 'Google-Dokumentation zu Sprachvarianten' }]),
        section('Teste die Anfrage in jeder Sprache', 'Teste den gesamten Weg auf dem Handy: eine Leistung finden, die Sprache wechseln, das Formular ausfüllen und die Bestätigung verstehen. Prüfe im Postfach, ob die Nachricht vollständig ankommt und ob du der anfragenden Person direkt antworten kannst.'),
      ],
    },
    en: {
      category: 'Internationalisation',
      ...cover('multilingual-website', 'Printed variations of a website layout on a table'),
      path: '/en/insights/multilingual-website-switzerland/',
      title: 'Planning a multilingual website for a Swiss SME | ABUJA',
      heading: 'Planning a multilingual website for a Swiss SME',
      description: 'Plan language versions, URLs, translations and contact forms for a multilingual business website in Switzerland.',
      intro: 'When planning a multilingual website in Switzerland, choose languages based on where your customers are and how you serve them. Start with the languages your team can handle when a customer sends an enquiry and check which services you offer in each region.',
      sections: [
        section('Start with the pages customers need', 'Prioritise the homepage, key service pages and contact information in each language. Include forms, confirmation messages and errors in the translation brief. Assign an owner to keep prices, opening hours and service details current in every language.'),
        section('Give each language version its own URL', 'Use a separate URL for each translated page and identify equivalent versions with hreflang. Wherever a translation exists, the language switch should keep visitors on the equivalent page so they can continue where they left off.', [{ href: 'https://developers.google.com/search/docs/specialty/international/localized-versions', label: 'Google documentation for translated pages' }]),
        section('Test the enquiry in each language', 'On mobile, find a service, switch languages, complete the form and read the confirmation. Check the inbox for the full message and make sure you can reply directly to the person who sent it.'),
      ],
    },
  },
  {
    id: 'website-relaunch',
    topics: ['relaunch', 'website-planning'],
    type: 'article',
    parent: 'articles',
    author: 'ABUJA Digitalstudio',
    de: {
      category: 'Relaunch & Optimierung',
      ...cover('website-relaunch', 'Pinnwand mit Entwürfen für einen Website-Relaunch'),
      path: '/wissen/website-relaunch-checkliste/',
      title: 'Website-Relaunch: Checkliste für Schweizer KMU | ABUJA',
      heading: 'Checkliste für den Website-Relaunch',
      description: 'Welche Inhalte und Adressen bleiben? Was musst du vor dem Wechsel testen? Eine praktische Relaunch-Checkliste für Schweizer KMU.',
      intro: 'Diese Checkliste für den Website-Relaunch deckt Inhalte, Technik und Weiterleitungen ab. Lege vor der Umsetzung fest, welche Seiten und Kontaktwege deine Kundschaft braucht und wie du sie nach dem Wechsel prüfst.',
      sections: [
        section('Inhalte, URLs und Zuständigkeiten erfassen', 'Erstelle eine Tabelle mit aktueller Adresse, Thema, Zielgruppe und verantwortlicher Person. Nimm auch verlinkte PDFs, Projektseiten und Sprachvarianten auf. Entscheide pro Eintrag, ob du ihn behältst, überarbeitest, zusammenführst oder entfernst.'),
        section('301-Weiterleitungen vor dem Launch planen', 'Ordne jede dauerhaft geänderte Adresse per 301-Weiterleitung der inhaltlich passenden neuen Seite zu. Prüfe, ob interne Links direkt zum neuen Ziel führen und die Sitemap nur die verbindlichen Adressen enthält.'),
        {
          heading: 'Domain, E-Mail und Anfragen vor dem Wechsel testen',
          text: 'Kläre, wer Domain und DNS verwaltet. Wenn du den Hoster wechselst, dokumentiere die bestehenden Mail-Einträge und prüfe den Empfang und Versand. Teste Navigation, Weiterleitungen und Formulare auf einem Handy und einem grösseren Bildschirm. Nutze für Formularprüfungen eine Testumgebung.',
          followUp: `Für Unterstützung bei der Umsetzung kannst du deinen [Website-Relaunch mit ABUJA planen](${webDevelopment.de.path}).`,
        },
        section('Nach dem Wechsel kontrollieren', 'Rufe eine Auswahl alter und neuer Adressen auf. Entferne vorübergehende Test- oder Wartungseinstellungen und prüfe wichtige URLs in der Search Console.'),
      ],
    },
    en: {
      category: 'Relaunch & Optimisation',
      ...cover('website-relaunch', 'Pinboard with drafts for a website relaunch'),
      path: '/en/insights/website-relaunch-checklist/',
      title: 'Website relaunch checklist for Swiss SMEs | ABUJA',
      heading: 'Website relaunch checklist',
      description: 'Plan which pages to keep, how to redirect old URLs and what to test before relaunching a Swiss business website.',
      intro: 'Use this website relaunch checklist to plan your content, technology and redirects. Before development, identify which pages and contact routes customers depend on and how you will test them after the switch.',
      sections: [
        section('Inventory content, URLs and owners', 'Make a sheet with the current URL, topic, audience and person responsible. Include linked PDFs, project pages and language versions. Mark each entry for retention, revision, consolidation or removal.'),
        section('Map 301 redirects before launch', 'Use a 301 redirect for each permanently changed URL with a relevant replacement page. Check that internal links go directly to their new destinations and the sitemap contains canonical URLs.'),
        {
          heading: 'Test the domain, email and enquiries before switching',
          text: 'Confirm who manages the domain and DNS. If you are changing hosts, record the current mail records and check incoming and outgoing email. Test navigation, redirects and forms on a phone and a larger screen. Use a test environment for form submissions.',
          followUp: `If you need implementation support, [plan your website relaunch with ABUJA](${webDevelopment.en.path}).`,
        },
        section('Check the website after switching', 'Open a selection of old and new addresses. Remove temporary testing or maintenance settings and inspect priority URLs in Search Console.'),
      ],
    },
  },
];
