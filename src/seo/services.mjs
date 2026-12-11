const project = (heading, text, href, label, id) => ({ heading, text, links: [{ href, label }], id });
const recz = { image: '/assets/imgs/work/recz.webp', imageWidth: 680, imageHeight: 453 };
const styleiq = 'https://abu-projects.github.io/StyleIQ/';
const weshop = 'https://demo.abudesigns.com/';

function service(id, card, deSlug, enSlug, de, en, image, offerIcons, device) {
  const shared = image && { image: `/assets/imgs/work/${image.file}`, imageWidth: image.width, imageHeight: image.height };
  return {
    id, card, type: 'service', offerIcons, device,
    de: { path: `/leistungen/${deSlug}/`, ...shared, ...de },
    en: { path: `/en/services/${enSlug}/`, ...shared, ...en },
  };
}

const referenceImages = {
  rail: { image: '/assets/imgs/work/rail-screen.webp', imageWidth: 1300, imageHeight: 573 },
  transpara: { image: '/assets/imgs/work/transpara-desktop.webp', imageWidth: 1440, imageHeight: 850 },
  evi: { image: '/assets/imgs/work/physio-screen.webp', imageWidth: 1250, imageHeight: 581 },
};

export const services = [
  service('branding-marketing', 'brand', 'marketing-branding', 'branding-marketing', {
    heading: 'Marketing & Branding',
    imageAlt: 'Broschüre, Trinkflasche, Karte und Verpackung mit einer alpinen Bildmarke',
    imageCaption: 'Illustratives Branding-Konzept',
    title: 'Marketing & Branding für KMU | ABUJA',
    description: 'Schärfe deine Positionierung, entwickle eine klare Markenbotschaft und bringe einen einheitlichen Auftritt in deine Website und Kommunikation.',
    intro: 'Wenn du ein Unternehmen gründest, ein neues Angebot lancierst oder dein Betrieb sich weiterentwickelt hat, muss dein Auftritt erklären, wofür du heute stehst. Wir helfen dir, dein Angebot so zu beschreiben und zu gestalten, dass die richtige Kundschaft es wiedererkennt.',
    landing: {
      cards: ["Positionierung", "Markenbotschaft", "Visuelle Identität"],
      benefits: [
        ["Klare Positionierung", "Deine Kundschaft versteht, wofür du stehst."],
        ["Einheitlicher Auftritt", "Botschaft und Gestaltung passen über deine Kanäle hinweg zusammen."],
        ["Praktische Übergabe", "Dein Team bekommt Beispiele für den Alltag."],
      ],
      steps: ["Verstehen", "Positionieren", "Gestalten", "Übergeben"],
      cta: "Bereit für einen klaren Markenauftritt?",
      projectName: "Eine visuelle Identität für den Radsport",
    },
    faqs: [
      { question: "Könnt ihr auf einem bestehenden Logo aufbauen?", answer: "Ja. Wir sichten deine bestehenden Materialien und klären, welche Elemente du behalten und weiterentwickeln möchtest." },
      { question: "Muss ich schon eine Website haben?", answer: "Nein. Positionierung, Botschaften und visuelle Richtung können die Grundlage für eine neue Website bilden." },
      { question: "Was braucht ihr zum Start?", answer: "Eine Übersicht über dein Angebot, typische Kundenfragen und vorhandene Texte oder Gestaltungsmaterialien genügen für das erste Gespräch." },
    ],
    sections: [
      {
        heading: 'Was du bekommst',
        text: 'Wir erarbeiten die Grundlage für deinen Auftritt. Welche Bausteine du brauchst, hängt davon ab, was bereits vorhanden ist und wo du die Marke einsetzen willst.',
        items: [
          'Eine Positionierung mit Zielgruppen, Nutzenversprechen und den Merkmalen, die dein Angebot auszeichnen.',
          'Kernbotschaften und Beispiele für die Ansprache, etwa für die Startseite oder die Vorstellung deiner Leistungen.',
          'Eine visuelle Richtung mit Farben, Schriften und Bildsprache sowie Beispielen für deren Anwendung.',
        ],
      },
      {
        heading: 'So entsteht dein Markenauftritt',
        text: 'Wir besprechen dein Angebot, typische Kundenfragen und vorhandene Materialien. Danach prüfen wir die Botschaft anhand konkreter Anwendungsfälle und stimmen die visuelle Richtung mit dir ab. Bei der Übergabe halten wir fest, wie dein Team Texte und Gestaltung im Alltag konsistent einsetzt.',
      },
      { heading: 'Gestaltungsbeispiel', text: 'Eine alpine Bildmarke, die auf Broschüre, Trinkflasche und Verpackung wiedererkennbar bleibt.' },
    ],
  }, {
    heading: 'Marketing & branding',
    imageAlt: 'Brochure, cycling bottle, card and packaging with a shared alpine mark',
    imageCaption: 'Illustrative branding concept',
    title: 'Marketing & Branding for Swiss SMEs | ABUJA',
    description: 'Define your positioning, write a clear brand message and build a consistent visual identity for your website and communications.',
    intro: 'When you start a business, launch a new offer or outgrow your current identity, customers need to understand what you stand for today. We help you explain and present your offer in a way the right customers will recognise.',
    landing: {
      cards: ["Positioning", "Brand messaging", "Visual identity"],
      benefits: [
        ["Clear positioning", "Customers understand what you stand for."],
        ["A consistent identity", "Your messaging and design work together across channels."],
        ["Practical handover", "Your team gets examples it can use day to day."],
      ],
      steps: ["Understand", "Position", "Design", "Hand over"],
      cta: "Ready for a clearer brand identity?",
      projectName: "A visual identity for cycling",
    },
    faqs: [
      { question: "Can you work with an existing logo?", answer: "Yes. We review your materials and agree which elements to keep and develop further." },
      { question: "Do I need an existing website?", answer: "No. Positioning, messaging and visual direction can be the starting point for a new website." },
      { question: "What do you need to get started?", answer: "Bring an overview of your offer, common customer questions and any existing copy or design materials." },
    ],
    sections: [
      {
        heading: 'What you get',
        text: 'We develop the foundations for your brand. We agree which parts you need based on the materials you already have and where your brand needs to appear.',
        items: [
          'Positioning that identifies your audience, the value you offer and what makes your offer distinct.',
          'Core messages and sample copy for points such as your homepage or service introductions.',
          'A visual direction covering colour, typography and imagery, with examples of how to apply it.',
        ],
      },
      {
        heading: 'How we develop your brand',
        text: 'We review your offer, common customer questions and existing materials with you. We then try the messaging in specific situations and agree the visual direction. At handover, we document how your team can apply the language and design consistently.',
      },
      { heading: 'Design example', text: 'An alpine mark that stays recognisable across a brochure, a cycling bottle and packaging.' },
    ],
  }, { file: 'branding-concept.webp', width: 1200, height: 800 }, ['compass', 'pen', 'chat-round-line']),
  service('web-development', 'web', 'webentwicklung', 'web-development', {
    heading: 'Webdesign für KMU in der Schweiz',
    title: 'Webdesign für KMU in der Schweiz | ABUJA',
    homepageLink: 'Webdesign für KMU ansehen',
    enquiryTopic: 'Neue Website',
    description: 'Lass deine KMU-Website von ABUJA gestalten oder erneuern. Von der mobilen Landingpage bis zum mehrsprachigen Firmenauftritt mit CMS oder Buchung.',
    intro: 'Du möchtest eine Website erstellen lassen, die dein Angebot verständlich macht und Anfragen oder Buchungen erleichtert? Wir entwickeln und erneuern Websites für KMU in der ganzen Schweiz. Unser Standort ist Steinhausen bei Zug.',
    landing: {
      cards: ["WordPress", "Dynamische Websites", "Statische Websites"],
      benefits: [
        ["Klarer Kontaktweg", "Besucher finden die passende Leistung und wissen, wie sie dich erreichen."],
        ["Für den Alltag gebaut", "Dein Team kann die vereinbarten Inhalte selbst pflegen."],
        ["Sorgfältiger Relaunch", "Wir prüfen Inhalte, Weiterleitungen und die wichtigsten Kontaktwege."],
      ],
      steps: ["Ziele klären", "Seiten planen", "Website umsetzen", "Start begleiten"],
      cta: "Bereit für eine Website, die Anfragen bringt?",
    },
    faqs: [
      { question: "Wie viel kostet eine Website?", answer: "Das hängt unter anderem von Umfang, Sprachen und Funktionen ab. Nach dem Erstgespräch können wir eine Offerte für den vereinbarten Umfang erstellen." },
      { question: "Kann ich Inhalte später selbst ändern?", answer: "Ja. Wenn du Inhalte selbst pflegen möchtest, planen wir ein passendes Redaktionssystem und zeigen dir die Bearbeitung bei der Übergabe." },
      { question: "Übernehmt ihr auch bestehende Websites?", answer: "Ja. Beim Relaunch prüfen wir bestehende Inhalte und berücksichtigen Weiterleitungen für Adressen, die sich ändern." },
    ],
    sections: [
      {
        heading: 'Eine Website, die am Handy funktioniert',
        text: 'Deine Kundschaft soll am Handy schnell verstehen, was du anbietest und wie sie dich erreicht oder einen Termin bucht. Der Umfang reicht von einer Landingpage bis zur mehrsprachigen Firmenwebsite mit eigenen Leistungsseiten.',
        items: [
          'Für Firmenwebsites, die dein Team selbst pflegt. Wir richten die vereinbarten Seiten und Inhalte ein und zeigen dir die Bearbeitung bei der Übergabe.',
          'Für aktuelle Daten oder interaktive Funktionen wie Buchungen, Suche und Anbindungen an andere Systeme.',
          'Für Landingpages und kompakte Firmenauftritte mit stabilen Inhalten. Die Seiten werden vorab erstellt und ohne laufende Datenbank ausgeliefert.',
        ],
      },
      {
        heading: 'So entsteht deine Website',
        text: 'Wir vereinbaren den Umfang und die Zuständigkeiten vor der Umsetzung.',
        items: [
          'Umfang klären. Wir besprechen Zielgruppen, Seiten, Sprachen und Funktionen und halten fest, wer Texte, Fotos und Übersetzungen liefert.',
          'Gestalten und entwickeln. Wir entwerfen die wichtigsten Seiten und setzen sie responsiv um. Bei einem Relaunch planen wir die Übernahme von Inhalten und Weiterleitungen.',
          'Testen und lancieren. Wir prüfen die wichtigsten Wege auf Handy und Desktop, etwa Navigation, Anfrage und eine vereinbarte Buchungsanbindung.',
          'Übergeben. Mit einem vereinbarten CMS wie WordPress kann dein Team Texte, Bilder und Seiten selbst bearbeiten. Wir zeigen euch die Pflege und klären, wer Hosting und technische Updates betreut.',
        ],
      },
      {
        heading: 'Was kostet eine Website?',
        text: 'Für eine Offerte in CHF zählen Umfang und Seitenzahl, Sprachen, Texte und Bilder, das CMS, Buchung oder andere Anbindungen und die Übernahme bestehender Inhalte. Konzeption, Gestaltung, Entwicklung und Migration sind einmalige Arbeiten. Hosting, Lizenzen und vereinbarte Wartung sind laufende Kosten. Gib uns für eine Offerte dein Ziel, die gewünschten Seiten, Sprachen und Funktionen sowie den Link zur bestehenden Website, falls du eine hast.',
        links: [
          { href: '/wissen/website-kosten-kmu-schweiz/', label: 'Website-Kosten in der Schweiz vergleichen' },
          { href: '/wissen/von-wix-zur-individuellen-website/', label: 'Den Wechsel von Wix vorbereiten' },
        ],
      },
      {
        heading: 'Referenzen',
        references: [
          {
            id: 'rail-cycles', name: 'RAIL Cycles', url: 'https://railcycles.ch/', action: 'Website ansehen',
            ...referenceImages.rail, imageAlt: 'Startseite von RAIL Cycles mit einem handgefertigten Stahlvelo',
            text: 'Zweisprachige Website für eine Velowerkstatt. Vier Modelle haben eigene Detailseiten mit direkter Anfrage beim Rahmenbauer.',
          },
          {
            id: 'transpara', name: 'TransPARA', url: 'https://marknate-ch.github.io/transpara/v3/', action: 'Demo ansehen',
            ...referenceImages.transpara, imageAlt: 'Startseite der TransPARA-Demo mit einem Gleitschirm über Teneriffa',
            text: 'Buchungsdemo für einen Shuttle auf Teneriffa. Reisende wählen ein Datum sowie einzelne Plätze oder das ganze Fahrzeug.',
          },
          {
            id: 'physio-beckenboden-yoga', name: 'Evi Winkler', url: 'https://physio-beckenboden-yoga.de/', action: 'Website ansehen',
            ...referenceImages.evi, imageAlt: 'Startseite der Praxiswebsite mit Blick in einen Behandlungsraum',
            text: 'Praxiswebsite mit klaren Einstiegen für Physiotherapie, Beckenboden und Yoga. Die Kontaktdaten sind am Handy schnell erreichbar.',
          },
          {
            id: 'recz', name: 'RECZ', url: 'https://abu-projects.github.io/recz-search/', action: 'Webprojekt ansehen',
            ...recz, imageAlt: 'Suchoberfläche des RECZ-Webprojekts',
            text: 'Eine englischsprachige Suchoberfläche aus dem Portfolio von Abu Designs.',
          },
        ],
      },
    ],
  }, {
    heading: 'Web Design for Small Businesses in Switzerland',
    title: 'Web Design for Small Businesses in Switzerland | ABUJA',
    homepageLink: 'Explore small-business web design',
    enquiryTopic: 'New website',
    description: 'ABUJA designs and rebuilds mobile-friendly websites for Swiss small businesses, from landing pages to multilingual sites with editing or booking features.',
    intro: 'Need a website that explains what you offer and makes it easy to enquire or book? We build and rebuild websites for small businesses. Based in Steinhausen near Zug, we work with small businesses across Switzerland.',
    landing: {
      cards: ["WordPress", "Dynamic websites", "Static websites"],
      benefits: [
        ["Clear contact paths", "Visitors can find the right service and see how to reach you."],
        ["Built for everyday use", "Your team can manage the agreed content."],
        ["Careful relaunch", "We review content, redirects and key enquiry paths."],
      ],
      steps: ["Set goals", "Plan pages", "Build the site", "Support launch"],
      cta: "Ready for a website that brings in enquiries?",
    },
    faqs: [
      { question: "How much does a website cost?", answer: "It depends on factors such as scope, languages and features. After the first call, we can prepare a quote for the agreed scope." },
      { question: "Can I update the content myself?", answer: "Yes. If you want to manage content in-house, we plan a suitable editing system and walk you through it at handover." },
      { question: "Can you rebuild an existing site?", answer: "Yes. For a relaunch we review existing content and account for redirects when addresses change." },
    ],
    sections: [
      {
        heading: 'A website that works on a phone',
        text: 'Visitors should quickly understand what you offer and how to get in touch or book an appointment. Start with a landing page or plan a multilingual company website with dedicated pages for your services.',
        items: [
          'For business sites your team updates. We set up the agreed pages and content and show you how to edit them at handover.',
          'For changing data or interactive features such as booking, search and integrations.',
          'For landing pages and compact business sites with stable content. Pages are built in advance and served without a live database.',
        ],
      },
      {
        heading: 'How we build your website',
        text: 'We agree the scope and who is responsible for each part before work starts.',
        items: [
          'Scope. We discuss your audience, pages, languages and features and agree who supplies copy, photos and translations.',
          'Design and build. We design the key pages and build them for different screen sizes. For a relaunch, we plan which content to move and which URLs to redirect.',
          'Test and launch. We check key journeys on phones and desktops, such as navigation, enquiries and any agreed booking integration.',
          'Handover. With an agreed CMS such as WordPress, your team can edit text, images and pages. We show you how and agree who looks after hosting and technical updates.',
        ],
      },
      {
        heading: 'How much does a website cost?',
        text: 'A quote in CHF depends on scope and page count, languages, copy and images, the CMS, booking or other integrations, and content migration. Planning, design, development and migration are one-off work. Hosting, licences and agreed maintenance are recurring costs. For a quote, send us your goal, the pages, languages and features you need, and a link to your current website if you have one.',
        links: [
          { href: '/en/insights/website-cost-swiss-sme/', label: 'Compare website costs in Switzerland' },
          { href: '/en/insights/move-from-wix-to-a-custom-website/', label: 'Plan a move from Wix' },
        ],
      },
      {
        heading: 'Project references',
        references: [
          {
            id: 'rail-cycles', name: 'RAIL Cycles', url: 'https://railcycles.ch/', action: 'Visit website',
            ...referenceImages.rail, imageAlt: 'RAIL Cycles homepage featuring a handmade steel bicycle',
            text: 'A bilingual website for a bicycle workshop. Each of the four model pages offers a direct way to contact the framebuilder.',
          },
          {
            id: 'transpara', name: 'TransPARA', url: 'https://marknate-ch.github.io/transpara/v3/', action: 'View demo',
            ...referenceImages.transpara, imageAlt: 'TransPARA demo homepage with a paraglider over Tenerife',
            text: 'A booking demo for a shuttle in Tenerife. Travellers can choose a date and select individual seats or the whole vehicle.',
          },
          {
            id: 'physio-beckenboden-yoga', name: 'Evi Winkler', url: 'https://physio-beckenboden-yoga.de/', action: 'Visit website',
            ...referenceImages.evi, imageAlt: 'Clinic homepage showing a treatment room',
            text: 'A clinic website with clear paths to physiotherapy, pelvic health and yoga. Contact details are easy to find on a phone.',
          },
          {
            id: 'recz', name: 'RECZ', url: 'https://abu-projects.github.io/recz-search/', action: 'Explore web project',
            ...recz, imageAlt: 'Search interface for the RECZ web project',
            text: 'An English-language search interface from the Abu Designs portfolio.',
          },
        ],
      },
    ],
  }, undefined, ['monitor', 'target', 'code']),
  service('ecommerce', 'shop', 'onlineshop', 'ecommerce', {
    heading: 'Onlineshops',
    title: 'Onlineshop erstellen lassen | ABUJA',
    imageAlt: 'Der Modeshop House of R-Martin auf einem Laptop',
    imageCaption: 'House of R-Martin · Portfolio von Abu Designs',
    description: 'Vom kleinen Onlineshop bis zur individuellen E-Commerce-Lösung mit Webshop und mobiler App auf gemeinsamer Datenbasis.',
    intro: 'Du willst mit wenigen Artikeln online starten oder brauchst einen Shop, der zu deinen eigenen Abläufen passt. Wir entwickeln kleine Onlineshops, individuelle Shops und komplette Lösungen mit Webshop und mobiler App.',
    landing: {
      cards: ["Kleiner Onlineshop", "Individueller Onlineshop", "Webshop und mobile App"],
      benefits: [
        ["Klare Kaufstrecke", "Vom Produkt bis zur Bestätigung prüfen wir die wichtigsten Schritte."],
        ["Passende Betriebsabläufe", "Zahlung, Versand und Bestellbearbeitung passen zu deinem Verkauf."],
        ["Gemeinsame Datenbasis", "Mit einem gemeinsamen Backend pflegst du Shop und App zentral."],
      ],
      steps: ["Sortiment klären", "Shop konzipieren", "Checkout testen", "Shop lancieren"],
      cta: "Bereit für deinen Onlineshop?",
      projectName: "House of R-Martin",
    },
    faqs: [
      { question: "Welche Shop-Lösung passt zu einem kleinen Sortiment?", answer: "Für wenige Produkte genügt oft ein fokussierter Katalog mit den nötigen Zahlungs- und Versandoptionen. Im Erstgespräch klären wir den Umfang." },
      { question: "Könnt ihr einen bestehenden Shop überarbeiten?", answer: "Wir können bestehende Abläufe und Funktionen mit dir prüfen und daraus den Umfang einer Überarbeitung oder eines Neubaus ableiten." },
      { question: "Können Shop und App dieselben Bestände nutzen?", answer: "Ja. Über ein gemeinsames Backend können beide auf dieselben Produkte, Bestände und Bestellungen zugreifen." },
    ],
    sections: [
      {
        heading: 'Welche Shop-Lösung passt zu dir?',
        text: 'Wir wählen den Umfang danach, wie du heute verkaufst und wie dein Team Produkte und Bestellungen bearbeiten soll.',
        items: [
          'Kleiner Onlineshop. Ein überschaubarer Produktkatalog mit Warenkorb, Checkout, Bezahlung und den nötigen Versand- oder Abholoptionen.',
          'Individueller Onlineshop. Ein Shop mit eigenen Produktoptionen, Preisregeln oder Bestellabläufen, wenn Standardfunktionen dafür zu wenig Spielraum bieten.',
          'Webshop und mobile App. Beide greifen über ein gemeinsames Backend auf dieselbe Datenbank zu. So kann dein Team Produkte, Bestände und Bestellungen zentral verwalten.',
        ],
      },
      {
        heading: 'Vom Sortiment zur ersten Bestellung',
        text: 'Wir klären mit dir Sortiment, Bezahlarten, Versand und die Bearbeitung von Bestellungen. Vor dem Start testen wir den Weg vom Produkt bis zur Bestätigung und zeigen deinem Team, wie es den Shop im Alltag pflegt.',
      },
      project('Ein Blick ins Portfolio', 'House of R-Martin ist ein Onlineshop für eine Modemarke aus dem Portfolio von Abu Designs.', '/#house-of-r-martin', 'Portfolio-Beispiel ansehen', 'house-of-r-martin'),
      project('WeShop · Abu Designs Demo', 'Ein englischsprachiger Demo-Shop mit Modekollektionen und Produktkatalog.', weshop, 'Shop-Demo öffnen', 'weshop'),
    ],
  }, {
    heading: 'Online shops',
    title: 'Online Shop & Custom Ecommerce Development | ABUJA',
    imageAlt: 'House of R-Martin fashion shop shown on a laptop',
    imageCaption: 'House of R-Martin · Abu Designs portfolio',
    description: 'Build a small online store, a custom shop, or a storefront and mobile app that share the same backend and database.',
    intro: 'You may want to start selling a few products or need a store that supports the way you already work. We build small online shops, custom stores, and complete solutions with a web storefront and mobile app.',
    landing: {
      cards: ["Small online shop", "Custom online shop", "Web storefront and mobile app"],
      benefits: [
        ["A clear path to purchase", "We review the key steps from product page to order confirmation."],
        ["A shop that fits your operations", "Payments, shipping and order handling follow the way you sell."],
        ["Shared data", "A shared backend lets you manage storefront and app in one place."],
      ],
      steps: ["Review products", "Plan the store", "Test checkout", "Launch the store"],
      cta: "Ready for your online shop?",
      projectName: "House of R-Martin",
    },
    faqs: [
      { question: "What kind of shop suits a small catalogue?", answer: "A focused catalogue with the right payment and shipping options is often enough. We clarify the scope in the first call." },
      { question: "Can you improve an existing shop?", answer: "We can review your current workflows and features with you and use that to scope a revision or a rebuild." },
      { question: "Can the shop and app use the same stock data?", answer: "Yes. A shared backend can give both access to the same products, inventory and orders." },
    ],
    sections: [
      {
        heading: 'Which shop fits your business?',
        text: 'We scope the build around how you sell today and how your team needs to manage products and orders.',
        items: [
          'Small online shop. A focused product catalogue with a basket, checkout, payments and the shipping or collection options you need.',
          'Custom online shop. A store built around your own product options, pricing rules or ordering workflows when standard features fall short.',
          'Web storefront and mobile app. Both use the same database through a shared backend, so your team can manage products, stock and orders in one place.',
        ],
      },
      {
        heading: 'From product range to first order',
        text: 'We agree the product range, payment methods, shipping options and how your team will handle orders. Before launch we test the full path from product page to order confirmation and show your team how to manage the shop.',
      },
      project('From the portfolio', 'House of R-Martin is a fashion storefront from the Abu Designs portfolio.', '/en.html#house-of-r-martin', 'See the portfolio example', 'house-of-r-martin'),
      project('WeShop · Abu Designs Demo', 'An English-language demo shop with fashion collections and a product catalogue.', weshop, 'Open shop demo', 'weshop'),
    ],
  }, { file: 'r-martin.webp', width: 680, height: 453 }, ['rocket', 'layers', 'laptop']),
  service('app-development', 'app', 'app-entwicklung', 'app-development', {
    heading: 'Apps & Kundenportale',
    title: 'App-Entwicklung & Kundenportale | ABUJA',
    imageAlt: 'Startseite der TransPARA-Buchungsdemo mit einem Gleitschirm über Teneriffa',
    imageCaption: 'TransPARA · Shuttle-Buchungsdemo',
    description: 'ABUJA entwickelt individuelle Web-Apps, mobile Apps für iOS und Android und Kundenportale für Buchungen, Statusabfragen und eigene Abläufe.',
    intro: 'Wenn Buchungen, Rückfragen oder Statusmeldungen deinen Posteingang füllen, kann ein Portal einen Teil dieser Arbeit übernehmen. Wir entwickeln Web-Apps, mobile Apps für iOS und Android und Kundenportale für die Abläufe, die dein Betrieb digital abbilden möchte.',
    landing: {
      cards: ["Web-Apps & Kundenportale", "Mobile Apps", "Rollen & Tests"],
      benefits: [
        ["Weniger manuelle Rückfragen", "Deine Kundschaft kann Buchungen oder Status selbst abrufen."],
        ["Passende Zugriffsrechte", "Wir klären, wer welche Informationen sehen und bearbeiten darf."],
        ["Schrittweise Umsetzung", "Die erste Version konzentriert sich auf einen konkreten Ablauf."],
      ],
      steps: ["Bedarf klären", "Ablauf konzipieren", "Entwickeln & testen", "Einführen"],
      cta: "Bereit für deine App oder dein Kundenportal?",
      projectName: "TransPARA",
    },
    faqs: [
      { question: "Brauche ich eine App oder ein Kundenportal?", answer: "Das hängt von Aufgaben, Zielgruppen und Nutzungssituation ab. Im Erstgespräch klären wir, ob Browser, Mobile-App oder beides sinnvoll ist." },
      { question: "Könnt ihr bestehende Systeme anbinden?", answer: "Wir klären früh, welche Schnittstellen vorhanden sind und welche Daten ausgetauscht werden sollen." },
      { question: "Können Kunden und Mitarbeitende unterschiedliche Ansichten sehen?", answer: "Ja. Wir planen Ansichten und Berechtigungen passend zu den Aufgaben der jeweiligen Rolle und testen sie vor der Übergabe." },
    ],
    sections: [
      {
        heading: 'Was du bekommst',
        text: 'Wir legen gemeinsam fest, wer die Anwendung nutzt und welche Aufgaben sie übernehmen soll. Du kannst eine Lösung für den Browser, eine mobile App oder beides in Auftrag geben.',
        items: [
          'Individuelle Web-Apps und Kundenportale, etwa für Buchungen, Dokumente oder Statusabfragen. Ein Portal kann einen geschützten Kundenbereich und eine Ansicht für dein Team enthalten.',
          'Massgeschneiderte Apps für iOS und Android. Wenn auch eine Web-App nötig ist, können beide dieselbe Datenbasis über ein gemeinsames Backend nutzen.',
          'Tests für Rollen, Berechtigungen und Sonderfälle wie ausgebuchte Termine oder fehlende Angaben.',
        ],
      },
      {
        heading: 'So entwickeln wir die erste Version',
        text: 'Wir gehen einen realen Vorgang mit dir durch und klären, wer welche Daten sehen und bearbeiten darf. Anschliessend legen wir die erste Version fest und testen den Ablauf mit Beispieldaten. Bei der Übergabe besprechen wir Betrieb, Zuständigkeiten und mögliche Erweiterungen.',
      },
      project('Beispiel aus unserer Arbeit', 'Die TransPARA-Demo zeigt den Buchungsablauf für einen Shuttle auf Teneriffa. Reisende wählen ein Datum und buchen in der Demo einzelne Plätze oder das ganze Fahrzeug.', '/#shuttle', 'TransPARA-Buchungsdemo im ABUJA-Portfolio', 'transpara'),
    ],
  }, {
    heading: 'Apps & customer portals',
    title: 'App Development & Customer Portals | ABUJA',
    imageAlt: 'TransPARA booking demo homepage with a paraglider over Tenerife',
    imageCaption: 'TransPARA · Shuttle booking demo',
    description: 'ABUJA builds custom web apps, iOS and Android apps, and customer portals for bookings, status updates and the workflows your business needs.',
    intro: 'When bookings, questions and status updates fill your inbox, a portal can take on some of that work. We build web apps, mobile apps for iOS and Android, and customer portals around the workflows your business needs to digitise.',
    landing: {
      cards: ["Web apps & customer portals", "Mobile apps", "Roles & testing"],
      benefits: [
        ["Fewer manual enquiries", "Customers can check bookings or progress themselves."],
        ["Appropriate access", "We agree who can view and edit each kind of information."],
        ["A focused first release", "The first version solves a defined workflow."],
      ],
      steps: ["Define the need", "Plan workflows", "Build & test", "Roll out"],
      cta: "Ready for your app or customer portal?",
      projectName: "TransPARA",
    },
    faqs: [
      { question: "Do I need an app or a customer portal?", answer: "It depends on the tasks, audience and where they will use it. We discuss whether a browser, mobile app or both make sense." },
      { question: "Can you connect to existing systems?", answer: "We review available interfaces early and agree what data needs to move between systems." },
      { question: "Can customers and staff see different views?", answer: "Yes. We plan views and permissions around each role and test them before handover." },
    ],
    sections: [
      {
        heading: 'What you get',
        text: 'We agree who will use the product and what they need to do. You can commission a browser-based application, a mobile app or both.',
        items: [
          'Custom web apps and customer portals for tasks such as bookings, document access or status updates. A portal can include a secure customer area and a view for your team.',
          'Tailored iOS and Android apps. If you also need a web app, both can use the same data through a shared backend.',
          'Tests for roles, access permissions and exceptions such as fully booked dates or missing information.',
        ],
      },
      {
        heading: 'How we build the first version',
        text: 'We walk through a real transaction with you and agree who can view and edit the data. Then we scope the first version and try the workflows with sample data. At handover we discuss operation, responsibilities and where the product could grow.',
      },
      project('Example from our work', 'The TransPARA demo shows a shuttle booking flow for Tenerife. In the demo, travellers choose a date and select individual seats or the whole vehicle.', '/en.html#shuttle', 'TransPARA booking demo in the ABUJA portfolio', 'transpara'),
    ],
  }, { file: 'transpara-desktop.webp', width: 1440, height: 850 }, ['monitor', 'laptop', 'shield-check'], { mobile: 'assets/imgs/work/transpara-booking.webp' }),
  service('ux-ui-design', 'design', 'ux-ui-design', 'ux-ui-design', {
    heading: 'UX/UI-Design & Prototypen',
    title: 'UX/UI-Design & klickbare Prototypen | ABUJA',
    imageAlt: 'StyleIQ auf einem Smartphone mit Vorschlägen für Outfits',
    imageCaption: 'StyleIQ · Portfolio von Abu Designs',
    description: 'Prüfe den Ablauf deiner Website, App oder deines Portals mit einem klickbaren Prototyp und übergib abgestimmte Entwürfe an die Entwicklung.',
    intro: 'Du planst eine neue Anwendung oder Kundinnen und Kunden bleiben in einem bestehenden Ablauf hängen. Wir machen die wichtigsten Schritte als klickbaren Entwurf sichtbar, damit du Entscheidungen prüfen kannst, bevor du in die Entwicklung investierst.',
    landing: {
      cards: ["UX-Konzeption", "UI-Design", "Klickbarer Prototyp"],
      benefits: [
        ["Fokus auf echte Aufgaben", "Wir beginnen mit den Schritten, die für deine Kundschaft oder dein Team zählen."],
        ["Klarere Entscheidungen", "Wichtige Ansichten und Zustände werden früh sichtbar."],
        ["Früh testbar", "Du kannst Rückmeldungen sammeln, bevor du in Entwicklung investierst."],
      ],
      steps: ["Analysieren", "Abläufe skizzieren", "Ansichten gestalten", "Mit Nutzenden testen"],
      cta: "Bereit für ein einfacheres Nutzererlebnis?",
      projectName: "StyleIQ",
    },
    faqs: [
      { question: "Wann lohnt sich ein klickbarer Prototyp?", answer: "Wenn du einen neuen Ablauf prüfen oder verschiedene Ansätze besprechen möchtest, bevor du ihn entwickelst." },
      { question: "Könnt ihr einen bestehenden Ablauf verbessern?", answer: "Ja. Wir beginnen mit einer konkreten Aufgabe, prüfen den bestehenden Ablauf und skizzieren die wichtigsten Verbesserungen." },
      { question: "Was erhält die Entwicklung bei der Übergabe?", answer: "Die vereinbarten Ansichten und Zustände, den klickbaren Prototyp und Hinweise zu offenen Fragen oder wichtigen Details." },
    ],
    sections: [
      {
        heading: 'Was du bekommst',
        text: 'Wir konzentrieren uns auf die Aufgaben, die deine Kundschaft oder dein Team am häufigsten erledigt.',
        items: [
          'Eine Übersicht über die Schritte und Entscheidungen im ausgewählten Ablauf.',
          'Entwürfe für die zentralen Ansichten und die vereinbarten Bildschirmgrössen, inklusive relevanter Leer- und Fehlerzustände.',
          'Einen klickbaren Prototyp für die Besprechung oder kurze Nutzertests sowie Anmerkungen für die technische Umsetzung.',
        ],
      },
      {
        heading: 'Vom ersten Ablauf zum getesteten Entwurf',
        text: 'Wir wählen eine konkrete Aufgabe, zum Beispiel eine Reservation, und skizzieren den Weg vom Einstieg bis zur Bestätigung. Du probierst den Prototyp aus und kannst ihn mit ausgewählten Personen testen. Danach halten wir Anpassungen und offene Entscheidungen für die Entwicklung fest.',
      },
      project('Ein Blick ins Portfolio', 'StyleIQ hilft beim Zusammenstellen von Outfits und bei der Planung der eigenen Garderobe. Die Oberfläche verbindet Outfit-Ideen mit der persönlichen Kleidungsauswahl.', styleiq, 'StyleIQ ansehen', 'styleiq'),
    ],
  }, {
    heading: 'UX/UI design & prototypes',
    title: 'UX/UI Design & Clickable Prototypes | ABUJA',
    imageAlt: 'StyleIQ on a phone with outfit suggestions',
    imageCaption: 'StyleIQ · Abu Designs portfolio',
    description: 'Try a website, app or portal flow in a clickable prototype, refine it with feedback and hand agreed designs over to development.',
    intro: 'You are planning a new product or customers are getting stuck in an existing process. We turn the main steps into a clickable design so you can test decisions before you invest in development.',
    landing: {
      cards: ["UX planning", "UI design", "Clickable prototype"],
      benefits: [
        ["Real tasks first", "We start with the steps that matter to customers or your team."],
        ["Clearer decisions", "See the key screens and states early."],
        ["Testable from the start", "Get feedback before investing in development."],
      ],
      steps: ["Analyse", "Sketch workflows", "Design screens", "Test with users"],
      cta: "Ready for an easier user experience?",
      projectName: "StyleIQ",
    },
    faqs: [
      { question: "When is a clickable prototype useful?", answer: "Use one to review a new flow or discuss competing approaches before committing to development." },
      { question: "Can you improve an existing flow?", answer: "Yes. We start with a specific task, review the current experience and sketch the most important changes." },
      { question: "What do developers receive at handover?", answer: "The agreed screens and states, the clickable prototype and notes on important details or open questions." },
    ],
    sections: [
      {
        heading: 'What you get',
        text: 'We focus on the tasks your customers or your team carry out most often.',
        items: [
          'A map of the steps and decisions in the chosen workflow.',
          'Designs for the key screens at agreed sizes, including relevant empty and error states.',
          'A clickable prototype for review or short usability sessions, with notes for implementation.',
        ],
      },
      {
        heading: 'From a rough flow to a tested design',
        text: 'We pick a task, such as making a reservation, and sketch the steps from entry to confirmation. You can try the prototype and put it in front of a few representative users. We then document revisions and open decisions for development.',
      },
      project('From the portfolio', 'StyleIQ helps people put together outfits and plan their wardrobe. The interface brings outfit ideas and personal wardrobe choices together.', styleiq, 'Explore StyleIQ', 'styleiq'),
    ],
  }, { file: 'styleiq.webp', width: 680, height: 453 }, ['layers', 'pen', 'mouse']),
];

export const webDevelopment = services.find(({ id }) => id === 'web-development');
