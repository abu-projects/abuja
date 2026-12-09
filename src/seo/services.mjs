const project = (heading, text, href, label) => ({ heading, text, links: [{ href, label }] });

function service(id, card, deSlug, enSlug, de, en, image) {
  const shared = image && { image: `/assets/imgs/work/${image.file}`, imageWidth: image.width, imageHeight: image.height };
  return {
    id, card, type: 'service',
    de: { path: `/leistungen/${deSlug}/`, ...shared, ...de },
    en: { path: `/en/services/${enSlug}/`, ...shared, ...en },
  };
}

export const services = [
  service('branding-marketing', 'brand', 'marketing-branding', 'branding-marketing', {
    heading: 'Marketing & Branding',
    title: 'Marketing & Branding für KMU | ABUJA',
    description: 'Schärfe deine Positionierung, entwickle eine klare Markenbotschaft und bringe einen einheitlichen Auftritt in deine Website und Kommunikation.',
    intro: 'Wenn du ein Unternehmen gründest, ein neues Angebot lancierst oder dein Betrieb sich weiterentwickelt hat, muss dein Auftritt erklären, wofür du heute stehst. Wir helfen dir, dein Angebot so zu beschreiben und zu gestalten, dass die richtige Kundschaft es wiedererkennt.',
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
    ],
  }, {
    heading: 'Marketing & branding',
    title: 'Marketing & Branding for Swiss SMEs | ABUJA',
    description: 'Define your positioning, write a clear brand message and build a consistent visual identity for your website and communications.',
    intro: 'When you start a business, launch a new offer or outgrow your current identity, customers need to understand what you stand for today. We help you explain and present your offer in a way the right customers will recognise.',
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
    ],
  }),
  service('web-development', 'web', 'webentwicklung', 'web-development', {
    heading: 'Websites',
    title: 'Webentwicklung für Schweizer KMU | ABUJA',
    imageAlt: 'Startseite von RAIL Cycles mit einem handgefertigten Stahlvelo',
    imageCaption: 'RAIL Cycles · Zweisprachige Website',
    description: 'ABUJA entwickelt mobile, selbst pflegbare Websites für Schweizer KMU, von der Landingpage bis zum mehrsprachigen Firmenauftritt.',
    intro: 'Deine Kundschaft soll am Handy schnell verstehen, was du anbietest und wie sie dich erreicht. Wir entwickeln Websites für Schweizer KMU und erneuern bestehende Auftritte, die unübersichtlich oder im Alltag schwer zu pflegen sind.',
    sections: [
      {
        heading: 'Was du bekommst',
        text: 'Du kannst mit einer Landingpage starten oder einen mehrsprachigen Firmenauftritt mit eigenen Seiten für deine Leistungen planen.',
        items: [
          'Eine Seitenstruktur, die von deinem Angebot zur passenden Information, Anfrage oder Terminbuchung führt.',
          'Ein responsives Design und bei Bedarf ein Redaktionssystem wie WordPress, damit dein Team Texte, Bilder und Seiten pflegen kann.',
          'Eine Übergabe, bei der wir dir zeigen, wie du die vereinbarten Inhalte und Einstellungen bearbeitest.',
        ],
      },
      {
        heading: 'Vom Seitenplan zum Launch',
        text: 'Wir klären Ziele, Sprachen und Funktionen und vereinbaren, wer Texte und Fotos liefert. Bei einem Relaunch prüfen wir, welche Inhalte wir übernehmen und welche alten Adressen eine Weiterleitung brauchen. Vor dem Start testen wir mit dir die wichtigsten Seiten und Kontaktwege auf Desktop und Mobilgeräten.',
      },
      project('Beispiel aus unserer Arbeit', 'Die zweisprachige Website von RAIL Cycles stellt vier Velomodelle und die Werkstatt vor. Die Modellseiten zeigen Details und führen zur direkten Anfrage beim Rahmenbauer.', '/#rail', 'RAIL Cycles im ABUJA-Portfolio'),
    ],
  }, {
    heading: 'Websites',
    title: 'Website Development for Swiss SMEs | ABUJA',
    imageAlt: 'RAIL Cycles homepage featuring a handmade steel bicycle',
    imageCaption: 'RAIL Cycles · Bilingual website',
    description: 'ABUJA builds mobile-friendly websites for Swiss small businesses, from focused landing pages to editable, multilingual company sites.',
    intro: 'Customers should be able to understand your offer on a phone and see how to reach you. We build websites for Swiss small businesses and rebuild sites that are difficult to navigate or keep up to date.',
    sections: [
      {
        heading: 'What you get',
        text: 'Start with a focused landing page or plan a multilingual company website with dedicated pages for your services.',
        items: [
          'A site structure that takes visitors from your offer to the information, enquiry form or appointment they need.',
          'A responsive design and, where needed, an editing system such as WordPress so your team can update text, images and pages.',
          'A handover that shows you how to edit the agreed content and settings.',
        ],
      },
      {
        heading: 'From page plan to launch',
        text: 'We agree goals, languages and features, and decide who supplies copy and photography. For a rebuild, we review which content to carry over and which old addresses need redirects. Before launch, we review key pages and contact paths with you on desktop and mobile.',
      },
      project('Example from our work', 'The bilingual RAIL Cycles website introduces four bicycle models and the workshop. The model pages show frame details and give riders a direct way to enquire about a build.', '/en.html#rail', 'RAIL Cycles in the ABUJA portfolio'),
    ],
  }, { file: 'rail-screen.webp', width: 1300, height: 573 }),
  service('ecommerce', 'shop', 'onlineshop', 'ecommerce', {
    heading: 'Onlineshops',
    title: 'Onlineshop erstellen lassen | ABUJA',
    imageAlt: 'Der Modeshop House of R-Martin auf einem Laptop',
    imageCaption: 'House of R-Martin · Portfolio von Abu Designs',
    description: 'Vom kleinen Onlineshop bis zur individuellen E-Commerce-Lösung mit Webshop und mobiler App auf gemeinsamer Datenbasis.',
    intro: 'Du willst mit wenigen Artikeln online starten oder brauchst einen Shop, der zu deinen eigenen Abläufen passt. Wir entwickeln kleine Onlineshops, individuelle Shops und komplette Lösungen mit Webshop und mobiler App.',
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
      project('Ein Blick ins Portfolio', 'House of R-Martin ist ein Onlineshop für eine Modemarke aus dem Portfolio von Abu Designs.', '/#house-of-r-martin', 'House of R-Martin ansehen'),
    ],
  }, {
    heading: 'Online shops',
    title: 'Online Shop & Custom Ecommerce Development | ABUJA',
    imageAlt: 'House of R-Martin fashion shop shown on a laptop',
    imageCaption: 'House of R-Martin · Abu Designs portfolio',
    description: 'Build a small online store, a custom shop, or a storefront and mobile app that share the same backend and database.',
    intro: 'You may want to start selling a few products or need a store that supports the way you already work. We build small online shops, custom stores, and complete solutions with a web storefront and mobile app.',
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
      project('From the portfolio', 'House of R-Martin is a fashion storefront from the Abu Designs portfolio.', '/en.html#house-of-r-martin', 'See House of R-Martin'),
    ],
  }, { file: 'r-martin.webp', width: 680, height: 453 }),
  service('app-development', 'app', 'app-entwicklung', 'app-development', {
    heading: 'Apps & Kundenportale',
    title: 'App-Entwicklung & Kundenportale | ABUJA',
    imageAlt: 'Startseite der TransPARA-Buchungsdemo mit einem Gleitschirm über Teneriffa',
    imageCaption: 'TransPARA · Shuttle-Buchungsdemo',
    description: 'ABUJA entwickelt individuelle Web-Apps, mobile Apps für iOS und Android und Kundenportale für Buchungen, Statusabfragen und eigene Abläufe.',
    intro: 'Wenn Buchungen, Rückfragen oder Statusmeldungen deinen Posteingang füllen, kann ein Portal einen Teil dieser Arbeit übernehmen. Wir entwickeln Web-Apps, mobile Apps für iOS und Android und Kundenportale für die Abläufe, die dein Betrieb digital abbilden möchte.',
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
      project('Beispiel aus unserer Arbeit', 'Die TransPARA-Demo zeigt den Buchungsablauf für einen Shuttle auf Teneriffa. Reisende wählen ein Datum und buchen in der Demo einzelne Plätze oder das ganze Fahrzeug.', '/#shuttle', 'TransPARA-Buchungsdemo im ABUJA-Portfolio'),
    ],
  }, {
    heading: 'Apps & customer portals',
    title: 'App Development & Customer Portals | ABUJA',
    imageAlt: 'TransPARA booking demo homepage with a paraglider over Tenerife',
    imageCaption: 'TransPARA · Shuttle booking demo',
    description: 'ABUJA builds custom web apps, iOS and Android apps, and customer portals for bookings, status updates and the workflows your business needs.',
    intro: 'When bookings, questions and status updates fill your inbox, a portal can take on some of that work. We build web apps, mobile apps for iOS and Android, and customer portals around the workflows your business needs to digitise.',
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
      project('Example from our work', 'The TransPARA demo shows a shuttle booking flow for Tenerife. In the demo, travellers choose a date and select individual seats or the whole vehicle.', '/en.html#shuttle', 'TransPARA booking demo in the ABUJA portfolio'),
    ],
  }, { file: 'transpara-desktop.webp', width: 1440, height: 850 }),
  service('ux-ui-design', 'design', 'ux-ui-design', 'ux-ui-design', {
    heading: 'Design & klickbare Prototypen',
    title: 'UX/UI-Design & klickbare Prototypen | ABUJA',
    imageAlt: 'Startseite der Praxis mit Navigation zu Physio, Beckenboden und Yoga',
    imageCaption: 'Physio, Beckenboden & Yoga · Website',
    description: 'Prüfe den Ablauf deiner Website, App oder deines Portals mit einem klickbaren Prototyp und übergib abgestimmte Entwürfe an die Entwicklung.',
    intro: 'Du planst eine neue Anwendung oder Kundinnen und Kunden bleiben in einem bestehenden Ablauf hängen. Wir machen die wichtigsten Schritte als klickbaren Entwurf sichtbar, damit du Entscheidungen prüfen kannst, bevor du in die Entwicklung investierst.',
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
      project('Beispiel aus unserer Arbeit', 'Bei Physio, Beckenboden & Yoga haben wir die unterschiedlichen Angebote mit eigenen Einstiegen strukturiert. So lässt sich die Navigation an einer konkreten Aufgabe erklären: die passende Leistung beim ersten Besuch finden.', '/#physio', 'Physio, Beckenboden & Yoga im ABUJA-Portfolio'),
    ],
  }, {
    heading: 'Design & clickable prototypes',
    title: 'UX/UI Design & Clickable Prototypes | ABUJA',
    imageAlt: 'Practice homepage with navigation to physiotherapy, pelvic health and yoga',
    imageCaption: 'Physio, Beckenboden & Yoga · Website',
    description: 'Try a website, app or portal flow in a clickable prototype, refine it with feedback and hand agreed designs over to development.',
    intro: 'You are planning a new product or customers are getting stuck in an existing process. We turn the main steps into a clickable design so you can test decisions before you invest in development.',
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
      project('Example from our work', 'For Physio, Beckenboden & Yoga, we gave the different services their own entry points. The project shows how navigation can support a specific task: finding the right service on a first visit.', '/en.html#physio', 'Physio, Beckenboden & Yoga in the ABUJA portfolio'),
    ],
  }, { file: 'physio-screen.webp', width: 1250, height: 581 }),
];

export const webDevelopment = services.find(({ id }) => id === 'web-development');
