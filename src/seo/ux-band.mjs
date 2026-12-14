import { escape, getPage, href } from './site.mjs';

const copy = {
  en: {
    label: 'UX/UI DESIGN',
    heading: 'Test your design before you build.',
    intro: 'Can customers book a visit or change an order? We design clickable prototypes for websites, online shops and apps so you can try those steps with real customers.',
    quote: 'Plan a prototype',
    workLink: 'See the design studies',
    process: 'From first sketch to clickable prototype.',
    cards: [
      ['Map the task', 'We pick one goal, like booking a visit, and sketch each decision from choosing a date to confirming the booking.'],
      ['Design the screens', 'We design the key screens for your devices, including what people see if a time slot fills up.'],
      ['Test the flow', 'Let customers try the prototype. We use their feedback to refine the screens and document changes for developers.'],
    ],
    work: 'Design studies.',
    preview: 'From a wireframe to the StyleIQ interface with outfit suggestions.',
  },
  de: {
    label: 'UX/UI-DESIGN',
    heading: 'Teste dein Design vor der Entwicklung.',
    intro: 'Kann deine Kundschaft einen Termin buchen oder eine Bestellung ändern? Mit unseren klickbaren Prototypen für Websites, Onlineshops und Apps kannst du das direkt mit ihr testen.',
    quote: 'Prototyp planen',
    workLink: 'Designstudien ansehen',
    process: 'Von der Skizze zum klickbaren Prototyp.',
    cards: [
      ['Ablauf skizzieren', 'Wir wählen eine Aufgabe, etwa eine Terminbuchung, und skizzieren die Schritte von der Datumswahl bis zur Bestätigung.'],
      ['Ansichten gestalten', 'Wir entwerfen die wichtigsten Ansichten für deine Geräte und zeigen, was passiert, wenn ein Termin plötzlich belegt ist.'],
      ['Ablauf testen', 'Lass deine Kundschaft den Prototyp ausprobieren. Wir verfeinern die Entwürfe anhand der Rückmeldungen und halten Änderungen für die Entwicklung fest.'],
    ],
    work: 'Designstudien.',
    preview: 'Von der ersten Skizze zur StyleIQ-Oberfläche mit Outfit-Vorschlägen.',
  },
};

function prototypePreview(image, description) {
  return `<div class="ux-prototype" role="img" aria-label="${escape(description)}">
    <svg viewBox="0 0 500 460" fill="none" aria-hidden="true">
      <g class="ux-wire">
        <rect x="20" y="50" width="180" height="360" rx="29" fill="#111e1a" stroke="#b8c9c0"/>
        <rect x="25" y="55" width="170" height="350" rx="24" fill="#f1f4f3"/>
        <rect x="84" y="61" width="52" height="12" rx="6" fill="#111e1a"/>
        <g fill="#c6cdcb">
          <rect x="39" y="90" width="62" height="12" rx="5" fill="#929c99"/>
          <circle cx="171" cy="96" r="10"/>
          <rect x="39" y="118" width="142" height="105" rx="12"/>
          <path d="M58 198l31-38 17 21 23-31 34 48Z" fill="#ecf1ee"/>
          <circle cx="74" cy="146" r="9" fill="#ecf1ee"/>
          <rect x="39" y="237" width="81" height="10" rx="5" fill="#929c99"/>
          <rect x="39" y="254" width="142" height="6" rx="3"/>
          <rect x="39" y="266" width="105" height="6" rx="3"/>
          <rect class="ux-button" x="39" y="285" width="142" height="31" rx="15.5" fill="#778682"/>
          <path d="M25 338h170" stroke="#c6cdcb"/>
          <circle cx="55" cy="361" r="10"/><circle cx="110" cy="361" r="10"/><circle cx="165" cy="361" r="10"/>
          <rect x="81" y="393" width="58" height="4" rx="2" fill="#111e1a"/>
        </g>
      </g>
      <g stroke="#a6f5c6" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
        <path class="ux-connector" pathLength="1" d="M134 300C235 300 193 210 258 210"/>
        <path class="ux-arrow" d="M249 201l10 9-10 9"/>
        <circle cx="134" cy="300" r="6" fill="#185742"/>
        <path class="ux-cursor" d="M141 307l7 28 6-9 8 10 5-4-8-10 11-2Z" fill="#a6f5c6" stroke="#102f24" stroke-width="2"/>
      </g>
    </svg>
    <div class="ux-result"><img src="${escape(image)}" alt="" width="680" height="453" decoding="async" fetchpriority="high"></div>
  </div>`;
}

export function serviceSpec(page, local, base, locale) {
  const { preview, cards, ...content } = copy[locale];
  const { projectName, cta, next } = local.landing;
  const mobile = getPage('recz-mobile')[locale];
  const { id, label, text } = local.sections.find(section => section.id);
  return {
    ...content,
    hero: prototypePreview(href(local.image, base), preview),
    cards: cards.map(([title, body], index) => [page.offerIcons[index], title, body]),
    projects: [{
      id, label, text, image: local.image, name: projectName,
      url: getPage(id)[locale].path, tag: 'ABU DESIGNS', showDemo: true,
    }, {
      id: 'recz-mobile', name: 'RECZ Mobile', tag: 'ABU DESIGNS', showDemo: true,
      image: mobile.image, url: mobile.path, text: mobile.description,
    }],
    cta, next,
  };
}
