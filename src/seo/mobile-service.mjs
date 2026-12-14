import { projectCards } from './mobile-service-projects.mjs';
import { appSwitcher, shopAppPreview, previewAssets } from './mobile-service-preview.mjs';
import { escape, getPage, href } from './site.mjs';

const art = [
  { id: 'styleiq', image: 'styleiq.webp', name: 'StyleIQ' },
  { id: 'recz-mobile', image: 'recz.webp', name: 'RECZ Mobile' },
  { id: 'naturprodukte', image: 'ageba-app-en.webp', name: 'Ageba Press' },
];
export const mobileServiceAssets = [...previewAssets, ...art.map(({ image }) => 'assets/imgs/work/' + image)];

const localeCopy = {
  de: {
    label: 'MOBILE APPS · IOS & ANDROID',
    quote: 'App-Projekt besprechen',
    workLink: 'App-Projekte ansehen',
    process: 'Von der Idee zur ersten Version.',
    cards: [
      ['layers', 'UX & Prototyp', 'Wir klären, wer die App nutzt und was diese Person erledigen will. Den wichtigsten Ablauf kannst du vor der Entwicklung ausprobieren.'],
      ['code', 'iOS & Android', 'Wir wählen die Plattformen und entwickeln die App passend zu deinen Funktionen, Geräten und vorhandenen Systemen.'],
      ['rocket', 'Test & Launch', 'Wir testen auf Geräten und klären mit dir vorab, wer Store-Freigabe, Übergabe und Updates übernimmt.'],
    ],
    work: 'Ausgewählte App-Projekte.',
    workIntro: 'Drei Beispiele aus dem Portfolio von Abu Designs.',
    project: 'Fallstudie ansehen',
    notes: [
      ['UX/UI-DESIGNSTUDIE', 'Outfits planen und entdecken.', 'Der Einstieg in eine Garderoben-App: Wie finden Nutzerinnen und Nutzer schnell zum ersten Outfit?'],
      ['UX/UI · MOBILE', 'Passende Orte leichter entdecken.', 'Orte über Empfehlungen von Freunden entdecken.'],
      ['SHOP · NATURPRODUKTE', 'Naturprodukte auf dem Handy finden.', 'Wie Besucherinnen und Besucher direkt vom Produktfoto zum Sortiment kommen.'],
    ],
    guide: 'Was beeinflusst die App-Entwicklungskosten?',
    guideLink: 'Kosten einer App in der Schweiz',
    otherLink: 'Eine Web-App im Browser planen',
    faq: 'Häufige Fragen.',
    cta: 'Welche Aufgabe soll deine App lösen?',
    next: 'Für wen ist die App, und was soll sie in der ersten Version können? Zwei Sätze genügen für das erste Gespräch.',
  },
  en: {
    label: 'MOBILE APPS · IOS & ANDROID',
    quote: 'Discuss your app project',
    workLink: 'Explore app projects',
    process: 'From idea to first release.',
    cards: [
      ['layers', 'UX & prototyping', 'We identify who will use the app and what they need to do. Try the main journey before development starts.'],
      ['code', 'iOS & Android', 'We choose the platforms and build for the features, devices and systems your project needs.'],
      ['rocket', 'Testing & launch', 'We test on devices and agree who handles store submission, handover and updates.'],
    ],
    work: 'Selected app projects.',
    workIntro: 'Three examples from the Abu Designs portfolio.',
    project: 'View case study',
    notes: [
      ['UX/UI DESIGN STUDY', 'Plan and discover outfits.', 'An onboarding study for a wardrobe app: how do users get to their first look quickly?'],
      ['UX/UI · MOBILE', 'Find places that fit.', 'Discover places recommended by people you trust.'],
      ['SHOP · NATURAL PRODUCTS', 'Discover natural products on a phone.', 'How visitors go from the product image to the collection.'],
    ],
    guide: 'What affects the cost of an app?',
    guideLink: 'App development costs in Switzerland',
    otherLink: 'Plan a web app that runs in a browser',
    faq: 'Frequently asked questions.',
    cta: 'What should your app help people do?',
    next: 'Tell us who the app is for and what it should do in the first version. Two sentences are enough to get started.',
  },
};
const fmt = value => escape(value);
const route = (id, locale, base) => fmt(href(getPage(id)[locale].path, base));
const img = (path, base) => fmt(href('/assets/imgs/work/' + path, base));

export function mobileServiceSections(locale) {
  const t = localeCopy[locale];
  return [
    { heading: t.process, items: t.cards.map(([, title, text]) => title + ': ' + text) },
    { heading: t.work, text: t.workIntro },
    ...art.map(({ id, name }, i) => ({ heading: name, text: t.notes[i].slice(1).join(' '), id, label: t.project })),
    { heading: t.guide, links: [
      { label: t.guideLink, href: getPage('app-development-cost')[locale].path },
      { label: t.otherLink, href: getPage('web-apps')[locale].path },
    ] },
  ];
}

export function serviceSpec(page, local, base, locale) {
  const t = localeCopy[locale];
  return {
    ...t, workAnchor: 'app-projects',
    preview: shopAppPreview(locale, base),
    switcher: appSwitcher(page.id, locale, base),
    projectMarkup: projectCards(art.map(({ id, name, image }, i) => ({
        id, name, showDemo: true, anchor: `app-case-${id}`, category: t.notes[i][0], description: t.notes[i][1], label: t.project,
        visual: `<img src="${img(image, base)}" alt="" ${id === 'naturprodukte' ? 'width="853" height="1844"' : 'width="680" height="453"'} loading="lazy" decoding="async">`,
      })), locale, base),
    guide: `<div class="app-guide"><h3>${fmt(t.guide)}</h3><a href="${route('app-development-cost',locale,base)}">${fmt(t.guideLink)} ↗</a> <a href="${route('web-apps',locale,base)}">${fmt(t.otherLink)} ↗</a></div>`,
  };
}
