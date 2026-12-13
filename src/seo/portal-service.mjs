import { appSwitcher, appPreview } from './mobile-service-preview.mjs';
import { renderGuideTools } from './guide-tools.mjs';
import { contactActions } from '../ui/contact-actions.mjs';
import { solarIcon } from '../ui/solar-icons.mjs';
import { escape as e, getPage, href } from './site.mjs';

const copy = {
  de: {
    kicker: 'WEB-APPS · KUNDENPORTALE',
    cta: 'Web-App-Projekt besprechen',
    jump: 'Abläufe ansehen',
    process: 'Erst der Ablauf. Dann die Technik.',
    cards: [
      ['layers', 'Ablauf & UX', 'Wir zeichnen den Weg vom Einstieg bis zur Bestätigung und testen ihn als klickbaren Prototyp.'],
      ['code', 'Rollen & Schnittstellen', 'Wir klären, wer welche Daten sehen und bearbeiten darf und wie Kalender oder CRM angebunden werden.'],
      ['checklist', 'Test & Übergabe', 'Wir prüfen den Ablauf auf Handy und Desktop, auch wenn ein Termin belegt ist oder eine Anbindung ausfällt.'],
    ],
    story: 'Drei Abläufe im Browser.',
    intro: 'Von der Anfrage bis zur Bearbeitung. Die Ansichten für Kundenportal und Team sind illustrative Konzepte.',
    chapters: [
      ['SHUTTLE-PROTOTYP', 'TransPARA', 'Eine Fahrt anfragen.', 'Vom Treffpunkt bis zur Wahl der Plätze: Der interaktive Prototyp zeigt den Ablauf mit Beispieldaten. Er löst keine echte Buchung aus.'],
      ['KONZEPT · KUNDENBEREICH', 'Kundenportal', 'Status und Dokumente an einem Ort.', 'Kundinnen und Kunden sehen nur ihre eigenen Vorgänge. Die Bestätigung bleibt im Portal verfügbar, statt im E-Mail-Verlauf zu verschwinden.'],
      ['KONZEPT · TEAM-ANSICHT', 'Interner Ablauf', 'Anfragen bearbeiten und zuweisen.', 'Das Team sieht neue Anfragen, Zuständigkeiten und offene Schritte. Die Rollen bestimmen, wer zuteilen oder Änderungen freigeben darf.'],
    ],
    dashboard: ['Übersicht', 'Meine Anfragen', 'Dokumente', 'Anfragen', 'Erledigt', 'Offen', 'Vorgang', 'Status', 'Termin bestätigen', 'Unterlagen prüfen', 'Zuständig', 'Team Service', 'Team Betrieb', 'Anfragen zuweisen'],
    project: 'TransPARA-Prototyp ansehen',
    faq: 'Häufige Fragen.',
    guide: 'Web-App-Budget und Alternativen',
    cost: 'Kosten einer Web-App in der Schweiz',
    mobile: 'Mobile Apps für iOS und Android',
    website: 'Webdesign für deine Firmenwebsite',
    end: 'Welcher Ablauf soll einfacher werden?',
    next: 'Beschreib eine typische Buchung, Anfrage oder Freigabe. Aus diesem Beispiel leiten wir ab, was die erste Version können muss.',
  },
  en: {
    kicker: 'WEB APPS · CUSTOMER PORTALS',
    cta: 'Discuss your web app',
    jump: 'Explore the workflows',
    process: 'Start with the workflow, not the tech.',
    cards: [
      ['layers', 'Workflow & UX', 'We map the journey from entry to confirmation and try it in a clickable prototype.'],
      ['code', 'Roles & integrations', 'We agree who can view or edit each kind of data and how calendars or CRM tools can connect.'],
      ['checklist', 'Testing & handover', 'We test on phone and desktop, including what happens when a slot is taken or an integration fails.'],
    ],
    story: 'Three workflows in the browser.',
    intro: 'From customer request to team follow-up. The portal and team screens are illustrative concepts.',
    chapters: [
      ['SHUTTLE PROTOTYPE', 'TransPARA', 'Request a ride.', 'From the meeting point to choosing seats, the interactive prototype shows the journey with sample data. It does not make a real booking.'],
      ['CONCEPT · CUSTOMER AREA', 'Customer portal', 'Status and documents in one place.', 'Customers see only their own requests. Confirmations remain available in the portal instead of getting buried in email.'],
      ['CONCEPT · TEAM VIEW', 'Internal workflow', 'Triage and assign requests.', 'Staff see new requests, ownership and outstanding steps. Roles determine who can assign work or approve changes.'],
    ],
    dashboard: ['Overview', 'My requests', 'Documents', 'Requests', 'Complete', 'Open', 'Request', 'Status', 'Confirm appointment', 'Check documents', 'Assignee', 'Service team', 'Operations team', 'Assign requests'],
    project: 'Explore the TransPARA prototype',
    faq: 'Frequently asked questions.',
    guide: 'Web app costs and alternatives',
    cost: 'Web app development costs in Switzerland',
    mobile: 'Mobile apps for iOS and Android',
    website: 'Web design for your company site',
    end: 'Which workflow would you like to simplify?',
    next: 'Describe a typical booking, request or approval. We’ll use it to decide what your first release needs to do.',
  },
};

