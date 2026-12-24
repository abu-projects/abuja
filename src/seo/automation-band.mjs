import { escape as e, getPage, href } from './site.mjs';
import { contactActions } from '../ui/contact-actions.mjs';
import { solarIcon } from '../ui/solar-icons.mjs';

export function serviceSpec(page, local, base, locale) {
  const de = locale === 'de';
  const steps = de ? [
    ['letter', 'Anfrage erfassen', 'Eine Kundin fragt per Formular nach einem Veloservice. Das Team erhält den Velotyp, die gewünschte Arbeit und ihre Telefonnummer.'],
    ['checklist', 'Aufgabe zuweisen', 'Der Ablauf legt eine Karte an und weist der Werkstatt den Rückruf zu. Die Mechanikerin ergänzt die Notizen aus dem Gespräch.'],
    ['calendar', 'Antwort nachverfolgen', 'Nach der Offerte erinnert die Karte an den nächsten Kontakt. Geht eine passende Antwort ein, entfällt die Erinnerung.'],
  ] : [
    ['letter', 'Capture the enquiry', 'A customer requests a bike service through a form. The team receives the bike type, the work requested and a callback number.'],
    ['checklist', 'Assign the callback', 'The workflow creates a card and assigns the callback to the workshop. The mechanic adds notes from the call.'],
    ['calendar', 'Follow up on the quote', 'Once the workshop sends a quote, the card shows a follow-up date. A matching reply clears the reminder.'],
  ];
  const flow = de ? ['Serviceanfrage', 'Rückruf in der Werkstatt', 'Offerte nachfassen'] : ['Bike service enquiry', 'Workshop callback', 'Follow up on quote'];
  const guide = getPage('automation-costs')[locale];
  const details = de
    ? ['Formular · Velo #104', 'Werkstatt · Heute, 14.00 Uhr', 'Bei Antwort stoppen']
    : ['Form · Bike #104', 'Workshop · Today, 14:00', 'Stop on reply'];
  const workshop = getPage('rail-cycles')[locale];
  const offers = local.offers.map(([name, rate, detail, button]) =>
    `<article><h3>${e(name)}</h3><strong>${e(rate).replace(' + ', ' <wbr>+&nbsp;').replace('CHF 200', 'CHF&nbsp;200')}</strong><p>${e(detail)}</p>
      ${contactActions(locale, base, button, { quote: true, topic: name })}</article>`).join('');
  return {
    workAnchor: 'offers',
    afterCards: `<a class="inline-link" href="${href(workshop.path, base)}">${de ? 'Passendes Webprojekt · Die Werkstatt von RAIL Cycles' : 'Related website project · The RAIL Cycles workshop'} ↗</a>`,
    projectMarkup: `<div class="workflow-offers">${offers}</div>`,
    workActions: '',

    label: de ? 'FÜR SCHWEIZER KMU' : 'FOR SWISS SMEs',
    hero: `<div class="workflow-art">
      <img src="${e(href('/assets/imgs/work/rail-workshop.webp', base))}" width="1100" height="733" alt="${de ? 'Ein Velorahmen wird in der Werkstatt geschweisst' : 'A bicycle frame being welded in the workshop'}" fetchpriority="high">
      <ol class="workflow-example">${steps.map(([icon], i) => `<li>
        <span class="workflow-icon">${solarIcon(icon)}</span>
        <div><strong>${e(flow[i])}</strong><small>${e(details[i])}</small></div>
        <span class="workflow-number" aria-hidden="true">0${i+1}</span>
      </li>`).join('')}</ol></div>`,
    guide: `<aside class="workflow-guide">
      <img src="${e(href(guide.image, base))}" width="${guide.imageWidth}" height="${guide.imageHeight}" alt="${e(guide.imageAlt)}" loading="lazy">
      <div><h3><a href="${e(href(guide.path, base))}">${e(guide.heading)} ↗</a></h3><p>${e(guide.description)}</p></div>
    </aside>`,
    workLink: de ? 'Angebote vergleichen' : 'Compare offers',
    process: de ? 'Ein Beispiel aus der Velowerkstatt' : 'An example from a bike workshop',
    cards: steps,
    work: de ? 'Welches Angebot passt zu deinem Team?' : 'Which option fits your team?',
    cta: de ? 'Wo bleibt eine Anfrage heute liegen?' : 'Where do enquiries get held up?',
    next: de ? 'Beschreibe uns einen typischen Fall und die Werkzeuge, die du bereits nutzt. Lass persönliche Kundendaten weg.' : 'Tell us about a typical enquiry and the tools you use. Leave out personal customer details.',
    quote: local.offers[0][3],
  };
}
