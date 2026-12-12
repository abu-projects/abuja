import { solarIcon } from '../ui/solar-icons.mjs';
import { escape, getPage, href, locales } from './site.mjs';
import { guides, horizons, maxCost } from './guide-tools-model.mjs';

function calculator(kind, t, locale) {
  const guide = guides[kind];
  const title = kind === 'shop' ? t('Onlineshop-Kostenrechner', 'Online shop cost calculator') : t('Website-Kostenrechner', 'Website cost calculator');
  const note = kind === 'shop'
    ? t('Die monatlichen Richtwerte umfassen Hosting, Lizenzen und Grundwartung. Zahlungsgebühren und Marketing kommen dazu.',
      'Monthly reference figures cover hosting, licences and basic maintenance. Payment fees and marketing are extra.')
    : t('Die Richtwerte für den Aufbau beziehen sich auf Agenturen. Für den Betrieb einer KMU-Website gilt als Richtwert der Einstiegspreis von CHF 600 pro Jahr.',
      'Default build costs reflect agency rates. The monthly reference for an SME site uses the starting figure of CHF 600 per year.');
  const amount = (id, label) => `<label>${label}<input id="${id}" type="number" inputmode="numeric" min="0" max="${maxCost}" step="1" aria-describedby="cost-help cost-error" /></label>`;
  return `<section class="guide-calculator" id="cost-calculator" data-market="${kind}" aria-labelledby="cost-title">
    <h2 id="cost-title">${title}</h2>
    <p><strong>${t('Schweizer Richtwerte von', 'Swiss market estimates from')} ${guide.name}.</strong> ${t('Die Zahlen sind keine Offerte von ABUJA. Du kannst eigene Beträge eingeben oder eine individuelle Offerte anfragen.', 'These figures are independent of ABUJA pricing. Enter your own amounts or request a tailored quote.')}</p>
    <div class="guide-budget">
      <div>
        <div class="guide-fields">
          <label>${t('Umfang', 'Project scope')}
            <select id="cost-scope">${guide.scenarios.map((item, i) => `<option value="${i}">${escape(item[locale])}</option>`).join('')}</select>
          </label>
          <label>${t('Zeitraum', 'Planning period')}
            <select id="cost-period">${horizons.map(n => `<option value="${n}">${n} ${n === 1 ? t('Jahr', 'year') : t('Jahre', 'years')}</option>`).join('')}</select>
          </label>
          ${amount('cost-build', t('Aufbau in CHF', 'Build in CHF'))}
          ${amount('cost-monthly', t('Monatlich in CHF', 'Monthly in CHF'))}
        </div>
        <p class="guide-note" id="cost-help">${t('Trage eigene Beträge in ganzen Franken ein oder lass die Felder für die Richtwerte leer.', 'Enter your own costs in whole francs or leave either field blank to use its reference value.')}</p>
        <p id="cost-error" role="alert" class="guide-error" hidden>${t('Bitte gib ganze Franken von 0 bis 9’999’999 ein.', 'Use whole francs from 0 to 9,999,999.')}</p>
      </div>
      <div class="guide-total" role="status" aria-atomic="true">
        <span>${t('Gesamtkosten', 'Total cost')} · <span data-term></span></span>
        <strong data-total></strong>
        <dl>
          <div><dt>${t('Einmalig', 'One-off')}<small data-build-source></small></dt><dd data-build></dd></div>
          <div><dt>${t('Pro Monat', 'Monthly')}<small data-monthly-source></small></dt><dd data-running></dd></div>
        </dl>
      </div>
    </div>
    <p class="guide-note">${note} ${t('Keine separate MWST-Berechnung. Quelle der Richtwerte', 'VAT is not calculated separately. Source of default figures')} &middot; <a href="${guide.url}">${guide.name} (2026, ${t('Deutsch', 'German')})</a></p>
  </section>`;
}

