import { conceptCases } from './concept-cases.mjs';
import { work } from './work.mjs';
import { shopCases } from './shop-cases.mjs';
import { zug } from './zug.mjs';
import { articles } from './articles.mjs';
import { about } from './about-content.mjs';
import { services } from './services.mjs';

function section(heading, text, items) {
  return { heading, text, items };
}

const privacy = {
  id: 'privacy',
  type: 'privacy',
  noindex: true,
  de: {
    path: '/datenschutz/',
    title: 'Datenschutzerklärung | ABUJA Digitalstudio',
    description: 'Informationen zur Bearbeitung von Personendaten, zu Anfragen, externen Links und optionaler Webanalyse bei ABUJA.',
    heading: 'Datenschutzerklärung',
    intro: 'Hier erfährst du, wie ABUJA Digitalstudio Angaben aus deinem Besuch und deiner Kontaktaufnahme bearbeitet.',
    sections: [
      { ...section('Kontakt zum Datenschutz', 'Die Website wird von Tanja Jans GmbH in Steinhausen, Schweiz, betrieben. Mit Fragen zur Bearbeitung von Personendaten und zur Ausübung deiner Datenschutzrechte kannst du uns per E-Mail kontaktieren.'), links: [{ href: 'mailto:info@abuja.ch', label: 'info@abuja.ch' }] },
      section('Bereitstellung der Website', 'Beim Abruf erhält die Hosting-Infrastruktur technische Verbindungsdaten, damit sie die Website ausliefern und Störungen bearbeiten kann.'),
      section('E-Mail und Projektanfragen', 'Wir verwenden die Angaben, die du uns sendest, um deine Anfrage zu beantworten und Rückfragen zu klären. Das Formular verschickt deine Anfrage direkt über die Website. Bei aktiviertem Spamschutz kann Google reCAPTCHA beim Absenden geladen werden.'),
      section('Website-Check', 'Auf check.abuja.ch nutzen wir die Website-Adresse, die Beschreibung deines Angebots, das Prüfziel und die Sprache für den Bericht. Wir benötigen deine E-Mail-Adresse für den privaten Ergebnislink. Deine Telefonnummer ist freiwillig. Für die Geschwindigkeitsmessung übermitteln wir die öffentliche Startseitenadresse an Google PageSpeed Insights. Für die KI-Auswertung erhält der jeweils aktive Anbieter NVIDIA oder OpenAI Bildschirmfotos öffentlich zugänglicher Seiten und Angaben zum geprüften Weg. Die Bilder können öffentlich sichtbare Personendaten enthalten. Wir senden deine eingegebenen Kontaktdaten nicht an die KI. Wir speichern Bildschirmfotos 7 Tage und den Bericht, die Beschreibung und die Telefonnummer 30 Tage. Wer den Link kennt, kann den Bericht während dieser Frist öffnen. Für Rückfragen und zum Schutz vor Missbrauch behalten wir die geprüfte Seitenadresse, die E-Mail-Adresse und den Prüfverlauf darüber hinaus. Ab zehn Checks pro E-Mail-Adresse an einem Tag sehen wir einen Hinweis zur manuellen Prüfung. Der Hinweis löst keine automatische Sperre aus. Wir speichern eine zufällige Kennung in deinem Browser. Anfragen zu Verbesserungen können wir dem Bericht zuordnen. Für eine vorzeitige Löschung schreib uns von der verwendeten E-Mail-Adresse mit Angabe der Domain an info@abuja.ch.'),
      section('Optionale Webanalyse', 'Wenn die Webanalyse aktiviert ist und du einwilligst, setzt diese Website Google Analytics 4 ein. Die Messung umfasst Seitenaufrufe, ausgewählte Interaktionen und bestätigte Formularanfragen. Formularinhalte und Buchungsangaben werden dabei nicht an Analytics übermittelt. Werbezwecke sind deaktiviert. Du kannst deine Auswahl jederzeit über die Cookie-Einstellungen auf dieser Seite ändern. Deine Auswahl wird in deinem Browser gespeichert.'),
      section('Kontakt über WhatsApp', 'Über den externen WhatsApp-Link kannst du Tanja eine Nachricht schreiben. Wenn du WhatsApp nutzt, gelten auch die Datenschutzhinweise von WhatsApp.'),
    ],
  },
  en: {
    path: '/en/privacy/',
    title: 'Privacy Policy | ABUJA Digitalstudio',
    description: 'How ABUJA handles personal data, project enquiries, external links and optional website analytics.',
    heading: 'Privacy policy',
    intro: 'This page explains how ABUJA Digitalstudio processes information when you visit the site or contact us.',
    sections: [
      { ...section('Privacy contact', 'This website is operated by Tanja Jans GmbH in Steinhausen, Switzerland. Contact us by email if you have a question about the processing of personal data or want to exercise your privacy rights.'), links: [{ href: 'mailto:info@abuja.ch', label: 'info@abuja.ch' }] },
      section('Delivering the website', 'The hosting infrastructure receives technical connection data when you open the site so it can deliver the website and handle faults.'),
      section('Email and project enquiries', 'We use the information you send to respond to your enquiry and follow up where necessary. The form sends your enquiry directly through the website. If spam prevention is enabled, Google reCAPTCHA may load when you submit the form.'),
      section('Website Check', 'At check.abuja.ch we use the website address, business description, selected goal and language to create your report. We need your email address to send a private link. Your phone number is optional. We send the public homepage URL to Google PageSpeed Insights for performance testing. The active AI provider, NVIDIA or OpenAI, receives screenshots of public pages and information about the tested journey. Screenshots may include publicly visible personal information. We do not send the contact details you enter to the AI provider. We keep screenshots for 7 days and the report, description and phone number for 30 days. Anyone with the link can view the report during that period. We retain the page address, email address and check history beyond that period to handle follow-up enquiries and detect misuse. When an email address reaches ten checks in a day, our dashboard flags it for manual review. This alert does not automatically block access. We store a random identifier in your browser. We can link repair enquiries to your report. To request early deletion, email info@abuja.ch from the address used for the check and include the domain.'),
      section('Optional website analytics', 'If analytics is enabled and you consent, this website uses Google Analytics 4 to measure page views, selected interactions and confirmed form enquiries. Analytics receives no form contents or booking details. Advertising uses are off. You can change your choice at any time using Cookie settings on this page. Your choice is stored in your browser.'),
      section('Contact via WhatsApp', 'The external WhatsApp link opens a chat with Tanja. WhatsApp’s privacy policy also applies when you use that service.'),
    ],
  },
};