const transpara = 'assets/imgs/work/transpara-desktop.webp';
export const portalAssets = [transpara];
const route = (id, locale, base) => e(href(getPage(id)[locale].path, base));
const portalImage = (base, attrs = '') => `<img src="${e(href('/' + transpara, base))}" alt="" width="1440" height="850" ${attrs}>`;

function bookingPreview(locale) {
  const de = locale === 'de';
  const titles = de ? ['Anfrage senden', 'Termin prüfen', 'Termin bestätigt'] : ['Send request', 'Review slot', 'Booking confirmed'];
  const status = de ? ['Anfragen →', 'In Prüfung', 'Bestätigt ✓'] : ['Request →', 'In review', 'Confirmed ✓'];
  const slots = ['09.00', '10.30', '14.00'];
  return appPreview(locale, titles.map((title, i) => `
    <div class="portal-chrome"><i></i><i></i><i></i><span></span></div>
    <div class="slot-preview"><small>0${i+1} / 03</small><b>${title}</b>
      <div class="slot-grid">${slots.map(slot => `<i>${slot}</i>`).join('')}</div>
      <span>${status[i]}</span>
    </div>`), de ? 'Von der Terminanfrage zur Bestätigung' : 'From appointment request to confirmation');
}

function dashboard(t, index) {
  const [overview, requests, documents, metrics, complete, open, request, status, meeting, review, assignee, support, ops, queue] = t.dashboard;
  return `<div class="portal-ui portal-ui--${index}">
    <div class="portal-ui-rail"><b>AB<span>·</span></b><span>${e(overview)}</span><span>${e(requests)}</span><span>${e(documents)}</span></div>
    <div class="portal-ui-body"><strong>${e(index === 2 ? queue : overview)}</strong>
      <div class="portal-ui-stats"><div><span>${e(metrics)}</span><b>08</b></div><div><span>${e(complete)}</span><b>05</b></div><div><span>${e(open)}</span><b>03</b></div></div>
      <div class="portal-ui-table"><div><b>${e(request)}</b><b>${e(index === 2 ? assignee : status)}</b></div><div><span>${e(meeting)}</span><em>${e(index === 2 ? support : complete)}</em></div><div><span>${e(review)}</span><em>${e(index === 2 ? ops : open)}</em></div></div>
    </div></div>`;
}

export function portalServiceSections(locale) {
  const t = copy[locale];
  return [
    { heading: t.process, items: t.cards.map(([, title, text]) => title + ': ' + text) },
    { heading: t.story, text: t.intro },
    ...t.chapters.map(([label, name, title, text], i) => ({
      heading: name, text: title + ' ' + text, ...(i === 0 ? { id: 'transpara', label: t.project } : {}),
    })),
    { heading: t.guide, links: [
      { label: t.cost, href: getPage('web-app-cost')[locale].path },
      { label: t.mobile, href: getPage('app-development')[locale].path },
      { label: t.website, href: getPage('web-development')[locale].path },
    ] },
  ];
}

