const project = (heading, text, id, label) => ({ heading, text, id, label });
const recz = { image: '/assets/imgs/work/recz.webp', imageWidth: 680, imageHeight: 453 };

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
    title: 'Marketing & Branding für Schweizer KMU | ABUJA',
    homepageLink: 'Markenauftritt planen',
    description: 'Schärfe deine Positionierung, entwickle eine klare Markenbotschaft und bringe einen einheitlichen Auftritt in deine Website und Kommunikation.',
    intro: 'Was antwortest du, wenn dich jemand nach deinem Angebot fragt? Wir helfen Schweizer KMU, daraus den Einstieg für die Startseite zu formulieren, eine Offerte zu schreiben und einen passenden visuellen Auftritt zu entwickeln.',
    landing: {
      cards: ["Positionierung", "Markenbotschaft", "Visuelle Identität"],
      benefits: [
        ["Klare Positionierung", "Deine Kundschaft versteht, wofür du stehst."],
        ["Einheitlicher Auftritt", "Botschaft und Gestaltung passen über deine Kanäle hinweg zusammen."],
        ["Praktische Übergabe", "Dein Team bekommt Beispiele für den Alltag."],
      ],
      steps: ["Verstehen", "Positionieren", "Gestalten", "Übergeben"],
      cta: 'Wie erklärst du dein Angebot heute?',
      next: 'Schick uns eine typische Kundenfrage und einen Link zu deinem Auftritt. Wir schauen, welche Texte und Gestaltungselemente du weiterverwenden kannst.',
      guides: {
        heading: 'Deine Marke auf der Website',
        links: [
          { href: '/wissen/mehrsprachige-website-schweiz/', label: 'Botschaften für mehrere Sprachregionen planen' },
          { href: '/praxis/rail-cycles/', label: 'Wie RAIL Cycles die Werkstatt vorstellt' },
          { href: '/leistungen/webentwicklung/', label: 'Den Firmenauftritt umsetzen' },
        ],
      },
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
          'Eine Positionierung mit Zielgruppen, einem konkreten Nutzen für deine Kundschaft und den Merkmalen, die dein Angebot auszeichnen.',
          'Kernbotschaften und Beispiele für die Ansprache, etwa für die Startseite oder die Vorstellung deiner Leistungen.',
          'Eine visuelle Richtung mit Farben, Schriften und Bildsprache sowie Beispielen für deren Anwendung.',
        ],
      },
      {
        heading: 'So entsteht dein Markenauftritt',
        text: 'Wir nehmen eine typische Kundenfrage und prüfen gemeinsam, ob die Antwort bereits auf deiner Startseite zu finden ist. Dann testen wir, wie sich dieselbe Botschaft in einer kurzen Offerte liest. Dein Team erhält Textbeispiele und Vorgaben für die Gestaltung.',
      },
      { heading: 'Gestaltungsbeispiel', text: 'Auf der Broschüre ist Platz für ein Foto, auf der runden Trinkflasche ist der Platz begrenzt. Das illustrative Konzept zeigt, wie eine einfache Bergsilhouette die Teile einer Serie verbindet.' },
    ],
  }, {
    heading: 'Marketing & branding',
    imageAlt: 'Brochure, cycling bottle, card and packaging with a shared alpine mark',
    imageCaption: 'Illustrative branding concept',
    title: 'Marketing & Branding for Swiss SMEs | ABUJA',
    homepageLink: 'Plan your brand identity',
    description: 'Define your positioning, write a clear brand message and build a consistent visual identity for your website and communications.',
    intro: 'How do you explain what you offer to a new customer? We help Swiss businesses turn that answer into homepage copy, a pitch for proposals and a visual identity that fits the work they do.',
    landing: {
      cards: ["Positioning", "Brand messaging", "Visual identity"],
      benefits: [
        ["Clear positioning", "Customers understand what you stand for."],
        ["A consistent identity", "Your messaging and design work together across channels."],
        ["Practical handover", "Your team gets examples it can use day to day."],
      ],
      steps: ["Understand", "Position", "Design", "Hand over"],
      cta: 'How do you describe your business today?',
      next: 'Send us a question customers often ask and a link to your current site. We’ll look at which words and design elements you can keep.',
      guides: {
        heading: 'Your brand on the web',
        links: [
          { href: '/en/insights/multilingual-website-switzerland/', label: 'Plan your message across language regions' },
          { href: '/en/work/rail-cycles/', label: 'See how RAIL Cycles introduces its workshop' },
          { href: '/en/services/web-development/', label: 'Build your business website' },
        ],
      },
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
        text: 'We take a question customers often ask and check whether the homepage answers it. Then we try the same message in a short proposal. Your team receives examples and guidelines for future designs.',
      },
      { heading: 'Design example', text: 'A brochure has space for a photograph. A cycling bottle has a narrow, curved surface. This illustrative concept uses a simple mountain silhouette to tie the range together.' },
    ],
  }, { file: 'branding-concept.webp', width: 1200, height: 800 }, ['compass', 'pen', 'chat-round-line']),
  service('web-development', 'web', 'webentwicklung', 'web-development', {
    heading: 'Webdesign für KMU in der Schweiz',
    title: 'Webdesign & Webentwicklung für KMU in der Schweiz | ABUJA',
    homepageLink: 'Webdesign für KMU ansehen',
    enquiryTopic: 'Neue Website',
    description: 'Lass deine KMU-Website von ABUJA gestalten oder erneuern. Von der mobilen Landingpage bis zum mehrsprachigen Firmenauftritt mit CMS oder Buchung.',
    intro: 'Soll deine Kundschaft eine Offerte anfragen, freie Termine finden oder ein Produkt konfigurieren? Unser Studio in Steinhausen bei Zug gestaltet und entwickelt Websites für Schweizer KMU, vom kompakten Firmenauftritt bis zur individuellen Webanwendung.',
    landing: {
      cards: ['WordPress', 'Individuelle Webentwicklung', 'Statische Websites'],
      benefits: [
        ["Klarer Kontaktweg", "Besucher finden die passende Leistung und wissen, wie sie dich erreichen."],
        ["Für den Alltag gebaut", "Dein Team kann die vereinbarten Inhalte selbst pflegen."],
        ["Sorgfältiger Relaunch", "Wir prüfen Inhalte, Weiterleitungen und die wichtigsten Kontaktwege."],
      ],
      steps: ['Planen', 'Gestalten und entwickeln', 'Testen und lancieren', 'Übergeben'],
      cta: 'Was soll deine neue Website können?',
      next: 'Schick uns die wichtigsten Seiten, die gewünschten Sprachen und ein Beispiel für eine Anfrage oder Buchung. Beim Relaunch hilft der Link zur bisherigen Website.',
      guides: {
        heading: 'Drei Wege vom Angebot zur Anfrage',
        links: [
          { href: '/praxis/rail-cycles/', label: 'RAIL Cycles · Ein Velomodell auswählen und die Werkstatt kontaktieren' },
          { href: '/praxis/physio/', label: 'Evi Winkler · Das passende Praxisangebot finden' },
          { href: '/praxis/transpara/', label: 'TransPARA · Einen Shuttle anfragen' },
        ],
      },
    },
    faqs: [
      { question: "Wie viel kostet eine Website?", answer: "Das hängt unter anderem von Umfang, Sprachen und Funktionen ab. Nach dem Erstgespräch können wir eine Offerte für den vereinbarten Umfang erstellen." },
      { question: "Kann ich Inhalte später selbst ändern?", answer: "Ja. Wenn du Inhalte selbst pflegen möchtest, planen wir ein passendes Redaktionssystem und zeigen dir die Bearbeitung bei der Übergabe." },
      { question: "Übernehmt ihr auch bestehende Websites?", answer: "Ja. Beim Relaunch prüfen wir bestehende Inhalte und berücksichtigen Weiterleitungen für Adressen, die sich ändern." },
    ],
    sections: [
      {
        heading: 'Welche Website passt zu deinem Betrieb?',
        text: 'Deine Kundschaft soll am Handy schnell verstehen, was du anbietest und wie sie dich erreicht oder einen Termin bucht. Der Umfang reicht von einer Landingpage bis zur mehrsprachigen Firmenwebsite mit eigenen Leistungsseiten.',
        items: [
          'Für Firmenwebsites, die dein Team selbst pflegt. Wir richten die vereinbarten Seiten und Inhalte ein und zeigen dir die Bearbeitung bei der Übergabe.',
          'Für dynamische Websites mit eigenen Regeln. Ein Konfigurator kann etwa nur passende Optionen anzeigen und die Auswahl direkt mit der Offertanfrage übermitteln.',
          'Für Landingpages und kompakte Firmenauftritte mit stabilen Inhalten. Die Seiten werden vorab erstellt und ohne laufende Datenbank ausgeliefert.',
        ],
      },
      {
        heading: 'So entsteht deine Website',
        text: 'Wir vereinbaren den Umfang und die Zuständigkeiten vor der Umsetzung.',
        items: [
          'Wir besprechen Zielgruppen, Seiten, Sprachen und Funktionen und halten fest, wer Texte, Fotos und Übersetzungen liefert.',
          'Wir entwerfen die wichtigsten Seiten und setzen sie responsiv um. Bei einem Relaunch planen wir die Übernahme von Inhalten und Weiterleitungen.',
          'Wir prüfen die wichtigsten Wege auf Handy und Desktop, etwa Navigation, Anfrage und eine vereinbarte Buchungsanbindung.',
          'Mit einem vereinbarten CMS wie WordPress kann dein Team Texte, Bilder und Seiten selbst bearbeiten. Wir zeigen euch die Pflege und klären, wer Hosting und technische Updates betreut.',
        ],
      },
      {
        heading: 'Was kostet eine Website?',
        text: 'Seitenzahl, Sprachen, Inhalte und Anbindungen bestimmen den Aufwand. Für deine Offerte in CHF unterscheiden wir einmalige Arbeiten wie Gestaltung, Entwicklung und Migration von laufenden Kosten für Hosting, Lizenzen und vereinbarte Wartung.',
        links: [
          { href: '/wissen/website-kosten-kmu-schweiz/', label: 'Website-Kosten in der Schweiz vergleichen' },
          { href: '/wissen/entwickler-zug-finden/', label: 'Entwickler in Zug auswählen' },
          { href: '/webagentur-zug/', label: 'Mit unserem Studio in Steinhausen planen' },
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
            ...recz, imageAlt: 'Drei Smartphones mit Startseite, Einführung und Anmeldung von RECZ',
            text: 'Eine englischsprachige Suchoberfläche aus dem Portfolio von Abu Designs.',
          },
        ],
      },
    ],
  }, {
    heading: 'Web Design for Small Businesses in Switzerland',
    title: 'Web design & custom development for Swiss SMEs | ABUJA',
    homepageLink: 'Explore small-business web design',
    enquiryTopic: 'New website',
    description: 'ABUJA designs and rebuilds mobile-friendly websites for Swiss small businesses, from landing pages to multilingual sites with editing or booking features.',
    intro: 'Should customers be able to request a quote, check available dates or configure a product? Our studio in Steinhausen near Zug designs and builds websites for Swiss businesses, from a single landing page to a custom web application.',
    landing: {
      cards: ['WordPress', 'Custom web development', 'Static websites'],
      benefits: [
        ["Clear contact paths", "Visitors can find the right service and see how to reach you."],
        ["Built for everyday use", "Your team can manage the agreed content."],
        ["Careful relaunch", "We review content, redirects and key enquiry paths."],
      ],
      steps: ['Plan', 'Design and build', 'Test and launch', 'Hand over'],
      cta: 'What should your new website do?',
      next: 'Tell us which pages and languages you need and give an example of an enquiry or booking. If you’re planning a relaunch, include a link to the current site.',
      guides: {
        heading: 'Three routes to an enquiry',
        links: [
          { href: '/en/work/rail-cycles/', label: 'RAIL Cycles · Choose a bike and contact the workshop' },
          { href: '/en/work/physio/', label: 'Evi Winkler · Find a service at the practice' },
          { href: '/en/work/transpara/', label: 'TransPARA · Request a shuttle' },
        ],
      },
    },
    faqs: [
      { question: "How much does a website cost?", answer: "It depends on factors such as scope, languages and features. After the first call, we can prepare a quote for the agreed scope." },
      { question: "Can I update the content myself?", answer: "Yes. If you want to manage content in-house, we plan a suitable editing system and walk you through it at handover." },
      { question: "Can you rebuild an existing site?", answer: "Yes. For a relaunch we review existing content and account for redirects when addresses change." },
    ],
    sections: [
      {
        heading: 'Which type of website fits your business?',
        text: 'Visitors should quickly understand what you offer and how to get in touch or book an appointment. Start with a landing page or plan a multilingual company website with dedicated pages for your services.',
        items: [
          'For business sites your team updates. We set up the agreed pages and content and show you how to edit them at handover.',
          'For a dynamic website with rules specific to your business. A configurator can show compatible options and send the customer’s choices with the quote request.',
          'For landing pages and compact business sites with stable content. Pages are built in advance and served without a live database.',
        ],
      },
      {
        heading: 'How we build your website',
        text: 'We agree the scope and who is responsible for each part before work starts.',
        items: [
          'We discuss your audience, pages, languages and features and agree who supplies copy, photos and translations.',
          'We design the key pages and build them for different screen sizes. For a relaunch, we plan which content to move and which URLs to redirect.',
          'We check key journeys on phones and desktops, such as navigation, enquiries and any agreed booking integration.',
          'With an agreed CMS such as WordPress, your team can edit text, images and pages. We show you how and agree who looks after hosting and technical updates.',
        ],
      },
      {
        heading: 'How much does a website cost?',
        text: 'Page count, languages, content and integrations shape the budget. A quote in CHF separates one-off work such as design, development and migration from recurring costs for hosting, licences and agreed maintenance.',
        links: [
          { href: '/en/insights/website-cost-swiss-sme/', label: 'Compare website costs in Switzerland' },
          { href: '/en/insights/choosing-a-developer-in-zug/', label: 'Choose a developer in Zug' },
          { href: '/en/web-agency-zug/', label: 'Plan a project with our studio in Steinhausen' },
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
            ...recz, imageAlt: 'Three phones showing the RECZ welcome, introduction and sign-in screens',
            text: 'An English-language search interface from the Abu Designs portfolio.',
          },
        ],
      },
    ],
  }, undefined, ['monitor', 'target', 'code']),
  service('ecommerce', 'shop', 'onlineshop', 'ecommerce', {
    heading: 'Onlineshops für Schweizer KMU',
    title: 'Onlineshop erstellen lassen in der Schweiz | ABUJA',
    homepageLink: 'Shop-Lösungen vergleichen',
    enquiryTopic: 'Onlineshop',
    imageAlt: 'Die Leinenkollektion von House of R-Martin auf einem Laptop',
    imageCaption: 'House of R-Martin · Portfolio von Abu Designs',
    description: 'Starte mit dem fertigen Shopsystem WeShop oder lass deinen Onlineshop individuell entwickeln. Vergleiche die Möglichkeiten und probiere die Demo aus.',
    intro: 'Mit WeShop startest du mit einem fertigen Onlineshop samt Verwaltung. Wir passen ihn an deine Marke und dein Sortiment an. Brauchst du eigene Preisregeln oder Bestellwege? Wir erweitern den Shop oder entwickeln ihn von Grund auf für dich.',
    landing: {
      demo: { id: 'weshop', label: 'WeShop-Demo auf Englisch öffnen' },
      cards: ['WeShop einrichten', 'WeShop erweitern', 'Individuell entwickeln'],
      benefitHeading: 'So arbeitet dein Team mit WeShop',
      benefits: [
        ['Sortiment pflegen', 'Importiere Produkte per CSV, ordne sie Kollektionen zu und verwalte den Bestand pro Grösse oder Farbe.'],
        ['Bestellungen bearbeiten', 'Prüfe Zahlung und Versand getrennt, hinterlege interne Notizen und ergänze die Sendungsnummer.'],
        ['Nach dem Kauf', 'Bearbeite Retouren und Umtausch. Deine Kundschaft kann im eigenen Konto den Bestellverlauf einsehen.'],
      ],
      steps: ['Sortiment prüfen', 'Shop einrichten', 'Testbestellung', 'Übergeben'],
      cta: 'Was möchtest du online verkaufen?',
      next: 'Nenne uns ein typisches Produkt, die Anzahl deiner Artikel und wie du heute versendest. Wir prüfen, was WeShop bereits abdeckt und was wir ergänzen müssten.',
      projectName: 'House of R-Martin',
      guides: {
        heading: 'Shop auswählen und budgetieren',
        text: 'Vergleiche die einmalige Einrichtung und den laufenden Betrieb getrennt. Berücksichtige auch die Zeit, die dein Team für Produktpflege und Versand braucht.',
        links: [
          { href: '/wissen/fertiger-oder-individueller-onlineshop/', label: 'Fertiger Shop oder individuelle Entwicklung?' },
          { href: '/wissen/onlineshop-kosten-schweiz/', label: 'Was kostet ein Onlineshop in der Schweiz?' },
          { href: '/wissen/onlineshop-monatliche-kosten/', label: 'Monatliche Kosten für den Betrieb einplanen' },
          { href: '/wissen/onlineshop-mit-app/', label: 'Wann sich eine zusätzliche Shop-App lohnt' },
        ],
      },
    },
    faqs: [
      { question: 'Was kann ich in der Demo ausprobieren?', answer: 'Du kannst Kollektionen und Produkte ansehen, eine Variante auswählen und den Warenkorb prüfen. Die interne Verwaltung ist dem Team vorbehalten. Für einen ersten Eindruck brauchst du keine Bestellung abzuschicken.' },
      { question: 'Welche Zahlungsarten und Versanddienste sind in der Schweiz möglich?', answer: 'Nenne uns deine bevorzugten Anbieter, Liefergebiete und die gewünschte Währung. Wir prüfen vor der Offerte, welche Anbindungen vorhanden sind, welche Verträge du brauchst und wo zusätzlicher Aufwand entsteht.' },
      { question: 'Könnt ihr Daten aus meinem bisherigen Shop übernehmen?', answer: 'Anhand einer anonymisierten Beispieldatei prüfen wir, wie sich Produkte, Varianten und Bilder zuordnen lassen. Für Kundenkonten, frühere Bestellungen und Weiterleitungen klären wir die Übernahme separat.' },
      { question: 'Kann ich später eine mobile App ergänzen?', answer: 'Ja. Eine zusätzliche App kann über dieselbe Schnittstelle auf Produkte, Bestände und Bestellungen zugreifen. Gestaltung, Entwicklung und Veröffentlichung der App planen wir als eigenen Projektteil.' },
    ],
    sections: [
      {
        heading: 'Wie viel Anpassung braucht dein Shop?',
        text: 'Gehe eine Bestellung vom ersten Klick bis zum Versand durch. Entscheidend ist, welche Schritte dein Team heute von Hand erledigt und welche davon der Shop übernehmen soll.',
        items: [
          'Für einen klassischen Verkauf mit Katalog, Produktvarianten, Warenkorb und Checkout. Wir passen Gestaltung und Navigation an und richten die vereinbarten Zahlungs- und Versandoptionen ein.',
          'Wenn nur einzelne Schritte anders laufen, nutzen wir den bestehenden Shop weiter. Wir ergänzen zum Beispiel eine Anbindung an dein Lager oder eine besondere Produktoption.',
          'Wenn etwa Händler eigene Konditionen haben und Aufträge intern freigeben lassen, entwickeln wir den Ablauf und die Verwaltung passend zu deinem Betrieb.',
        ],
      },
      {
        heading: 'Vom Sortiment zur ersten Bestellung',
        text: 'Mit einem Beispielprodukt prüfen wir früh, wie Kundschaft und Team dieselbe Bestellung sehen.',
        items: [
          'Wir klären Varianten, Sprachen, Preise in CHF, Liefergebiete und bestehende Systeme.',
          'Wir gestalten Produktseiten und richten den Ablauf vom Warenkorb bis zur Bestätigung ein.',
          'Wir prüfen Mengen, Versandkosten, Zahlungsstatus und den Umgang mit einer Stornierung.',
          'Dein Team übt die Produktpflege und bearbeitet eine Bestellung. Wir klären, wer Updates und Betrieb übernimmt.',
        ],
      },
      project('Shops aus dem Portfolio von Abu Designs', 'Im Entwurf für die Modemarke führt der Weg vom Lookbook zur Grössenauswahl. Ausverkaufte Grössen bleiben sichtbar, lassen sich aber nicht in den Warenkorb legen.', 'mode-shop', 'Produktseite für Mode entdecken'),
      project('WeShop · Shop-Demo', 'Verfolge den Weg einer Bestellung von der gewählten Grösse bis zur Sendungsnummer und erfahre, welche Funktionen das Team im Hintergrund nutzt.', 'weshop', 'WeShop und die Verwaltung kennenlernen'),
      project('Ageba Press · Naturprodukte', 'Wie ein Shop für Naturprodukte aus Matrouh den Katalog, den Versand und die Rechnung im Kundenkonto verbindet.', 'naturprodukte', 'Ablauf bei Ageba Press ansehen'),
    ],
  }, {
    heading: 'Online shops for Swiss businesses',
    title: 'Online shops and custom ecommerce in Switzerland | ABUJA',
    homepageLink: 'Compare online shop options',
    enquiryTopic: 'Online shop',
    imageAlt: 'The House of R-Martin linen collection on a laptop',
    imageCaption: 'House of R-Martin · Abu Designs portfolio',
    description: 'Start with a ready-made WeShop storefront and admin area or commission a custom online shop. Compare the options and try the demo.',
    intro: 'WeShop comes with a working storefront and admin area. We set it up for your brand and catalogue. Need your own pricing rules or ordering process? We can extend WeShop or build a custom shop from scratch.',
    landing: {
      demo: { id: 'weshop', label: 'Try the WeShop demo' },
      cards: ['Set up WeShop', 'Extend WeShop', 'Build a custom shop'],
      benefitHeading: 'How your team runs WeShop',
      benefits: [
        ['Manage the catalogue', 'Import products from a CSV file, arrange them in collections and track stock by size or colour.'],
        ['Process orders', 'Check payment and shipping separately, leave internal notes and add a tracking number.'],
        ['After the sale', 'Handle returns and exchanges. Customers can check their order history in their account.'],
      ],
      steps: ['Check the range', 'Set up the shop', 'Test an order', 'Hand over'],
      cta: 'What would you like to sell online?',
      next: 'Tell us about one typical product, the size of your catalogue and how you ship today. We’ll check what WeShop already covers and what would need extra work.',
      projectName: 'House of R-Martin',
      guides: {
        heading: 'Choose a shop and plan your budget',
        text: 'Compare setup costs and running costs separately. Include the time your team spends updating products and shipping orders.',
        links: [
          { href: '/en/insights/ready-made-vs-custom-store/', label: 'Ready-made shop or custom development?' },
          { href: '/en/insights/online-store-cost-switzerland/', label: 'How much does an online shop cost in Switzerland?' },
          { href: '/en/insights/monthly-online-store-costs/', label: 'Plan for monthly running costs' },
          { href: '/en/insights/online-store-with-mobile-app/', label: 'When to add a mobile shopping app' },
        ],
      },
    },
    faqs: [
      { question: 'What can I try in the demo?', answer: 'Browse collections, open products, select a variant and check the basket. The admin area is for staff. You can explore the shop without placing an order.' },
      { question: 'Which payment and shipping providers can I use in Switzerland?', answer: 'Tell us your preferred providers, delivery regions and currency. Before quoting, we check which connections are available, what contracts you need and what would take additional work.' },
      { question: 'Can you transfer data from my current shop?', answer: 'We use an anonymised sample file to see how products, variants and images map to the new shop. We assess customer accounts, past orders and redirects separately.' },
      { question: 'Can I add a mobile app later?', answer: 'Yes. A mobile app can use the same interface to access products, stock and orders. We scope the design, development and release of the app separately.' },
    ],
    sections: [
      {
        heading: 'How much customisation do you need?',
        text: 'Follow an order from first click to dispatch. Which steps does your team handle manually today, and which should the shop take care of?',
        items: [
          'For a catalogue with product variants, a shopping basket and checkout. We tailor the design and navigation and set up the agreed payment and shipping options.',
          'Keep the existing shop and adapt individual steps. We can connect your stock system or add a product option specific to your range.',
          'If dealers have individual prices and orders need internal approval, for example, we can build both the ordering process and the admin area around your business.',
        ],
      },
      {
        heading: 'From catalogue to first order',
        text: 'We use one sample product to check how customers and staff see the same order.',
        items: [
          'We review variants, languages, CHF pricing, delivery areas and existing systems.',
          'We design product pages and set up the steps from basket to confirmation.',
          'We check quantities, delivery charges, payment status and what happens when an order is cancelled.',
          'Your team practises updating a product and handling an order. We agree who looks after updates and ongoing operations.',
        ],
      },
      project('Shops from the Abu Designs portfolio', 'The fashion shop design takes shoppers from a lookbook to selecting a size. Sold-out sizes stay visible but cannot be added to the basket.', 'mode-shop', 'Explore the fashion product page'),
      project('WeShop · Demo shop', 'Follow an order from size selection to tracking number and see which controls the team uses behind the scenes.', 'weshop', 'Explore WeShop and its admin features'),
      project('Ageba Press · Natural products', 'See how a natural products shop from Matrouh connects its catalogue and shipping process to invoices in customer accounts.', 'naturprodukte', 'Explore the Ageba Press workflow'),
    ],
  }, { file: 'r-martin.webp', width: 680, height: 453 }, ['rocket', 'layers', 'laptop']),
  service('app-development', 'app', 'app-entwicklung', 'app-development', {
    heading: 'Apps & Kundenportale',
    title: 'App-Entwicklung & Kundenportale für Schweizer KMU | ABUJA',
    homepageLink: 'Apps und Portale vergleichen',
    imageAlt: 'Startseite der TransPARA-Buchungsdemo mit einem Gleitschirm über Teneriffa',
    imageCaption: 'TransPARA · Shuttle-Buchungsdemo',
    description: 'ABUJA entwickelt individuelle Web-Apps, mobile Apps für iOS und Android und Kundenportale für Buchungen, Statusabfragen und eigene Abläufe.',
    intro: 'Überträgst du Buchungsanfragen aus E-Mails in eine Tabelle und bestätigst jeden Termin von Hand? Für Schweizer KMU entwickeln wir Kundenportale, Web-Apps und mobile Apps, die wiederkehrende Schritte automatisieren.',
    landing: {
      demo: { id: 'transpara', label: 'Buchungsdemo ausprobieren' },
      cards: ['Web-App & Kundenportal', 'Mobile App', 'Automatisierung'],
      benefits: [
        ["Weniger manuelle Rückfragen", "Deine Kundschaft kann Buchungen oder Status selbst abrufen."],
        ["Passende Zugriffsrechte", "Wir klären, wer welche Informationen sehen und bearbeiten darf."],
        ["Schrittweise Umsetzung", "Die erste Version konzentriert sich auf einen konkreten Ablauf."],
      ],
      steps: ["Bedarf klären", "Ablauf konzipieren", "Entwickeln & testen", "Einführen"],
      cta: 'Welcher Ablauf kostet dich heute Zeit?',
      next: 'Beschreibe den ersten und den letzten Schritt, die beteiligten Personen und die Systeme, die du schon nutzt. Ein Beispiel ohne Kundendaten genügt.',
      guides: {
        heading: 'Deine erste Version planen',
        links: [
          { href: '/wissen/web-app-entwicklung-kosten/', label: 'Kosten einer Web-App abschätzen' },
          { href: '/wissen/app-entwicklung-kosten-schweiz/', label: 'Eine mobile App in der Schweiz budgetieren' },
          { href: '/wissen/individualsoftware-kmu/', label: 'Wann sich Individualsoftware für KMU lohnt' },
        ],
      },
      projectName: "TransPARA",
    },
    faqs: [
      { question: "Brauche ich eine App oder ein Kundenportal?", answer: "Für gelegentliche Buchungen oder einen Dokumentenabruf genügt oft ein Portal im Browser. Wenn dein Team unterwegs täglich die Kamera nutzt oder ohne Netz arbeiten muss, prüfen wir eine mobile App." },
      { question: "Könnt ihr bestehende Systeme anbinden?", answer: "Wir klären früh, welche Schnittstellen vorhanden sind und welche Daten ausgetauscht werden sollen." },
      { question: "Können Kunden und Mitarbeitende unterschiedliche Ansichten sehen?", answer: "Ja. Wir planen Ansichten und Berechtigungen passend zu den Aufgaben der jeweiligen Rolle und testen sie vor der Übergabe." },
    ],
    sections: [
      {
        heading: 'Was du bekommst',
        text: 'Bei einer Reservation hat die Kundschaft eine andere Aufgabe als dein Team. Wir entwerfen beide Ansichten und legen fest, welche Schritte eine Person bestätigen muss.',
        items: [
          'Individuelle Web-Apps und Kundenportale, etwa für Buchungen, Dokumente oder Statusabfragen. Ein Portal kann einen geschützten Kundenbereich und eine Ansicht für dein Team enthalten.',
          'Massgeschneiderte Apps für iOS und Android. Wenn auch eine Web-App nötig ist, können beide dieselbe Datenbasis über ein gemeinsames Backend nutzen.',
          'Eine bestätigte Buchung kann eine Nachricht auslösen oder einen Eintrag in einem anderen System anlegen. Wir prüfen die Schnittstelle und planen, wie dein Team fehlgeschlagene Übertragungen erkennt.',
        ],
      },
      {
        heading: 'So entwickeln wir die erste Version',
        text: 'Wir gehen einen Vorgang mit Beispieldaten durch. Dabei prüfen wir auch, was passiert, wenn zwei Personen gleichzeitig den letzten Platz möchten.',
        items: [
          'Wir klären, wer anfragt, wer bestätigt und wer eine Reservation ändern darf.',
          'Du probierst die wichtigsten Schritte im Prototyp aus und entscheidest, was zur ersten Version gehört.',
          'Wir entwickeln die Ansichten und testen Zugriffsrechte, fehlende Angaben und ausgebuchte Termine.',
          'Dein Team prüft den Ablauf. Wir besprechen Betrieb, Updates und die nächsten Erweiterungen.',
        ],
      },
      project('Ein Prototyp zum Ausprobieren', 'In der Shuttle-Demo für Teneriffa kannst du einen einzelnen Platz oder eine Gruppenfahrt anfragen. Vergleiche die Angaben für beide Fälle. Die Demo reserviert keinen echten Platz.', 'transpara', 'Den Ablauf von TransPARA ansehen'),
    ],
  }, {
    heading: 'Apps & customer portals',
    title: 'App development & customer portals in Switzerland | ABUJA',
    homepageLink: 'Compare apps and portals',
    imageAlt: 'TransPARA booking demo homepage with a paraglider over Tenerife',
    imageCaption: 'TransPARA · Shuttle booking demo',
    description: 'ABUJA builds custom web apps, iOS and Android apps, and customer portals for bookings, status updates and the workflows your business needs.',
    intro: 'Copying booking requests from emails into a spreadsheet and confirming every appointment by hand? We build customer portals, web apps and mobile apps for Swiss businesses and automate routine steps.',
    landing: {
      demo: { id: 'transpara', label: 'Try the booking demo' },
      cards: ['Web app & customer portal', 'Mobile app', 'Automation'],
      benefits: [
        ["Fewer manual enquiries", "Customers can check bookings or progress themselves."],
        ["Appropriate access", "We agree who can view and edit each kind of information."],
        ["A focused first release", "The first version solves a defined workflow."],
      ],
      steps: ["Define the need", "Plan workflows", "Build & test", "Roll out"],
      cta: 'Which task takes up too much time?',
      next: 'Describe the first and last steps, who is involved and the systems you use today. One example without customer details is enough.',
      guides: {
        heading: 'Plan your first release',
        links: [
          { href: '/en/insights/web-app-development-costs/', label: 'Estimate web app development costs' },
          { href: '/en/insights/app-development-cost-switzerland/', label: 'Budget for a mobile app in Switzerland' },
          { href: '/en/insights/custom-software-for-smes/', label: 'When custom software makes sense for a small business' },
        ],
      },
      projectName: "TransPARA",
    },
    faqs: [
      { question: "Do I need an app or a customer portal?", answer: "A browser portal often works well for occasional bookings or downloading a document. If your team needs a camera every day in the field or works offline, we’ll look at a mobile app." },
      { question: "Can you connect to existing systems?", answer: "We review available interfaces early and agree what data needs to move between systems." },
      { question: "Can customers and staff see different views?", answer: "Yes. We plan views and permissions around each role and test them before handover." },
    ],
    sections: [
      {
        heading: 'What you get',
        text: 'Customers making a reservation have a different task from staff managing availability. We design both views and agree which steps need a person’s approval.',
        items: [
          'Custom web apps and customer portals for tasks such as bookings, document access or status updates. A portal can include a secure customer area and a view for your team.',
          'Tailored iOS and Android apps. If you also need a web app, both can use the same data through a shared backend.',
          'Confirming a booking can send a message or create a record in another system. We check the available interface and plan how staff will spot failed transfers.',
        ],
      },
      {
        heading: 'How we build the first version',
        text: 'We walk through a request with sample data, including what happens if two people try to reserve the last place at once.',
        items: [
          'We identify who requests a booking, who confirms it and who can change it.',
          'Try the key steps in a prototype and choose what belongs in the first release.',
          'We build each view and test permissions, missing information and fully booked dates.',
          'Your team checks the workflow. We agree who manages the service, updates and future changes.',
        ],
      },
      project('A prototype you can try', 'In the Tenerife shuttle demo you can request a single seat or a group ride. Compare the details needed for each. The demo does not reserve a real seat.', 'transpara', 'Explore the TransPARA workflow'),
    ],
  }, { file: 'transpara-desktop.webp', width: 1440, height: 850 }, ['monitor', 'laptop', 'shield-check'], { mobile: 'assets/imgs/work/transpara-booking.webp' }),
  service('ux-ui-design', 'design', 'ux-ui-design', 'ux-ui-design', {
    heading: 'UX/UI-Design & Prototypen',
    title: 'UX/UI-Design & Prototypen für Schweizer KMU | ABUJA',
    homepageLink: 'Prototypen kennenlernen',
    imageAlt: 'StyleIQ auf einem Smartphone mit Vorschlägen für Outfits',
    imageCaption: 'StyleIQ · Portfolio von Abu Designs',
    description: 'Prüfe den Ablauf deiner Website, App oder deines Portals mit einem klickbaren Prototyp und übergib abgestimmte Entwürfe an die Entwicklung.',
    intro: 'Finden Gäste den nächsten freien Termin? Können sie eine falsche Auswahl korrigieren? Wir gestalten klickbare Prototypen für Websites, Shops und Apps, damit du solche Fragen vor der Entwicklung mit deiner Kundschaft testen kannst.',
    landing: {
      cards: ["UX-Konzeption", "UI-Design", "Klickbarer Prototyp"],
      benefits: [
        ["Fokus auf echte Aufgaben", "Wir beginnen mit den Schritten, die für deine Kundschaft oder dein Team zählen."],
        ["Klarere Entscheidungen", "Wichtige Ansichten und Zustände werden früh sichtbar."],
        ["Früh testbar", "Du kannst Rückmeldungen sammeln, bevor du in Entwicklung investierst."],
      ],
      steps: ["Analysieren", "Abläufe skizzieren", "Ansichten gestalten", "Mit Nutzenden testen"],
      cta: 'Welchen Schritt möchtest du testen?',
      next: 'Beschreibe eine Aufgabe und die Stelle, an der deine Kundschaft heute hängen bleibt. Ein Link oder eine Skizze hilft beim Einstieg.',
      guides: {
        heading: 'Vom Prototyp zur Umsetzung',
        links: [
          { href: '/praxis/transpara/', label: 'Eine Shuttle-Anfrage im Prototyp nachvollziehen' },
          { href: '/wissen/web-app-entwicklung-kosten/', label: 'Die Entwicklung einer Web-App budgetieren' },
          { href: '/leistungen/app-entwicklung/', label: 'Eine App oder ein Kundenportal entwickeln lassen' },
        ],
      },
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
        text: 'Bei einer Reservation skizzieren wir zuerst den Weg vom Datum bis zur Bestätigung. Dann spielen wir eine Änderung durch. Was bleibt erhalten, wenn der gewählte Termin plötzlich belegt ist? Nach dem Test halten wir Anpassungen und offene Fragen für die Entwicklung fest.',
      },
      project('Designstudie aus dem Portfolio von Abu Designs', 'Wie finden neue und bestehende Nutzerinnen und Nutzer den richtigen Einstieg in eine Garderoben-App? Die Studie zeigt verschiedene Ansichten für die Anmeldung.', 'styleiq', 'Die StyleIQ-Designstudie ansehen'),
    ],
  }, {
    heading: 'UX/UI design & prototypes',
    title: 'UX/UI design & prototypes for Swiss businesses | ABUJA',
    homepageLink: 'Explore prototyping',
    imageAlt: 'StyleIQ on a phone with outfit suggestions',
    imageCaption: 'StyleIQ · Abu Designs portfolio',
    description: 'Try a website, app or portal flow in a clickable prototype, refine it with feedback and hand agreed designs over to development.',
    intro: 'Can guests find the next available date? Can they correct a mistake? We design clickable prototypes for websites, shops and apps so you can test these questions with customers before development.',
    landing: {
      cards: ["UX planning", "UI design", "Clickable prototype"],
      benefits: [
        ["Real tasks first", "We start with the steps that matter to customers or your team."],
        ["Clearer decisions", "See the key screens and states early."],
        ["Testable from the start", "Get feedback before investing in development."],
      ],
      steps: ["Analyse", "Sketch workflows", "Design screens", "Test with users"],
      cta: 'Which step would you like to test?',
      next: 'Tell us what customers want to do and where they get stuck. A link or rough sketch helps us get started.',
      guides: {
        heading: 'From prototype to development',
        links: [
          { href: '/en/work/transpara/', label: 'Follow a shuttle request through a prototype' },
          { href: '/en/insights/web-app-development-costs/', label: 'Plan a web app budget' },
          { href: '/en/services/app-development/', label: 'Build an app or customer portal' },
        ],
      },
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
        text: 'For a reservation we map the steps from choosing a date to confirmation. Then we change one detail. What happens to the information already entered if the slot becomes unavailable? After testing we record the revisions and open questions for developers.',
      },
      project('Design study from the Abu Designs portfolio', 'How do new and returning users find their way into a wardrobe app? Compare the mobile sign-in screens in this design study.', 'styleiq', 'Explore the StyleIQ design study'),
    ],
  }, { file: 'styleiq.webp', width: 680, height: 453 }, ['layers', 'pen', 'mouse']),
];

export const webDevelopment = services.find(({ id }) => id === 'web-development');
