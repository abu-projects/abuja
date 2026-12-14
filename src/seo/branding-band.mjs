import { escape, getPage, href } from './site.mjs';

const copy = {
  en: {
    heading: 'Make your brand easy to recognise.',
    intro: 'We help you explain why customers should choose you. Then we bring that message and a consistent look to your website, proposals and print materials.',
    quote: 'Plan my brand',
    workLink: 'Explore the concept',
    process: 'From message to visual identity.',
    details: [
      'We identify who you want to reach, what they need and why they might choose your business.',
      'We turn a question customers often ask into an opening line for your website and a short pitch for proposals.',
      'We choose colours, type and imagery and show your team how to use them in print and online.',
    ],
    work: 'Brand concept.',
  },
  de: {
    heading: 'So bleibt deine Marke im Gedächtnis.',
    intro: 'Wir bringen auf den Punkt, warum sich deine Kundschaft für dich entscheidet. Dazu gestalten wir einen einheitlichen Auftritt für Website, Offerten und Drucksachen.',
    quote: 'Markenauftritt planen',
    workLink: 'Konzept ansehen',
    process: 'Von der Botschaft zur visuellen Identität.',
    details: [
      'Wir klären, wen du erreichen willst, was diese Menschen brauchen und was dein Angebot auszeichnet.',
      'Aus einer typischen Kundenfrage entwickeln wir den Einstieg für deine Website und einen kurzen Text für deine Offerten.',
      'Wir wählen Farben, Schriften und Bilder aus und zeigen deinem Team an Beispielen, wie es sie online und im Druck einsetzt.',
    ],
    work: 'Markenkonzept.',
  },
};

// Both masks follow the original 1200 × 800 portfolio photograph. The foreground
// card uses the exact same image coordinates so it lands flush with the print.
function identityPreview(local, base) {
  return `<svg class="alpine-preview" viewBox="0 0 1200 800" role="img" aria-label="${escape(local.imageAlt)}">
    <defs>
      <image id="alpine-photo" href="${escape(href(local.image, base))}" width="1200" height="800"/>
      <clipPath id="alpine-range">
        <path d="M153 590V76Q172 71 541 73L547 518L659 512V286C659 266 675 271 675 246C675 232 663 225 663 216V191Q663 185 671 182L665 180L669 139Q670 130 683 129Q693 121 723 116L726 91Q719 90 722 84Q740 74 773 83Q779 89 770 92L773 116Q796 120 810 129Q826 130 827 139L831 180L825 182Q834 185 834 191V217C834 226 821 233 821 246C821 269 837 268 837 286V549L904 460L1100 476L1103 481L1104 576L1088 594L1161 612Q1181 628 1177 688L1161 726L1090 735L1026 749L894 761L766 768L736 780L656 782L577 800H251L212 786L167 776L130 749L50 725Q28 653 62 602Q81 596 153 590Z"/>
      </clipPath>
      <clipPath id="alpine-card"><path d="M465 524L700 511L728 650L488 665Z"/></clipPath>
    </defs>
    <g class="alpine-products"><use href="#alpine-photo" clip-path="url(#alpine-range)"/></g>
    <g class="alpine-mark"><use href="#alpine-photo" clip-path="url(#alpine-card)"/></g>
  </svg>`;
}

export function serviceSpec(page, local, base, locale) {
  const { details, ...content } = copy[locale];
  const { cards, projectName, cta, next } = local.landing;
  const { id, label, text } = local.sections.find(section => section.id);
  const icons = ['target', 'chat-round-line', 'layers'];
  return {
    ...content,
    label: local.heading.toUpperCase(),
    hero: identityPreview(local, base),
    cards: cards.map((title, i) => [icons[i], title, details[i]]),
    projects: [{
      id, label, text, name: projectName, tag: local.imageCaption,
      url: getPage(id)[locale].path, image: local.image, imageAlt: local.imageAlt,
    }],
    cta, next,
  };
}