export function renderPortalService(page, locale, base, breadcrumbs) {
  const t = copy[locale];
  const local = page[locale];
  const actions = contactActions(locale, base, t.cta, { quote: true });
  return `<div class="mobile-service portal-service">
    <section class="app-band app-hero" aria-labelledby="service-title"><div class="app-inner">
      ${breadcrumbs}
      ${appSwitcher(page.id, locale, base)}
      <div class="app-hero-grid"><div><p class="app-kicker">${e(t.kicker)}</p><h1 id="service-title">${e(local.heading)}</h1>
      <p class="lead">${e(local.intro)}</p>${actions}<a class="app-hero-link" href="#portal-work">${e(t.jump)} ↓</a></div>
      ${bookingPreview(locale)}</div>
    </div></section>
    <section class="app-band app-paper" aria-labelledby="portal-process"><div class="app-inner">
      <h2 id="portal-process">${e(t.process)}</h2><ul class="app-cards" role="list">${t.cards.map(([icon, title, body]) => `<li><div class="app-icon">${solarIcon(icon)}</div><h3>${e(title)}</h3><p>${e(body)}</p></li>`).join('')}</ul>
    </div></section>
    <section class="app-band app-work" id="portal-work" aria-labelledby="portal-work-title"><div class="app-inner">
      <h2 id="portal-work-title">${e(t.story)}</h2><p>${e(t.intro)}</p>
      <nav class="app-chapters" aria-label="${e(t.story)}">${t.chapters.map((chapter, i) => `<a href="#portal-case-${i+1}"><span>0${i+1}</span> ${e(chapter[1])}</a>`).join('')}</nav>
      <div class="app-story portal-story" data-app-story data-portal-story>
        <div class="app-device-stage" aria-hidden="true"><div class="app-stage-art portal-backdrop">${t.chapters.map((_,i) => `<i data-app-backdrop="${i}"></i>`).join('')}</div>
          <div class="app-phone portal-browser portal-story-browser" data-app-phone><div class="portal-chrome"><i></i><i></i><i></i><span></span></div><div class="portal-view">${t.chapters.map((_,i) => `<div class="app-phone-screen" data-app-screen="${i}">${i ? dashboard(t,i) : portalImage(base, 'loading="lazy" decoding="async"')}</div>`).join('')}</div></div>
        </div>
        <ol class="app-story-steps" role="list">${t.chapters.map(([label,name,title,detail],i) => `<li id="portal-case-${i+1}" data-app-step><div class="app-case-copy">
          <p class="app-kicker">0${i+1} / 03 · ${e(label)}</p><h3>${e(name)}</h3><p class="app-case-lead">${e(title)}</p><p>${e(detail)}</p>
          ${i===0?`<a href="${route('transpara',locale,base)}" data-portfolio-click="transpara">${e(t.project)} ↗</a>`:''}
        </div><figure class="app-still portal-still" aria-hidden="true">${i ? dashboard(t,i) : portalImage(base,'loading="lazy" decoding="async"')}</figure></li>`).join('')}</ol>
      </div>
    </div></section>
    <section class="app-band app-paper app-support" aria-labelledby="portal-faq"><div class="app-inner"><h2 id="portal-faq">${e(t.faq)}</h2>
      <div class="service-faq">${local.faqs.map(({question,answer})=>`<details data-faq><summary>${e(question)}</summary><p>${e(answer)}</p></details>`).join('')}</div>
      <div class="app-guide"><h3>${e(t.guide)}</h3><a href="${route('web-app-cost',locale,base)}">${e(t.cost)} ↗</a><a href="${route('app-development',locale,base)}">${e(t.mobile)} ↗</a><a href="${route('web-development',locale,base)}">${e(t.website)} ↗</a></div>
      ${renderGuideTools(page,locale,base)}
    </div></section>
    <section class="app-band app-enquiry" aria-labelledby="portal-enquiry"><div class="app-inner"><div><h2 id="portal-enquiry">${e(t.end)}</h2><p>${e(t.next)}</p></div>${actions}</div></section>
  </div>`;
}
