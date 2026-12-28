import { automation } from './automation.mjs';
import { prices } from './prices.mjs';
import { developmentPricing } from './development-pricing.mjs';
import { designPricing } from './design-pricing.mjs';
import { websiteMaintenance, websitePrice } from './website-pricing.mjs';

const project = (heading, text, id, label) => ({ heading, text, id, label });
const recz = { image: '/assets/imgs/work/recz-search.webp', imageWidth: 1440, imageHeight: 900 };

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
  automation,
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
      { question: 'Was kostet ein Markenauftritt?', answer: `Wir erstellen eine individuelle Offerte. Für Logo, Farben und Schriften berechnen wir einen einmaligen Preis. Vorlagen, laufende Kampagnen und Werbebudget weisen wir bei Bedarf getrennt aus.` },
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
      { id: 'alpine-brand', label: 'Fallstudie ansehen', heading: 'Gestaltungsbeispiel', text: 'Auf der Broschüre ist Platz für ein Foto, auf der runden Trinkflasche ist der Platz begrenzt. Das illustrative Konzept zeigt, wie eine einfache Bergsilhouette die Teile einer Serie verbindet.' },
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
      { question: 'How much does branding cost?', answer: `We quote each project individually. The one-off fee covers the logo, colour palette and typography. We list templates, ongoing campaigns and ad spend separately if you need them.` },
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
      { id: 'alpine-brand', label: 'View case study', heading: 'Design example', text: 'A brochure has space for a photograph. A cycling bottle has a narrow, curved surface. This illustrative concept uses a simple mountain silhouette to tie the range together.' },
    ],
  }, { file: 'branding-concept.webp', width: 1200, height: 800 }, ['compass', 'pen', 'chat-round-line']),
  service('web-development', 'web', 'webentwicklung', 'web-development', {
    heading: 'Websites für Schweizer KMU.',
    title: 'Website erstellen lassen in der Schweiz · Webdesign für KMU | ABUJA',
    homepageLink: 'Webdesign für KMU ansehen',
    enquiryTopic: 'Neue Website',
    description: `Firmenwebsite für Schweizer KMU ab ${websitePrice}. Bis zu fünf Seiten in einer Sprache, mit Kontaktformular, Hosting und Geschäfts-E-Mail im ersten Jahr.`,
    intro: 'Wir gestalten und entwickeln Websites, auf denen deine Kundschaft schnell das passende Angebot findet und dich direkt kontaktieren kann.',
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
      { question: "Wie viel kostet eine Website?", answer: `Eine Firmenwebsite mit bis zu fünf Seiten in einer Sprache beginnt bei ${websitePrice}. Du lieferst Texte und Bilder. Hosting und Geschäfts-E-Mail sind im ersten Jahr inbegriffen.` },
      { question: "Was umfasst die Website-Wartung?", answer: `${websiteMaintenance.de.rate}. ${websiteMaintenance.de.scope} ${websiteMaintenance.de.extra}` },
      { question: "Was zahle ich über zwei Jahre?", answer: "Vor dem Auftrag siehst du in der Offerte den einmaligen Preis und die Kosten für das zweite Jahr. Domain, Lizenzen und eine optionale Website-Wartung weisen wir bei Bedarf separat aus." },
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
        websitePrice: true,
        text: 'Für einen kleinen Betrieb reichen oft fünf Seiten. Ein Beispiel dafür sind Startseite, Leistungen, Referenzen, Über uns und Kontakt.',
        links: [
          { href: '/wissen/website-kosten-kmu-schweiz/', label: 'Website-Kosten in der Schweiz vergleichen' },
          { href: '/wissen/webdesign-offerten-vergleichen/', label: 'Zwei Offerten über 24 Monate vergleichen' },
          { href: '/wissen/entwickler-zug-finden/', label: 'Entwickler in Zug auswählen' },
          { href: '/webagentur-zug/', label: 'Mit unserem Studio in Steinhausen planen' },
          { href: '/wissen/von-wix-zur-individuellen-website/', label: 'Den Wechsel von Wix vorbereiten' },
        ],
      },
      {
        heading: 'Referenzen',
        references: [
          {
            id: 'rail-cycles', name: 'RAIL Cycles',
            ...referenceImages.rail, imageAlt: 'Startseite von RAIL Cycles mit einem handgefertigten Stahlvelo',
            text: 'Zweisprachige Website für eine Velowerkstatt. Vier Modelle haben eigene Detailseiten mit direkter Anfrage beim Rahmenbauer.',
          },
          {
            id: 'transpara', name: 'TransPARA',
            ...referenceImages.transpara, imageAlt: 'Startseite der TransPARA-Demo mit einem Gleitschirm über Teneriffa',
            text: 'Buchungsdemo für einen Shuttle auf Teneriffa. Reisende wählen ein Datum sowie einzelne Plätze oder das ganze Fahrzeug.',
          },
          {
            id: 'physio', name: 'Evi Winkler',
            ...referenceImages.evi, imageAlt: 'Startseite der Praxiswebsite mit Blick in einen Behandlungsraum',
            text: 'Praxiswebsite mit klaren Einstiegen für Physiotherapie, Beckenboden und Yoga. Die Kontaktdaten sind am Handy schnell erreichbar.',
          },
          {
            id: 'recz', name: 'RECZ Search',
            ...recz, imageAlt: 'RECZ Search im Browser mit Suchfeld, Vorschlägen und letzten Suchen',
            text: 'Eine englischsprachige Suchoberfläche aus dem Portfolio von Abu Designs.',
          },
        ],
      },
    ],
  }, {
    heading: 'Websites for Swiss small businesses.',
    title: 'Web design & custom development for Swiss SMEs | ABUJA',
    homepageLink: 'Explore small-business web design',
    enquiryTopic: 'New website',
    description: `Business websites for Swiss SMEs from ${websitePrice}. Up to five pages in one language, with a contact form and a year of hosting and business email.`,
    intro: 'We design and build websites that explain your services and make it easy for customers to get in touch.',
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
      { question: "How much does a website cost?", answer: `A business website with up to five pages in one language starts at ${websitePrice}. You supply the text and images. Hosting and business email are included for the first year.` },
      { question: "What does website maintenance cover?", answer: `${websiteMaintenance.en.rate}. ${websiteMaintenance.en.scope} ${websiteMaintenance.en.extra}` },
      { question: "What will I pay over two years?", answer: "Before you commit, your quote shows the one-off cost and the cost for year two. We list any domain fees, licences and optional website maintenance separately." },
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
        websitePrice: true,
        text: 'Five pages are often enough for a small business. A typical site includes Home, Services, Projects, About and Contact.',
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
            id: 'rail-cycles', name: 'RAIL Cycles',
            ...referenceImages.rail, imageAlt: 'RAIL Cycles homepage featuring a handmade steel bicycle',
            text: 'A bilingual website for a bicycle workshop. Each of the four model pages offers a direct way to contact the framebuilder.',
          },
          {
            id: 'transpara', name: 'TransPARA',
            ...referenceImages.transpara, imageAlt: 'TransPARA demo homepage with a paraglider over Tenerife',
            text: 'A booking demo for a shuttle in Tenerife. Travellers can choose a date and select individual seats or the whole vehicle.',
          },
          {
            id: 'physio', name: 'Evi Winkler',
            ...referenceImages.evi, imageAlt: 'Clinic homepage showing a treatment room',
            text: 'A clinic website with clear paths to physiotherapy, pelvic health and yoga. Contact details are easy to find on a phone.',
          },
          {
            id: 'recz', name: 'RECZ Search',
            ...recz, imageAlt: 'RECZ Search in a browser with suggested prompts and recent searches',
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
    description: 'Vergleiche WooCommerce auf WordPress mit einem individuell entwickelten Onlineshop. Sieh dir die Einstiegspreise an und teste die Shop-Demo.',
    intro: 'Wir richten deinen Shop mit WooCommerce auf WordPress ein oder entwickeln einen individuellen Shop für dein Sortiment und deine Bestellabläufe.',
    landing: {
      pricing: developmentPricing('ecommerce', 'de'),
      demo: { id: 'mode-shop', label: 'Shop-Demo von House of R-Martin öffnen' },
      cards: ['WooCommerce auf WordPress', 'Individueller Shop', 'Anbindungen'],
      benefitHeading: 'So arbeitet dein Team mit WeShop',
      benefits: [
        ['Sortiment pflegen', 'Importiere Produkte per CSV, ordne sie Kollektionen zu und verwalte den Bestand pro Grösse oder Farbe.'],
        ['Bestellungen bearbeiten', 'Prüfe Zahlung und Versand getrennt, hinterlege interne Notizen und ergänze die Sendungsnummer.'],
        ['Nach dem Kauf', 'Bearbeite Retouren und Umtausch. Deine Kundschaft kann im eigenen Konto den Bestellverlauf einsehen.'],
      ],
      steps: ['Sortiment prüfen', 'Shop einrichten', 'Testbestellung', 'Übergeben'],
      cta: 'Was möchtest du online verkaufen?',
      next: 'Nenne uns ein typisches Produkt, die Anzahl deiner Artikel und wie du heute versendest. Wir prüfen, ob WooCommerce oder ein individueller Shop besser passt.',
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
      { question: 'Was kostet ein Onlineshop bei ABUJA?', answer: `Ein WooCommerce-Shop mit bestehendem Theme startet bei ${prices.wooCommerce}, ein individueller Onlineshop bei ${prices.customShop}. Für die Offerte brauchen wir die Produktanzahl, Zahlungsarten und ein Versandbeispiel. Kassenanbindung und laufende Gebühren weisen wir separat aus.` },
      { question: 'Wie viel kostet die Wartung meines Onlineshops?', answer: 'Wir kalkulieren die Wartung nach den vereinbarten Aufgaben. Dazu können Shop-Updates, Testbestellungen mit Zahlung und Versand oder die Prüfung der Lageranbindung gehören. Umfang und Häufigkeit bestimmen den Preis.' },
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
          'Wir gestalten den Shop für deine Produkte und entwickeln den Bestellablauf nach deinen Vorgaben. Je nach Bedarf nutzen wir WeShop als Basis.',
          'Für beide Varianten prüfen wir, wie sich Kasse oder Lager anbinden lassen. Den Aufwand dafür weisen wir separat aus.',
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
      project('House of R-Martin', 'Vom Leinenhemd im Lookbook bis zum Versand. Im Shop wählst du die Grösse, das Team prüft den Bestand und bearbeitet die Bestellung in WeShop.', 'mode-shop', 'Shop und Bestellablauf ansehen'),
      project('Ageba Press · Webshop und App', 'Olivenöl, Datteln und Naturseifen aus Matrouh. Entdecke das Sortiment im Webshop und in der mobilen App.', 'naturprodukte', 'Webshop und App ansehen'),
    ],
  }, {
    heading: 'Online shops for Swiss businesses',
    title: 'Online shops and custom ecommerce in Switzerland | ABUJA',
    homepageLink: 'Compare online shop options',
    enquiryTopic: 'Online shop',
    imageAlt: 'The House of R-Martin linen collection on a laptop',
    imageCaption: 'House of R-Martin · Abu Designs portfolio',
    description: 'Compare WooCommerce on WordPress with a custom online store. See starting prices for both options and try the shop demo.',
    intro: 'We set up WooCommerce on WordPress or build a custom online store around your products and the way you handle orders.',
    landing: {
      pricing: developmentPricing('ecommerce', 'en'),
      demo: { id: 'mode-shop', label: 'Try the House of R-Martin demo' },
      cards: ['WooCommerce on WordPress', 'Custom online store', 'Integrations'],
      benefitHeading: 'How your team runs WeShop',
      benefits: [
        ['Manage the catalogue', 'Import products from a CSV file, arrange them in collections and track stock by size or colour.'],
        ['Process orders', 'Check payment and shipping separately, leave internal notes and add a tracking number.'],
        ['After the sale', 'Handle returns and exchanges. Customers can check their order history in their account.'],
      ],
      steps: ['Check the range', 'Set up the shop', 'Test an order', 'Hand over'],
      cta: 'What would you like to sell online?',
      next: 'Tell us about one typical product, the size of your catalogue and how you ship today. We’ll help you decide between WooCommerce and a custom build.',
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
      { question: 'How much does an online shop cost at ABUJA?', answer: `A WooCommerce shop using an existing theme starts at ${prices.wooCommerce}. A custom shop starts at ${prices.customShop}. For a quote, tell us how many products you sell, how customers pay and how you ship an order. We list till integration and recurring fees separately.` },
      { question: 'How much does online shop maintenance cost?', answer: 'We quote based on the tasks you need and how often you need them. Examples include shop updates, test orders covering payment and shipping, and inventory sync checks.' },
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
          'We design the storefront and develop an ordering process for your products. Where it fits, we use WeShop as a starting point.',
          'For either store, we check how to connect your till or inventory system and quote for that work separately.',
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
      project('House of R-Martin', 'Choose a linen shirt from the lookbook and select a size. See how the team uses WeShop to manage stock, dispatch and returns.', 'mode-shop', 'Explore the store and order process'),
      project('Ageba Press · Website and app', 'Olive oil, dates and natural soaps from Matrouh. See how customers browse the same product range on the website and in the mobile app.', 'naturprodukte', 'Explore the website and app'),
    ],
  }, { file: 'r-martin.webp', width: 680, height: 453 }, ['rocket', 'layers', 'laptop']),
  service('app-development', 'app', 'app-entwicklung', 'app-development', {
    heading: 'App-Entwicklung in der Schweiz.',
    title: 'App-Entwicklung in der Schweiz · iOS und Android | ABUJA',
    homepageLink: 'Mobile App-Entwicklung ansehen',
    enquiryTopic: 'App',
    imageAlt: 'StyleIQ auf einem Smartphone mit Outfit-Vorschlägen',
    description: 'ABUJA entwickelt mobile Apps für iOS und Android für Schweizer KMU. Von UX und Prototyp über die Entwicklung bis zur Vorbereitung des Launchs.',
    intro: 'Mobile Apps für iOS und Android. Wir gestalten und entwickeln für Schweizer KMU, mit UX von Anfang an.',
    landing: {
      pricing: developmentPricing('app-development', 'de'),
      cards: ['iOS', 'Android', 'iOS und Android', 'Noch offen'],
    },
    faqs: [
      { question: 'Brauche ich iOS und Android von Anfang an?', answer: 'Nicht immer. Wir klären, welche Geräte deine Zielgruppe nutzt und ob der Start mit einer Plattform sinnvoll ist.' },
      { question: 'Was kostet es, eine App entwickeln zu lassen?', answer: `ABUJA entwickelt eine einfache App für iOS oder Android ab ${prices.mobileApp}. Eine zweite Plattform, Benutzerkonten oder ein eigenes Backend kalkulieren wir separat. App-Store-Gebühren kommen hinzu.` },
      { question: 'Was kostet die Wartung meiner mobilen App?', answer: 'Wir vereinbaren mit dir, welche Geräte und Betriebssysteme wir testen, welche Fehler wir beheben und ob wir Store-Updates übernehmen. Den Preis berechnen wir nach dem Aufwand für diese Aufgaben.' },
      { question: 'Brauche ich eine App oder ein Kundenportal?', answer: 'Für gelegentliche Buchungen oder einen Dokumentenabruf genügt oft ein Portal im Browser. Wenn dein Team unterwegs täglich die Kamera nutzt oder ohne Netz arbeiten muss, prüfen wir eine mobile App.' },
    ],
  }, {
    heading: 'Mobile app development in Switzerland.',
    title: 'Mobile app development in Switzerland · iOS and Android | ABUJA',
    homepageLink: 'Explore mobile app development',
    enquiryTopic: 'App',
    imageAlt: 'StyleIQ on a smartphone with outfit suggestions',
    description: 'ABUJA designs and builds iOS and Android apps for Swiss SMEs, from UX and prototyping to development and launch preparation.',
    intro: 'Mobile apps for iOS and Android. We design and build for Swiss small businesses, with UX from the start.',
    landing: {
      pricing: developmentPricing('app-development', 'en'),
      cards: ['iOS', 'Android', 'iOS and Android', 'Not sure yet'],
    },
    faqs: [
      { question: 'Do I need iOS and Android from day one?', answer: 'Not always. We look at the devices your audience uses and whether a single platform suits the first release.' },
      { question: 'What does it cost to have an app built?', answer: `At ABUJA, a simple iOS or Android app starts at ${prices.mobileApp}. We quote separately for a second platform, user accounts or a custom backend. App store fees are additional.` },
      { question: 'How much does mobile app maintenance cost?', answer: 'We agree which devices and operating systems to test, which issues to fix and whether to handle app store updates. We quote based on the work those tasks require.' },
      { question: 'Do I need an app or a customer portal?', answer: 'A browser portal often works well for occasional bookings or downloading a document. If your team needs a camera every day in the field or works offline, we will look at a mobile app.' },
    ],
  }, { file: 'styleiq.webp', width: 680, height: 453 }),
  service('web-apps', 'portal', 'web-apps-kundenportale', 'web-apps-customer-portals', {
    heading: 'Web-App-Entwicklung für Schweizer KMU.',
    title: 'Web-App-Entwicklung & Kundenportale in der Schweiz | ABUJA',
    homepageLink: 'Web-Apps & Kundenportale ansehen',
    enquiryTopic: 'Web-App & Kundenportal',
    landing: {
      pricing: developmentPricing('web-apps', 'de'),
      cards: ['Buchung', 'Kundenportal', 'Interner Ablauf', 'Noch offen'],
    },
    description: 'ABUJA entwickelt Web-Apps und Kundenportale für Schweizer KMU: Buchungen, Dokumente und interne Abläufe direkt im Browser.',
    intro: 'Buchungen, Dokumente und interne Abläufe an einem Ort. Wir entwickeln Web-Apps und Kundenportale, die auf dem Handy und am Computer direkt im Browser funktionieren.',
    faqs: [
      { question: 'Brauche ich eine Web-App oder eine normale Website?', answer: 'Eine Website stellt dein Angebot vor. Eine Web-App hilft Menschen, eine Aufgabe zu erledigen, etwa einen Termin zu buchen oder ein Dokument im persönlichen Bereich abzurufen.' },
      { question: 'Wie plant ihr Login und Berechtigungen?', answer: 'Wir definieren vor der Entwicklung, wer welche Daten sehen und ändern darf. Diese Rollen testen wir mit typischen Aufgaben für Kunden und Mitarbeitende.' },
      { question: 'Kann ich vorhandene Systeme anbinden?', answer: 'Wir prüfen, ob dein Kalender, CRM oder ein anderes System eine geeignete Schnittstelle anbietet. Danach legen wir fest, welche Daten übertragen werden und was bei Fehlern passiert.' },
      { question: 'Wie kalkuliert ihr die Wartung einer Web-App?', answer: 'Für Kundenportale und Unternehmensanwendungen legen wir die Aufgaben gemeinsam fest, etwa Schnittstellen prüfen, Updates einspielen oder Fehler beheben. Der Preis richtet sich nach Aufwand und gewünschter Reaktionszeit.' },
      { question: 'Was kosten eine Web-App und ein Kundenportal?', answer: `Eine Web-App mit einem einfachen Ablauf gibt es ab ${prices.webApp}. Ein Kundenportal mit Login und Auftragsstatus aus einer Datenquelle gibt es ab ${prices.portal}. Zusätzliche Rollen und Schnittstellen kalkulieren wir separat.` },
    ],
  }, {
    heading: 'Web app development for Swiss SMEs.',
    title: 'Web App Development & Customer Portals in Switzerland | ABUJA',
    homepageLink: 'Explore web apps & customer portals',
    enquiryTopic: 'Web app & customer portal',
    landing: {
      pricing: developmentPricing('web-apps', 'en'),
      cards: ['Bookings', 'Customer portal', 'Internal workflow', 'Not sure yet'],
    },
    description: 'ABUJA builds custom web apps and customer portals for Swiss SMEs. Run bookings, document access and internal workflows in the browser.',
    intro: 'Bookings, documents and day-to-day workflows in one place. We build web apps and customer portals that work in the browser on phones and computers.',
    faqs: [
      { question: 'Do I need a web app or a regular website?', answer: 'A website explains what you offer. A web app lets people do something, such as book a slot or retrieve a document from their personal account.' },
      { question: 'How do you plan sign-in and permissions?', answer: 'We agree who can view and change which information before building, then test those roles against typical customer and staff tasks.' },
      { question: 'Can you connect our existing systems?', answer: 'We check whether your calendar, CRM or other tools offer a suitable integration. Then we agree what data moves and how failures are handled.' },
      { question: 'How do you price web app maintenance?', answer: 'For customer portals and enterprise web apps, we agree on tasks such as checking integrations, applying updates and fixing issues. We quote based on the work involved and the response time you need.' },
      { question: 'How much does a web app or customer portal cost?', answer: `A web app with one simple workflow starts at ${prices.webApp}. A customer portal with sign-in and order tracking from one data source starts at ${prices.portal}. We quote separately for additional roles and integrations.` },
    ],
  }, { file: 'transpara-desktop.webp', width: 1440, height: 850 }),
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
      pricing: designPricing('de'),
      guides: {
        heading: 'Vom Prototyp zur Umsetzung',
        links: [
          { href: '/wissen/ux-ui-design-kosten-schweiz/', label: 'UX/UI-Preise in der Schweiz vergleichen' },
          { href: '/praxis/transpara/', label: 'Eine Shuttle-Anfrage im Prototyp nachvollziehen' },
          { href: '/wissen/web-app-entwicklung-kosten/', label: 'Die Entwicklung einer Web-App budgetieren' },
          { href: '/leistungen/web-apps-kundenportale/', label: 'Ein Kundenportal entwickeln lassen' },
        ],
      },
      projectName: "StyleIQ",
    },
    faqs: [
      { question: 'Was kostet UX/UI-Design bei ABUJA?', answer: `Ein UX-Audit kostet ab ${prices.audit}. Das Design einer Landingpage beginnt bei ${prices.landingDesign}, das einer Website mit bis zu fünf Seiten bei ${prices.websiteDesign}. Für eine mobile App mit bis zu zehn Ansichten startet das Design bei ${prices.mobileDesign}, für ein Dashboard oder eine Web-App bei ${prices.dashboardDesign}. Die Entwicklung berechnen wir separat.` },
      { question: "Kann ich nur ein UX-Audit buchen?", answer: "Ja. Schick uns einen Link und beschreibe eine Aufgabe, etwa einen Einkauf. Wir prüfen den Ablauf, zeigen dir die Hürden und empfehlen, was du zuerst ändern solltest." },
      { question: "Was kostet ein Prototyp?", answer: "Wir schätzen zuerst einen konkreten Ablauf, etwa die Buchung eines Termins. Die Zahl der Ansichten und die gewünschten Nutzertests bestimmen den Preis. Die Entwicklung kalkulieren wir getrennt." },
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
      pricing: designPricing('en'),
      guides: {
        heading: 'From prototype to development',
        links: [
          { href: '/en/insights/ux-ui-design-costs-switzerland/', label: 'Compare Swiss UX/UI design prices' },
          { href: '/en/work/transpara/', label: 'Follow a shuttle request through a prototype' },
          { href: '/en/insights/web-app-development-costs/', label: 'Plan a web app budget' },
          { href: '/en/services/web-apps-customer-portals/', label: 'Build a customer portal' },
        ],
      },
      projectName: "StyleIQ",
    },
    faqs: [
      { question: 'How much does UX/UI design cost at ABUJA?', answer: `A UX audit starts at ${prices.audit}. Design starts at ${prices.landingDesign} for a landing page, ${prices.websiteDesign} for a website with up to five pages, ${prices.mobileDesign} for a mobile app with up to ten screens and ${prices.dashboardDesign} for a dashboard or web app. We quote development separately.` },
      { question: "Can I book a UX audit on its own?", answer: "Yes. Send us a link and describe one task, such as completing a purchase. We review the steps, identify obstacles and recommend what to change first." },
      { question: "How do you price a prototype?", answer: "We start with one task, such as booking an appointment. The number of screens and the user tests you need determine the price. We quote development separately." },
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