function briefFields(service, local, t) {
  const topics = {
    'web-development': [
      [t('Seiten und Inhalte', 'Pages and content'), t('z. B. 8 Seiten, Texte vorhanden', 'e.g. 8 pages, copy ready')],
      [t('Funktionen und Schnittstellen', 'Features and integrations'), t('z. B. Terminbuchung, CRM', 'e.g. bookings, CRM')],
    ],
    ecommerce: [
      [t('Produkte und Varianten', 'Products and variants'), t('z. B. 50 Artikel in 3 Grössen', 'e.g. 50 items in 3 sizes')],
      [t('Schnittstellen', 'Integrations'), t('z. B. Kasse, Versand, Lager', 'e.g. till, shipping, stock')],
    ],
    'app-development': [
      [t('Geräte und Plattformen', 'Devices and platforms'), t('z. B. iOS, Android', 'e.g. iOS, Android')],
      [t('Rollen und Aufgaben', 'Roles and tasks'), t('Wer darf was bearbeiten?', 'Who can edit what?')],
    ],
    'web-apps': [
      [t('Ablauf und Rollen', 'Workflow and roles'), t('z. B. Kunde bucht, Team bestätigt', 'e.g. customer requests, staff approve')],
      [t('Vorhandene Systeme', 'Existing systems'), t('z. B. Kalender oder CRM', 'e.g. calendar or CRM')],
    ],
    'ux-ui-design': [
      [t('Ablauf', 'User journey'), t('z. B. vom Warenkorb zur Zahlung', 'e.g. basket to payment')],
      [t('Stolperstellen', 'Pain points'), t('Wo brechen Nutzer ab?', 'Where do users drop out?')],
    ],
    'branding-marketing': [
      [t('Vorhandenes Material', 'Existing brand assets'), t('z. B. Logo, Farben, Texte', 'e.g. logo, colours, copy')],
      [t('Einsatzorte', 'Channels'), t('z. B. Website, Broschüre, Laden', 'e.g. website, brochure, shop')],
    ],
  };
  const fields = [
    [t('Ziel', 'Goal'), t('Was soll sich verbessern?', 'What should improve?')],
    [t('Zielgruppe', 'Audience'), t('Wen möchtest du erreichen?', 'Who are you trying to reach?')],
    ...(topics[service] ?? []),
    [t('Bevorzugte Lösung', 'Preferred approach'), local.landing?.cards],
    [t('Sprachen', 'Languages'), t('z. B. Deutsch und Französisch', 'e.g. German and French')],
    [t('Wunschtermin', 'Target date'), t('Wann soll es losgehen?', 'When do you want to launch?')],
    [t('Budget', 'Budget'), t('Welche Summe planst du ein?', 'What can you spend?')],
  ];
  return fields.map(([label, hint]) => {
    if (!hint) return '';
    const attributes = `autocomplete="off" data-field="${escape(label)}"`;
    const control = Array.isArray(hint)
      ? `<select ${attributes}><option value="">${t('Noch offen', 'Undecided')}</option>${hint.map(item => `<option>${escape(item)}</option>`).join('')}</select>`
      : `<input type="text" ${attributes} maxlength="350" placeholder="${escape(hint)}" />`;
    return `<label>${escape(label)}${control}</label>`;
  }).join('');
}

function brief(service, showEstimate, t, locale, base) {
  const local = service[locale];
  const project = service.id === 'web-development' ? 'Website' : local.enquiryTopic ?? local.heading;
  return `<details class="guide-brief" id="project-brief">
    <summary>${solarIcon('document-text')}${t('Projektbriefing erstellen', 'Create a project brief')}</summary>
    <div class="guide-draft">
      <p>${t('Fülle nur aus, was du schon weisst. Dein Entwurf bleibt in diesem Tab. Du kannst ihn vor dem Versand prüfen.', 'Fill in what you know. Your draft stays in this tab. You can review it before sending.')}</p>
      <div class="guide-fields">${briefFields(service.id, local, t)}</div>
      ${showEstimate ? `<label class="guide-include"><input type="checkbox" id="include-cost" autocomplete="off" />${t('Rechenbeispiel mit Quellen ins Briefing übernehmen. ABUJA erstellt die Offerte separat.', 'Include the planning example and its sources in my brief. ABUJA quotes separately.')}</label>` : ''}
      <label>${t('Dein Briefing', 'Your brief')}<textarea id="brief-preview" readonly rows="6" autocomplete="off" data-project="${escape(project)}"></textarea></label>
      <div class="guide-actions">
        <a class="pill" data-contact href="${escape(href(locales[locale].home + '#contact-form', base))}">${t('In Anfrage übernehmen', 'Add to enquiry')} ${solarIcon('alt-arrow-right')}</a>
        <button type="button" data-copy>${t('Kopieren', 'Copy')}</button>
        <button type="button" data-download>${t('Als TXT speichern', 'Download TXT')}</button>
      </div>
      <div class="guide-note" data-feedback role="status"></div>
    </div>
  </details>`;
}

function checklist(t) {
  return `<section id="checklist-progress" class="guide-tools guide-progress" aria-labelledby="progress-heading" hidden>
    <h2 id="progress-heading">${t('Dein Fortschritt', 'Your progress')}</h2>
    <div class="guide-meter">
      <progress aria-labelledby="progress-heading"></progress><strong role="status"></strong>
    </div>
    <div class="guide-actions">
      <button type="button" class="pill" data-print>${t('Checkliste drucken', 'Print checklist')}</button>
      <button type="button" data-reset>${t('Zurücksetzen', 'Reset')}</button>
      <span class="guide-note" data-storage role="status"></span>
    </div>
  </section>`;
}

export function renderGuideTools(page, locale, base = '/') {
  const t = (de, en) => locale === 'de' ? de : en;
  if (page.id === 'website-relaunch') return checklist(t);
  const kind = page.id === 'website-cost' ? 'web' : page.id === 'online-store-cost' ? 'shop' : null;
  if (!kind && page.type !== 'service') return '';
  const service = kind ? getPage(kind === 'web' ? 'web-development' : 'ecommerce') : page;
  return `<div class="guide-tools" hidden>
    ${kind ? calculator(kind, t, locale) : ''}
    ${brief(service, Boolean(kind), t, locale, base)}
  </div><noscript>${t('Aktiviere JavaScript für die interaktiven Planungshilfen.', 'Enable JavaScript for the interactive planning tools.')}</noscript>`;
}
