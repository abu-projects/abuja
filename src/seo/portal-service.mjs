import { solarIcon } from '../ui/solar-icons.mjs';
import { projectCards } from './mobile-service-projects.mjs';
import { appSwitcher, appPreview } from './mobile-service-preview.mjs';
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
    dashboard: {
      customer: 'Kundenportal', overview: 'Übersicht', documents: 'Dokumente', next: 'Nächster Termin',
      appointment: 'Erstberatung', time: '10:30 – 11:00 Uhr', month: 'Mai', requests: 'Meine Anfragen',
      confirmation: 'Terminbestätigung', files: 'Unterlagen hochladen', done: 'Erledigt', open: 'Offen',
      team: 'Teamübersicht', queue: 'Eingang', archive: 'Archiv', today: 'Heute fällig',
      task: 'Aufgabe', owner: 'Zuständig', due: 'Frist', meeting: 'Termin bestätigen',
      review: 'Unterlagen prüfen', reply: 'Anfrage beantworten', ops: 'Betrieb', support: 'Service',
    },
    project: 'Fallstudie ansehen',
    concept: 'Konzept ansehen',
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
    dashboard: {
      customer: 'Customer portal', overview: 'Overview', documents: 'Documents', next: 'Next appointment',
      appointment: 'Initial consultation', time: '10:30 – 11:00 AM', month: 'May', requests: 'My requests',
      confirmation: 'Appointment confirmation', files: 'Upload documents', done: 'Complete', open: 'Open',
      team: 'Team workspace', queue: 'Inbox', archive: 'Archive', today: 'Due today',
      task: 'Task', owner: 'Assigned to', due: 'Due', meeting: 'Confirm appointment',
      review: 'Check documents', reply: 'Respond to request', ops: 'Operations', support: 'Service',
    },
    project: 'View case study',
    concept: 'Explore the concept',
    faq: 'Frequently asked questions.',
    guide: 'Web app costs and alternatives',
    cost: 'Web app development costs in Switzerland',
    mobile: 'Mobile apps for iOS and Android',
    website: 'Web design for your company site',
    end: 'Which workflow would you like to simplify?',
    next: 'Describe a typical booking, request or approval. We’ll use it to decide what your first release needs to do.',
  },
};

const projectIds = ['transpara', 'customer-portal', 'team-workflow'];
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

function customerOverview(t) {
  return `<div class="portal-ui-visit">
    <div class="portal-ui-date">${e(t.month)}<b>16</b></div>
    <div>${e(t.next)}<strong>${e(t.appointment)}</strong>${e(t.time)}</div>
    ${solarIcon('alt-arrow-right')}
  </div>
  <strong class="portal-ui-heading">${e(t.requests)}</strong>
  <div class="portal-ui-row">${solarIcon('document-text')}${e(t.files)}<span class="portal-ui-status">${e(t.open)}</span></div>
  <div class="portal-ui-row">${solarIcon('calendar')}${e(t.confirmation)}<span class="portal-ui-status is-done">${e(t.done)}</span></div>`;
}

function teamQueue(t) {
  const tasks = [[t.meeting, 'LS', t.support, '09:30'], [t.review, 'MK', t.ops, '11:00'], [t.reply, 'LS', t.support, '14:00']];
  return `<strong class="portal-ui-heading">${e(t.today)} <span>${tasks.length}</span></strong>
    <div class="portal-ui-line portal-ui-labels"><span>${e(t.task)}</span><span>${e(t.owner)}</span><span>${e(t.due)}</span></div>
    ${tasks.map(([task, initials, team, due]) => `<div class="portal-ui-line">
      <span>${e(task)}</span><span><b class="portal-ui-avatar">${initials}</b>${e(team)}</span><span>${solarIcon('clock-circle')}${due}</span>
    </div>`).join('')}`;
}

export function portalDashboard(locale, index) {
  const t = copy[locale].dashboard;
  const internal = index === 2;
  return `<div class="portal-still"><div class="portal-ui portal-ui--${index}">
    <div class="portal-ui-bar">
      ${solarIcon(internal ? 'checklist' : 'shield-check')}<b>${e(internal ? t.team : t.customer)}</b>
      <span>${e(internal ? t.queue : t.overview)}</span>${e(internal ? t.archive : t.documents)}
      <b class="portal-ui-avatar">${internal ? 'LS' : 'NR'}</b>
    </div>
    <div class="portal-ui-body">${internal ? teamQueue(t) : customerOverview(t)}</div>
  </div></div>`;
}

export function portalServiceSections(locale) {
  const t = copy[locale];
  return [
    { heading: t.process, items: t.cards.map(([, title, text]) => title + ': ' + text) },
    { heading: t.story, text: t.intro },
    ...t.chapters.map(([label, name, title, text], i) => ({
      heading: name, text: title + ' ' + text, id: projectIds[i], label: i ? t.concept : t.project,
    })),
    { heading: t.guide, links: [
      { label: t.cost, href: getPage('web-app-cost')[locale].path },
      { label: t.mobile, href: getPage('app-development')[locale].path },
      { label: t.website, href: getPage('web-development')[locale].path },
    ] },
  ];
}

export function serviceSpec(page, local, base, locale) {
  const t = copy[locale];
  return {
    label: t.kicker, quote: t.cta, workLink: t.jump, process: t.process, cards: t.cards,
    work: t.story, workIntro: t.intro, workAnchor: 'portal-work', faq: t.faq,
    cta: t.end, next: t.next, preview: bookingPreview(locale),
    switcher: appSwitcher(page.id, locale, base),
    projectMarkup: projectCards(t.chapters.map(([category, name, description], i) => ({
        id: projectIds[i], name, anchor: `portal-case-${i + 1}`, category, description,
        label: i ? t.concept : t.project,
        visual: i ? portalDashboard(locale, i) : portalImage(base, 'loading="lazy" decoding="async"'),
      })), locale, base),
    guide: `<div class="app-guide"><h3>${e(t.guide)}</h3><a href="${route('web-app-cost',locale,base)}">${e(t.cost)} ↗</a><a href="${route('app-development',locale,base)}">${e(t.mobile)} ↗</a><a href="${route('web-development',locale,base)}">${e(t.website)} ↗</a></div>`,
  };
}
