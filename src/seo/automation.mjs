const setup = 1000;
const monthly = 200;
function price(de) {
  const chf = n => 'CHF ' + n.toLocaleString(de ? 'de-CH' : 'en-US');
  return de ? `Ab ${chf(setup)} einmalig + ${chf(monthly)} pro Monat`
    : `From ${chf(setup)} one-off + ${chf(monthly)}/month`;
}

function offerSections(offers) {
  return offers.map(([heading, rate, detail]) => ({ heading, text: rate + '\n\n' + detail }));
}

export const automation = {
  id: 'workflow-automation', type: 'service', card: 'automation',
  de: {
    path: '/leistungen/prozessautomatisierung/',
    heading: 'Prozessautomatisierung & Integrationen',
    title: 'Prozessautomatisierung für Schweizer KMU | ABUJA Zug',
    description: 'Verbinde Formular, E-Mail und Aufgabenliste. Wir automatisieren einen klaren Ablauf oder planen mit dir ein individuelles CRM mit separater Offerte.',
    intro: 'Wer meldet sich nach einer Anfrage beim Kunden? Wir verbinden deine bestehenden Werkzeuge, damit dein Team die nächste Aufgabe und den Termin direkt sieht.',
    homepageLink: 'Ablauf und CRM vergleichen',
    landing: { rate: price(true), cards: ['Prozessautomatisierung', 'Individuelles CRM'] },
    enquiryTopic: 'Prozessautomatisierung',
    offers: [
      ['Prozessautomatisierung', price(true), 'Wir richten einen einfachen Ablauf ein, etwa vom Formular zur Aufgabe. Der Monatsbetrag umfasst Hosting, Überwachung und Support für diesen Ablauf. Wir halten Umfang und Zeitrahmen des Supports in der Offerte fest. Zusätzliche Abläufe offerieren wir separat.', 'Ablauf besprechen'],
      ['Individuelles CRM', 'Separate Offerte nach Aufwand', 'Wir passen eine wiederverwendbare Basis an deine Kontakte, Rollen und Verkaufsphasen an. Für deinen Betrieb richten wir eine eigene Datenbank, einen privaten Dateispeicher und eigene Zugangsdaten ein. Einrichtung und Betrieb offerieren wir separat.', 'CRM besprechen'],
    ],
    get sections() { return offerSections(this.offers); },
    faqs: [
      {question: 'Kann ich mein heutiges CRM behalten?', answer: 'Ja, wenn es eine passende Schnittstelle bietet. Wir prüfen zuerst mit einer Testanfrage, welche Felder sich übertragen lassen und wie dein Team Fehler erkennt.'},
      {question: 'Welche Daten enthält ein neues CRM?', answer: 'Wir übernehmen nur die von dir freigegebenen Daten. Kundendaten von ABUJA, interne Berichte, E-Mail-Verläufe und Zugangsdaten von ABUJA bleiben ausgeschlossen.'},
      {question: 'Was passiert bei Vertragsende?', answer: 'Wir vereinbaren, welche Datensätze, Notizen, freigegebenen Nachrichten und Originaldateien du erhalten sollst. Vor einer Zusage testen wir den Export als CSV und JSON mit den Originaldateien anhand fiktiver Daten. Zugriffsende und Löschfristen halten wir schriftlich fest. Rechte am Quellcode oder eine Übergabe zum Selbstbetrieb gelten nur, wenn die Offerte sie ausdrücklich enthält.'},
    ],
  },
  en: {
    path: '/en/services/workflow-automation/',
    heading: 'Workflow Automation & Integrations',
    title: 'Workflow Automation for Swiss SMEs | ABUJA Zug',
    description: 'Connect your enquiry form, email and task list. Choose one straightforward automation or ask for a separate quote for a CRM tailored to your team.',
    intro: 'Who calls the customer back after an enquiry? We connect the tools you already use so your team can see the next task, who owns it and when it is due.',
    homepageLink: 'Compare automation and custom CRM',
    landing: { rate: price(false), cards: ['Workflow Automation', 'Custom CRM'] },
    enquiryTopic: 'Workflow Automation',
    offers: [
      ['Workflow Automation', price(false), 'We set up one straightforward workflow, such as turning a form submission into a task. The monthly fee covers hosting, monitoring and support for that workflow within the scope and time allowance in your quote. We quote extra workflows separately.', 'Discuss your workflow'],
      ['Custom CRM', 'Scoped and quoted separately', 'We tailor a reusable base to your contacts, roles and sales stages. We set up a separate database, private file storage and credentials for your business. We quote CRM setup and operating costs separately.', 'Discuss your CRM'],
    ],
    get sections() { return offerSections(this.offers); },
    faqs: [
      {question: 'Can I keep my current CRM?', answer: 'Yes, if it offers a suitable integration. We start with a test enquiry to see which fields transfer and how your team can spot a failed transfer.'},
      {question: 'What goes into a new CRM?', answer: 'We import only the data you approve. We never copy ABUJA customer data, internal reports, email history or secrets into your instance.'},
      {question: 'What happens when the contract ends?', answer: 'We agree which records, notes, eligible communications and original files you need. Before committing to delivery, we test a CSV and JSON export with original files using fictional data. We document when access ends and how long we retain data before deletion. Source-code rights or a self-hosting handover apply only if explicitly included in your quote.'},
    ],
  },
};
