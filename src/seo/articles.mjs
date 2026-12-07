const section = (heading, text, links) => ({ heading, text, links });

const cover = (slug, imageAlt) => ({
  image: `/assets/imgs/articles/${slug}.webp`,
  imageWidth: 1200,
  imageHeight: 900,
  imageAlt,
});

// Keep articles newest first for the homepage and the archive.
export const articles = [
  {
    id: 'website-cost',
    type: 'article',
    parent: 'articles',
    author: 'ABUJA Digitalstudio',
    de: {
      category: 'Kosten & Budget',
      ...cover('website-cost', 'Laptop mit einer Budgetübersicht in CHF auf einem Schreibtisch'),
      path: '/wissen/website-kosten-kmu-schweiz/',
      title: 'Was kostet eine Website für ein KMU in der Schweiz? | ABUJA',
      heading: 'Was kostet eine Website für ein KMU in der Schweiz?',
      description: 'Welche Leistungen bestimmen den Preis einer KMU-Website? So vergleichst du Schweizer Webdesign-Offerten und planst laufende Kosten in CHF.',
      intro: 'Die Kosten einer KMU-Website in der Schweiz hängen davon ab, welche Seiten und Funktionen du brauchst. Eine Website mit wenigen Leistungsseiten und einem Kontaktformular ist ein anderes Projekt als ein mehrsprachiger Auftritt mit Buchungssystem oder Onlineshop.',
      sections: [
        section('Was gehört in die Offertanfrage?', 'Beschreibe deine Zielkundschaft, die wichtigsten Leistungen und den nächsten Schritt für Besucherinnen und Besucher. Liste die benötigten Seitentypen auf und halte fest, wer Texte, Fotos und Übersetzungen liefert. Gib an, welche Systeme bereits vorhanden sind, etwa ein Kalender oder ein Shop.'),
        section('Vergleiche einmalige und wiederkehrende Kosten', 'Bitte um eine Aufteilung in CHF. Einmalig fallen je nach Umfang Konzeption, Gestaltung, Entwicklung, Inhaltsübernahme und Tests an. Wiederkehrend können Hosting, Lizenzen und Wartung dazukommen. Kläre, ob die Beträge inklusive oder exklusive MWST angegeben sind und wie Zusatzaufwand abgerechnet wird.'),
        section('Plane den ersten Launch', 'Wenn das Budget begrenzt ist, priorisiere die Seiten, über die Kundschaft deine Leistungen versteht und dich erreicht. Kläre vor der Zusage, wer nach dem Launch Inhalte bearbeiten kann und wer Zugang zu Domain und Hosting hat.', [{ href: '/#service-web', label: 'Websites und Onlineshops bei ABUJA' }]),
      ],
    },
    en: {
      category: 'Costs & Budget',
      ...cover('website-cost', 'Laptop displaying a budget in CHF on a desk'),
      path: '/en/insights/website-cost-swiss-sme/',
      title: 'How much does a website cost for a Swiss SME? | ABUJA',
      heading: 'How much does a website cost for a Swiss SME?',
      description: 'What drives the price of a Swiss small-business website? Compare design quotes and budget for one-off and ongoing costs in CHF.',
      intro: 'The cost of a website for a Swiss SME depends on the pages and features you need. A few service pages and a contact form take different work from a multilingual website with appointments or an online store.',
      sections: [
        section('What to include in your brief', 'Describe your customers, your main services and the action you want visitors to take. List the types of pages you need and who will provide copy, photos and translations. Flag any existing systems the website must use, such as a booking calendar or shop.'),
        section('Compare one-off and ongoing costs', 'Ask for an itemised quote in CHF. Planning, design, development, content migration and testing may be charged once. Hosting, licences and maintenance can recur. Check how VAT is shown, what is included and how additional work is billed.'),
        section('Scope the first launch', 'If your budget is tight, prioritise the pages that explain your services and help customers reach you. Before approving a quote, agree who will edit content after launch and who will have access to your domain and hosting.', [{ href: '/en.html#service-web', label: 'Websites and online stores at ABUJA' }]),
      ],
    },
  },
  {
    id: 'multilingual-website',
    type: 'article',
    parent: 'articles',
    author: 'ABUJA Digitalstudio',
    de: {
      category: 'Internationalisierung',
      ...cover('multilingual-website', 'Sprachauswahl auf einem Laptop vor einem Schweizer Alpensee'),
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
      ...cover('multilingual-website', 'Language selector on a laptop overlooking a Swiss alpine lake'),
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
    type: 'article',
    parent: 'articles',
    author: 'ABUJA Digitalstudio',
    de: {
      category: 'Relaunch & Optimierung',
      ...cover('website-relaunch', 'Notizbuch mit einer Checkliste für den Website-Relaunch'),
      path: '/wissen/website-relaunch-checkliste/',
      title: 'Website-Relaunch: Checkliste für Schweizer KMU | ABUJA',
      heading: 'Checkliste für den Website-Relaunch',
      description: 'Welche Inhalte und Adressen bleiben? Was musst du vor dem Wechsel testen? Eine praktische Relaunch-Checkliste für Schweizer KMU.',
      intro: 'Diese Checkliste für den Website-Relaunch deckt Inhalte, Technik und Weiterleitungen ab. Lege vor der Umsetzung fest, welche Seiten und Kontaktwege deine Kundschaft braucht und wie du sie nach dem Wechsel prüfst.',
      sections: [
        section('Inhalte, URLs und Zuständigkeiten erfassen', 'Erstelle eine Tabelle mit aktueller Adresse, Thema, Zielgruppe und verantwortlicher Person. Nimm auch verlinkte PDFs, Projektseiten und Sprachvarianten auf. Entscheide pro Eintrag, ob du ihn behältst, überarbeitest, zusammenführst oder entfernst.'),
        section('301-Weiterleitungen vor dem Launch planen', 'Ordne jede dauerhaft geänderte Adresse per 301-Weiterleitung der inhaltlich passenden neuen Seite zu. Prüfe, ob interne Links direkt zum neuen Ziel führen und die Sitemap nur die verbindlichen Adressen enthält.'),
        section('Die wichtigsten Aufgaben testen', 'Teste auf einem Handy und einem grösseren Bildschirm, wie man eine Leistung findet, die Sprache wechselt und Kontakt aufnimmt. Sende eine gekennzeichnete Testanfrage und prüfe, ob sie ankommt.'),
        section('Nach dem Wechsel kontrollieren', 'Rufe eine Auswahl alter und neuer Adressen auf. Entferne vorübergehende Test- oder Wartungseinstellungen und prüfe wichtige URLs in der Search Console.', [{ href: '/#service-web', label: 'Webdesign und Entwicklung bei ABUJA' }]),
      ],
    },
    en: {
      category: 'Relaunch & Optimisation',
      ...cover('website-relaunch', 'Notebook with a website relaunch checklist'),
      path: '/en/insights/website-relaunch-checklist/',
      title: 'Website relaunch checklist for Swiss SMEs | ABUJA',
      heading: 'Website relaunch checklist',
      description: 'Plan which pages to keep, how to redirect old URLs and what to test before relaunching a Swiss business website.',
      intro: 'Use this website relaunch checklist to plan your content, technology and redirects. Before development, identify which pages and contact routes customers depend on and how you will test them after the switch.',
      sections: [
        section('Inventory content, URLs and owners', 'Make a sheet with the current URL, topic, audience and person responsible. Include linked PDFs, project pages and language versions. Mark each entry for retention, revision, consolidation or removal.'),
        section('Map 301 redirects before launch', 'Use a 301 redirect for each permanently changed URL with a relevant replacement page. Check that internal links go directly to their new destinations and the sitemap contains canonical URLs.'),
        section('Walk through the main tasks', 'On a phone and a larger screen, find a service, switch language and make contact. Send a clearly labelled test enquiry and confirm that it arrived.'),
        section('Check the website after switching', 'Open a selection of old and new addresses. Remove temporary testing or maintenance settings and inspect priority URLs in Search Console.', [{ href: '/en.html#service-web', label: 'Web design and development at ABUJA' }]),
      ],
    },
  },
];
