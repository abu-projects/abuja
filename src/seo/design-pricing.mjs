import { chf, rates } from './prices.mjs';

const exampleTotal = 3990;

export function designPricing(locale) {
  const de = locale === 'de';
  const shortLabel = de ? `UX-Audit ab ${chf(rates.audit)}` : `UX audit from ${chf(rates.audit)}`;
  const rows = [
    [rates.audit, de ? 'UX-Audit für eine bestehende Website oder App' : 'UX audit of an existing website or app'],
    [rates.landingDesign, de ? 'Design einer Landingpage' : 'Landing page design'],
    [rates.websiteDesign, de ? 'Website-Design für bis zu 5 Seiten' : 'Website design for up to 5 pages'],
    [rates.mobileDesign, de ? 'Design einer mobilen App mit bis zu 10 Ansichten' : 'Mobile app design for up to 10 screens'],
    [rates.dashboardDesign, de ? 'Design eines Dashboards oder einer Web-App' : 'Dashboard or web app design'],
    [null, de ? 'Designsystem mit wiederverwendbaren Komponenten' : 'Design system with reusable components'],
  ];
  const table = [
    de ? '| Preis ab | UX/UI-Leistung |' : '| From | UX/UI service |',
    '| --- | --- |',
    ...rows.map(([amount, label]) => `| ${amount ? chf(amount) : de ? 'Auf Anfrage' : 'On request'} | ${label} |`),
  ].join('\n');
  const credit = de
    ? 'Wenn ABUJA dein Projekt auch umsetzt, rechnen wir das bereits bezahlte Design im vereinbarten Umfang auf den Gesamtpreis an.'
    : 'If ABUJA also builds your project, we credit the design fees you already paid towards the total for the agreed scope.';
  const balance = chf(exampleTotal - rates.websiteDesign);
  const example = de
    ? `**Beispiel:** Die Offerte für Design und Entwicklung beträgt ${chf(exampleTotal)}. Für das Website-Design hast du bereits ${chf(rates.websiteDesign)} bezahlt. **Offen bleiben ${balance}.**`
    : `**Example:** Your quote for design and development is ${chf(exampleTotal)}. You have already paid ${chf(rates.websiteDesign)} for website design. **The balance is ${balance}.**`;
  return {
    anchor: 'design-prices',
    heading: de ? 'Was kostet UX/UI-Design bei ABUJA?' : 'What does UX/UI design cost at ABUJA?',
    text: de ? 'Die Einstiegspreise gelten für Analyse oder Design. Die Entwicklung kalkulieren wir separat.'
      : 'These starting prices cover the audit or design work. Development is quoted separately.',
    followUp: [table, credit, example].join('\n\n'),
    shortLabel,
    linkLabel: `${shortLabel} · ${de ? 'Alle Designpreise' : 'All design prices'}`,
  };
}

export function designGuideOffer(locale) {
  const { heading, text, followUp } = designPricing(locale);
  const link = locale === 'de' ? '[UX-Audit oder Design anfragen](/leistungen/ux-ui-design/)'
    : '[Discuss an audit or design project](/en/services/ux-ui-design/)';
  return [`## ${heading}`, text, followUp, link].join('\n\n');
}

export function designNote(locale, id) {
  const de = locale === 'de';
  const examples = {
    'app-development-cost': [rates.mobileDesign, 'eine mobile App mit bis zu 10 Ansichten', 'a mobile app with up to 10 screens'],
    'web-app-cost': [rates.dashboardDesign, 'ein Dashboard oder eine Web-App', 'a dashboard or web app'],
    'website-cost': [rates.websiteDesign, 'eine Website mit bis zu 5 Seiten', 'a website with up to 5 pages'],
  };
  const [amount, german, english] = examples[id];
  return de
    ? `## Was kostet das Design allein?\n\nBei ABUJA beginnt das [UX/UI-Design für ${german}](/wissen/ux-ui-design-kosten-schweiz/) bei **${chf(amount)}**. Die Programmierung kommt separat dazu. Wenn wir auch die Entwicklung übernehmen, rechnen wir das bereits bezahlte Design im vereinbarten Umfang an.`
    : `## What if I only need the design?\n\nAt ABUJA, [UX/UI design for ${english}](/en/insights/ux-ui-design-costs-switzerland/) starts at **${chf(amount)}**. Development is separate. If we also build the project, we credit the design fees already paid for the agreed scope.`;
}