export const registeredStreet = ['Freudenberg 1', '6312 Steinhausen'];

const solarCredits = [
  { href: 'https://icon-sets.iconify.design/solar/', label: 'Solar Icons · 480 Design' },
  { href: 'https://creativecommons.org/licenses/by/4.0/', label: 'CC BY 4.0' },
];

const legal = {
  id: 'legal',
  type: 'legal',
  noindex: true,
  de: {
    path: '/impressum/',
    title: 'Impressum | ABUJA Digitalstudio',
    description: 'Betreiber und öffentlicher Kontakt für ABUJA Digitalstudio in Steinhausen, Schweiz.',
    heading: 'Impressum',
    intro: 'ABUJA Digitalstudio · Tanja Jans GmbH',
    address: [...registeredStreet, 'Schweiz'],
    sections: [
      { ...section('Kontakt', 'Für Projektanfragen und Fragen zum Inhalt der Website erreichst du uns per E-Mail.'), links: [{ href: 'mailto:info@abuja.ch', label: 'info@abuja.ch' }] },
      { ...section('Icons', 'Wir verwenden Solar Linear Icons von 480 Design. Das E-Mail-Symbol wurde eingefärbt und als PNG exportiert.'), links: solarCredits },
    ],
  },
  en: {
    path: '/en/legal/',
    title: 'Legal Notice | ABUJA Digitalstudio',
    description: 'Website operator and public contact details for ABUJA Digitalstudio in Steinhausen, Switzerland.',
    heading: 'Legal notice',
    intro: 'ABUJA Digitalstudio · Tanja Jans GmbH',
    address: [...registeredStreet, 'Switzerland'],
    sections: [
      { ...section('Contact', 'Email us with project enquiries or questions about this website’s content.'), links: [{ href: 'mailto:info@abuja.ch', label: 'info@abuja.ch' }] },
      { ...section('Icons', 'We use Solar Linear icons by 480 Design. The email icon was coloured and exported as a PNG.'), links: solarCredits },
    ],
  },
};

const articleHub = {
  id: 'articles',
  type: 'articles',
  de: {
    path: '/wissen/',
    title: 'Wissen für Schweizer KMU | ABUJA Digitalstudio',
    description: 'Kosten, Shop-Systeme und individuelle Software für Schweizer KMU vergleichen. Mit Budgetrechnern und einer Checkliste für den Relaunch.',
    heading: 'Wissen',
    intro: 'Was kostet dein Projekt? Welche Shop-Lösung passt zu deinem Betrieb? Vergleiche Beispiele in CHF, teste die Rechner und plane deinen nächsten Schritt.',
    sections: [],
  },
  en: {
    path: '/en/insights/',
    title: 'Articles for Swiss SMEs | ABUJA Digitalstudio',
    description: 'Compare costs for Swiss SME websites, stores and apps. Plan your budget with calculators, practical examples and a relaunch checklist.',
    heading: 'Articles',
    intro: 'What will your project cost? Which store fits your business? Compare Swiss examples, try the calculators and plan your next step.',
    sections: [],
  },
};

export const pages = [privacy, legal, articleHub, about, ...services, zug, ...shopCases, ...work, ...conceptCases, ...articles];
