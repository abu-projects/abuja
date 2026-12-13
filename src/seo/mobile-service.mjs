import { projectCards } from './mobile-service-projects.mjs';
import { appSwitcher, shopAppPreview, previewAssets } from './mobile-service-preview.mjs';
import { contactActions } from '../ui/contact-actions.mjs';
import { solarIcon } from '../ui/solar-icons.mjs';
import { renderGuideTools } from './guide-tools.mjs';
import { escape, getPage, href } from './site.mjs';

const art = [
  { id: 'styleiq', image: 'styleiq.webp', name: 'StyleIQ' },
  { id: 'recz', image: 'recz.webp', name: 'RECZ' },
  { id: 'naturprodukte', image: 'ageba.webp', name: 'Ageba Press' },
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
      ['UX/UI · WEB UND MOBILE', 'Passende Orte leichter entdecken.', 'Eine Designstudie zur Suche und zu Empfehlungen auf kleineren Bildschirmen.'],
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
      ['UX/UI · WEB AND MOBILE', 'Find places that fit.', 'A study of search and recommendations on smaller screens.'],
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

export function renderMobileService(page, locale, base, breadcrumbs) {
  const local = page[locale];
  const t = localeCopy[locale];
  const actions = contactActions(locale, base, t.quote, { quote: true });
  return `<div class="mobile-service">
    <section class="app-band app-hero" aria-labelledby="service-title"><div class="app-inner">
      ${breadcrumbs}
      ${appSwitcher(page.id, locale, base)}
      <div class="app-hero-grid"><div>
        <p class="app-kicker">${fmt(t.label)}</p>
        <h1 id="service-title">${fmt(local.heading)}</h1>
        <p class="lead">${fmt(local.intro)}</p>
        ${actions}
        <a class="app-hero-link" href="#app-projects">${fmt(t.workLink)} ↓</a>
      </div>
      ${shopAppPreview(locale, base)}</div>
    </div></section>
    <section class="app-band app-paper" aria-labelledby="app-process"><div class="app-inner">
      <h2 id="app-process">${fmt(t.process)}</h2>
      <ul class="app-cards" role="list">${t.cards.map(([icon, title, detail]) => `<li><div class="app-icon">${solarIcon(icon)}</div><h3>${fmt(title)}</h3><p>${fmt(detail)}</p></li>`).join('')}</ul>
    </div></section>
    <section class="app-band app-work" id="app-projects" aria-labelledby="app-work-title"><div class="app-inner">
      <h2 id="app-work-title">${fmt(t.work)}</h2><p>${fmt(t.workIntro)}</p>
      ${projectCards(art.map(({ id, name, image }, i) => ({
        id, name, anchor: `app-case-${id}`, category: t.notes[i][0], description: t.notes[i][1], label: t.project,
        visual: `<img src="${img(image, base)}" alt="" width="680" height="${id === 'naturprodukte' ? 213 : 453}" loading="lazy" decoding="async">`,
      })), locale, base)}
      ${actions}
    </div></section>
    <section class="app-band app-paper app-support" aria-labelledby="app-faq-title"><div class="app-inner">
      <h2 id="app-faq-title">${fmt(t.faq)}</h2>
      <div class="service-faq">${local.faqs.map(({question,answer})=>`<details data-faq><summary>${fmt(question)}</summary><p>${fmt(answer)}</p></details>`).join('')}</div>
      <div class="app-guide"><h3>${fmt(t.guide)}</h3><a href="${route('app-development-cost',locale,base)}">${fmt(t.guideLink)} ↗</a> <a href="${route('web-apps',locale,base)}">${fmt(t.otherLink)} ↗</a></div>
      ${renderGuideTools(page,locale,base)}
    </div></section>
    <section class="app-band app-enquiry" aria-labelledby="app-enquiry-title"><div class="app-inner">
      <div><h2 id="app-enquiry-title">${fmt(t.cta)}</h2><p>${fmt(t.next)}</p></div>${actions}
    </div></section>
  </div>`;
}
