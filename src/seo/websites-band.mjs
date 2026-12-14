import { escape, getPage, href } from './site.mjs';
import { websitePriceLink } from './website-pricing.mjs';

const mobile = 'assets/imgs/work/physio-mobile.webp';
export const websiteAssets = [mobile];

const copy = {
  en: {
    label: 'WEBSITES',
    quote: 'Plan my website',
    workLink: 'See website projects',
    process: 'What goes into your website?',
    cards: [
      ['layers', 'Page planning', 'We map out the pages your customers need, from the first question about a service to a request for a quote.'],
      ['monitor', 'Responsive design', 'We design and build each page for phones and computers. Visitors can read your offer and reach you on either screen.'],
      ['rocket', 'Launch & handover', 'We test the contact form and check redirects before launch. If you use WordPress, we show your team how to update the site.'],
    ],
    work: 'Website projects.',
    tags: { 'rail-cycles': 'BICYCLE WORKSHOP', transpara: 'BOOKING DEMO', physio: 'PHYSIOTHERAPY', recz: 'SEARCH INTERFACE' },
    preview: 'Evi Winkler’s physiotherapy website on desktop and mobile.',
    cta: 'Tell us about your website.',
    next: 'Which services do you want to show, and how should customers reach you? If you already have a website, send us the link.',
  },
  de: {
    label: 'WEBSITES',
    quote: 'Website planen',
    workLink: 'Website-Projekte ansehen',
    process: 'Wie entsteht deine Website?',
    cards: [
      ['layers', 'Seiten planen', 'Wir planen, welche Seiten deine Kundschaft braucht, vom ersten Blick auf dein Angebot bis zur Offertanfrage.'],
      ['monitor', 'Handy und Desktop', 'Wir gestalten und entwickeln jede Seite für grosse und kleine Bildschirme. Dein Angebot und deine Kontaktdaten bleiben leicht zu finden.'],
      ['rocket', 'Start und Übergabe', 'Vor dem Start testen wir das Kontaktformular und prüfen Weiterleitungen. Bei WordPress zeigen wir deinem Team, wie es Inhalte selbst pflegt.'],
    ],
    work: 'Website-Projekte.',
    tags: { 'rail-cycles': 'VELOWERKSTATT', transpara: 'BUCHUNGSDEMO', physio: 'PHYSIOTHERAPIE', recz: 'SUCHOBERFLÄCHE' },
    preview: 'Die Praxiswebsite von Evi Winkler auf dem Computer und dem Handy.',
    cta: 'Erzähl uns von deiner Website.',
    next: 'Welche Leistungen möchtest du zeigen und wie soll dich deine Kundschaft erreichen? Wenn du bereits eine Website hast, schick uns den Link.',
  },
};

function websitePreview(desktop, base, label) {
  return `<div class="website-preview" role="img" aria-label="${escape(label)}">
    <div class="website-browser">
      <div class="website-toolbar"><i></i><i></i><i></i></div>
      <img src="${escape(href(desktop.image, base))}" width="${desktop.imageWidth}" height="${desktop.imageHeight}" alt="" fetchpriority="high" decoding="async">
    </div>
    <div class="website-phone">
      <img src="${escape(href('/' + mobile, base))}" width="360" height="659" alt="" decoding="async">
    </div>
  </div>`;
}

export function serviceSpec(page, local, base, locale, renderSection) {
  const { preview, tags, ...content } = copy[locale];
  const { references } = local.sections.find(section => section.references);
  const price = local.sections.find(section => section.websitePrice);
  return {
    ...content,
    heading: local.heading,
    intro: local.intro,
    heroExtra: websitePriceLink(locale),
    hero: websitePreview(references.find(item => item.id === 'physio'), base, preview),
    projects: references.map(item => ({
      ...item,
      tag: tags[item.id],
      url: getPage(item.id)[locale].path,
    })),
    afterWork: renderSection(price),
  };
}
