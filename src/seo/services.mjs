const project = (heading, text, href, label) => ({ heading, text, links: [{ href, label }] });

function service(id, card, deSlug, enSlug, de, en) {
  return {
    id, card, type: 'service',
    de: { path: `/leistungen/${deSlug}/`, ...de },
    en: { path: `/en/services/${enSlug}/`, ...en },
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
    heading: 'Websites & Onlineshops',
    title: 'Webentwicklung für Websites & Onlineshops | ABUJA',
    description: 'ABUJA entwickelt mobile, selbst pflegbare Websites und Onlineshops für Schweizer KMU, von der Seitenstruktur bis zum Test vor dem Launch.',
    intro: 'Deine Kundschaft soll dein Angebot am Handy verstehen und dich direkt erreichen oder bestellen können. Wir entwickeln neue Websites und Shops für Schweizer KMU und modernisieren bestehende Auftritte, die im Alltag schwer zu pflegen sind.',
    sections: [
      {
        heading: 'Was du bekommst',
        text: 'Der Umfang richtet sich nach deinem Angebot und dem, was Besucherinnen und Besucher auf der Website erledigen sollen.',
        items: [
          'Eine Seitenstruktur mit klaren Wegen zu deinen Leistungen, Produktinformationen und der Anfrage oder Bestellung.',
          'Eine responsive Umsetzung mit einem passenden Redaktionssystem, etwa WordPress, wenn dein Team Inhalte selbst pflegen möchte.',
          'Für Onlineshops nach Bedarf Produktkatalog, Warenkorb, Bezahlarten und Versandregeln. Wir testen den Bestellweg vor der Freigabe.',
          'Eine Übergabe, bei der wir zeigen, wie du die vereinbarten Inhalte und Einstellungen bearbeitest.',
        ],
      },
      {
        heading: 'Vom Seitenplan zum Launch',
        text: 'Wir klären Ziel, Sprachen und Funktionen und vereinbaren, wer Texte, Fotos und Produktdaten liefert. Bei einem Relaunch prüfen wir, welche Inhalte und Adressen übernommen werden. Du siehst den Aufbau vor der Umsetzung und prüfst die fertige Website mit uns auf Desktop und Mobilgeräten.',
      },
      project('Beispiel aus unserer Arbeit', 'Die zweisprachige Website von RAIL Cycles stellt vier Velomodelle und die Werkstatt vor. Die Modellseiten zeigen Details und führen zur direkten Anfrage beim Rahmenbauer.', '/#rail', 'RAIL Cycles im ABUJA-Portfolio'),
    ],
  }, {
    heading: 'Websites & online shops',
    title: 'Website & Online Shop Development | ABUJA',
    description: 'ABUJA builds mobile-friendly websites and online shops for Swiss small businesses, with content editing and pre-launch testing.',
    intro: 'Customers should be able to understand your offer on a phone and get in touch or place an order. We build websites and shops for Swiss small businesses and rebuild existing sites that are hard to keep up to date.',
    sections: [
      {
        heading: 'What you get',
        text: 'We agree the scope around your offer and what visitors need to do on the site.',
        items: [
          'A page structure that helps visitors reach your services, product details, enquiry form or checkout.',
          'A responsive build with a suitable editing system, such as WordPress, if your team wants to manage its own content.',
          'For online shops, a product catalogue, basket, payments and shipping rules as needed. We test the checkout before launch.',
          'A handover that shows you how to edit the agreed content and settings.',
        ],
      },
      {
        heading: 'From page plan to launch',
        text: 'We agree goals, languages and features, and decide who supplies copy, photography and product data. For a rebuild, we review which content and addresses to carry over. You see the structure before development and review the finished site with us on desktop and mobile.',
      },
      project('Example from our work', 'The bilingual RAIL Cycles website introduces four bicycle models and the workshop. The model pages show frame details and give riders a direct way to enquire about a build.', '/en.html#rail', 'RAIL Cycles in the ABUJA portfolio'),
    ],
  }),
  service('app-development', 'app', 'app-entwicklung', 'app-development', {
    heading: 'Apps & Kundenportale',
    title: 'App-Entwicklung & Kundenportale | ABUJA',
    description: 'Digitale Buchungen, Kundenportale und Apps für iOS und Android. Plane mit ABUJA die Abläufe, Funktionen und den Zugang für dein Team.',
    intro: 'Wenn Buchungen, Rückfragen oder Statusmeldungen deinen Posteingang füllen, kann ein Portal einen Teil dieser Arbeit übernehmen. Wir entwickeln Buchungssysteme, Kundenportale und mobile Apps für Betriebe, deren Kundschaft wiederkehrende Aufgaben selbst erledigen soll.',
    sections: [
      {
        heading: 'Was du bekommst',
        text: 'Wir legen gemeinsam fest, welche Aufgaben die erste Version übernehmen soll. Daraus ergibt sich, ob ein Portal im Browser oder eine App für iOS und Android sinnvoll ist.',
        items: [
          'Kundenabläufe für die vereinbarten Aufgaben, etwa Termine reservieren, Angaben erfassen oder einen Status einsehen.',
          'Bei Bedarf einen geschützten Zugang mit Rollen und eine Ansicht für dein Team, um Buchungen oder Einträge zu verwalten.',
          'Tests für typische Abläufe und Sonderfälle wie ausgebuchte Termine oder fehlende Angaben.',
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
    description: 'Plan a booking system, customer portal or iOS and Android app with ABUJA. Scope the customer journey and the tools your team needs.',
    intro: 'When bookings, questions and status updates fill your inbox, a portal can take on some of that work. We develop booking systems, customer portals and mobile apps for businesses whose customers need to complete recurring tasks on their own.',
    sections: [
      {
        heading: 'What you get',
        text: 'Together we agree what the first version should handle. The tasks determine whether you need a browser-based portal or an app for iOS and Android.',
        items: [
          'Customer flows for agreed tasks such as reserving a slot, submitting details or checking a status.',
          'Where needed, sign-in, access roles and a view for staff to manage bookings or records.',
          'Tests for everyday tasks and exceptions such as fully booked dates or missing information.',
        ],
      },
      {
        heading: 'How we build the first version',
        text: 'We walk through a real transaction with you and agree who can view and edit the data. Then we scope the first version and try the workflows with sample data. At handover we discuss operation, responsibilities and where the product could grow.',
      },
      project('Example from our work', 'The TransPARA demo shows a shuttle booking flow for Tenerife. In the demo, travellers choose a date and select individual seats or the whole vehicle.', '/en.html#shuttle', 'TransPARA booking demo in the ABUJA portfolio'),
    ],
  }),
  service('ux-ui-design', 'design', 'ux-ui-design', 'ux-ui-design', {
    heading: 'Design & klickbare Prototypen',
    title: 'UX/UI-Design & klickbare Prototypen | ABUJA',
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
  }),
  service('automation', 'connect', 'automatisierung', 'automation', {
    heading: 'Schnittstellen & Automatisierung',
    title: 'Schnittstellen & Automatisierung für KMU | ABUJA',
    description: 'Verbinde Bestellungen, Termine und Daten zwischen bestehenden Systemen. ABUJA plant und testet den Ablauf samt Fehlerbehandlung.',
    intro: 'Wenn dein Team Bestellungen, Termine oder Kundendaten von einem System ins nächste kopiert, kostet jeder Vorgang Zeit und Tippfehler fallen oft erst später auf. Wir helfen dir, einen solchen Ablauf zwischen deinen bestehenden Werkzeugen zu verbinden.',
    sections: [
      {
        heading: 'Was du bekommst',
        text: 'Wir definieren für den vereinbarten Ablauf, welches System die verlässliche Quelle ist, was die Übertragung auslöst und welche Daten das Zielsystem braucht.',
        items: [
          'Eine Bestandsaufnahme der Datenfelder, Schnittstellen und nötigen Zugriffsrechte.',
          'Eine Anbindung oder Automatisierung, etwa um eine bestätigte Bestellung an das zuständige System zu übergeben.',
          'Einen vereinbarten Umgang mit Fehlern und doppelten Einträgen sowie eine Übergabe, die zeigt, wie dein Team Probleme erkennt und bearbeitet.',
        ],
      },
      {
        heading: 'So verbinden wir deine Systeme',
        text: 'Wir verfolgen einen konkreten Vorgang vom Auslöser bis zum Ziel und prüfen zuerst, welche Schnittstellen deine Werkzeuge bereitstellen. Dann testen wir die Übertragung mit Beispieldaten, auch für unterbrochene oder wiederholte Vorgänge. Vor dem Start klären wir, wer Fehler prüft und wann ein manueller Schritt nötig ist.',
      },
    ],
  }, {
    heading: 'Integrations & automation',
    title: 'System Integrations & Automation for SMEs | ABUJA',
    description: 'Connect orders, appointments and records across existing tools. ABUJA maps the data flow and tests how the integration handles failures.',
    intro: 'If your team copies orders, appointments or customer details between tools, each transaction takes time and small errors can surface much later. We help you connect a recurring workflow across the systems you already use.',
    sections: [
      {
        heading: 'What you get',
        text: 'For the agreed workflow we identify the source of truth, what triggers the transfer and which fields the receiving system needs.',
        items: [
          'A review of data fields, available interfaces and the access permissions the workflow needs.',
          'An integration or automation, such as passing a confirmed order to the system that fulfils it.',
          'An agreed way to handle failures and duplicate records, with a handover that shows your team how to spot and deal with problems.',
        ],
      },
      {
        heading: 'How we connect your systems',
        text: 'We trace one real transaction from trigger to destination and check what interfaces your tools provide. We test the transfer with sample data, including interrupted and repeated transactions. Before launch we agree who checks errors and when a manual step is needed.',
      },
    ],
  }),
];

export const webDevelopment = services.find(({ id }) => id === 'web-development');
