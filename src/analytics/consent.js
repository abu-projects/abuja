import { CONSENT_KEY, parseConsent } from './core.js';

const labels = {
  de: {
    title: 'Cookie-Einstellungen',
    summary: 'Mit deiner Zustimmung nutzen wir Google Analytics, um zu verstehen, welche Seiten und Angebote hilfreich sind.',
    inactive: 'Auf dieser Website ist derzeit keine optionale Webanalyse aktiv.',
    essential: 'Notwendig',
    necessary: 'Speichert deine Auswahl. Die Navigation und der Kontakt funktionieren auch ohne Webanalyse.',
    analytics: 'Webanalyse',
    details: 'Google Analytics misst Seitenaufrufe und Interaktionen.',
    accept: 'Ja',
    reject: 'Nein',
    question: 'Analyse-Cookies?',
    save: 'Auswahl speichern',
    close: 'Schliessen',
    privacy: 'Datenschutzerklärung',
    privacyRoute: 'datenschutz/',
  },
  en: {
    title: 'Cookie settings',
    summary: 'With your permission, we use Google Analytics to learn which pages and services are helpful.',
    inactive: 'Optional analytics is currently disabled on this site.',
    essential: 'Essential',
    necessary: 'Stores your choice. You can browse and contact us with analytics switched off.',
    analytics: 'Analytics',
    details: 'Google Analytics measures page views and interactions.',
    accept: 'Yes',
    reject: 'No',
    question: 'Analytics cookies?',
    save: 'Save choices',
    close: 'Close',
    privacy: 'Privacy policy',
    privacyRoute: 'en/privacy/',
  },
};

export function mountConsent({ language, enabled, onChange, privacyHref }) {
  const copy = language === 'en' ? labels.en : labels.de;
  let current = null;

  function read() {
    try {
      return parseConsent(localStorage.getItem(CONSENT_KEY));
    } catch {
      return current;
    }
  }

  function sync() {
    const choice = read();
    if (choice === current) return;
    current = choice;
    if (checkbox) checkbox.checked = current === true;
    banner.hidden = !enabled || current !== null;
    onChange(enabled && current === true);
  }

  function save(choice) {
    current = enabled && choice;
    try {
      localStorage.setItem(CONSENT_KEY, JSON.stringify({ analytics: current, savedAt: Date.now() }));
    } catch {
      // Consent applies to this page when storage is unavailable.
    }
    banner.hidden = true;
    if (dialog.open) dialog.close();
    onChange(current);
  }

  function customize() {
    if (checkbox) checkbox.checked = current === true;
    if (!dialog.open) dialog.showModal();
  }

  const settings = document.querySelector('[data-cookie-settings]');
  if (settings) {
    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'cookie-settings-trigger';
    trigger.textContent = copy.title;
    trigger.addEventListener('click', customize);
    settings.append(trigger);
  }

  const banner = document.createElement('aside');
  banner.className = 'cookie-banner';
  banner.hidden = true;
  banner.setAttribute('aria-labelledby', 'cookie-banner-title');
  banner.innerHTML = `
    <h2 id="cookie-banner-title">${copy.question}</h2>
    <div class="cookie-actions">
      <button type="button" data-choice="accept">${copy.accept}</button>
      <button type="button" data-choice="reject">${copy.reject}</button>
      <button type="button" data-choice="settings" aria-label="${copy.title}" title="${copy.title}">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
          <path d="M3 7h4m6 0h8M3 17h8m6 0h4"/><circle cx="10" cy="7" r="3"/><circle cx="14" cy="17" r="3"/>
        </svg>
      </button>
    </div>`;
  banner.querySelector('[data-choice="accept"]').addEventListener('click', () => save(true));
  banner.querySelector('[data-choice="reject"]').addEventListener('click', () => save(false));
  banner.querySelector('[data-choice="settings"]').addEventListener('click', customize);
  document.body.append(banner);

  const dialog = document.createElement('dialog');
  dialog.className = 'cookie-dialog';
  dialog.setAttribute('aria-labelledby', 'cookie-dialog-title');
  dialog.innerHTML = `
    <form method="dialog">
      <h2 id="cookie-dialog-title">${copy.title}</h2>
      <p>${enabled ? copy.summary : copy.inactive}</p>
      <dl>
        <dt>${copy.essential}</dt>
        <dd>${copy.necessary}</dd>
      </dl>
      ${enabled ? `<label class="cookie-option"><input type="checkbox" aria-describedby="cookie-option-details"> ${copy.analytics}</label>
      <p id="cookie-option-details">${copy.details}</p>` : ''}
      <p><a data-cookie-privacy>${copy.privacy}</a></p>
      <div class="cookie-actions">
        ${enabled ? `<button type="button" data-choice="save">${copy.save}</button>` : ''}
        <button type="submit" autofocus>${copy.close}</button>
      </div>
    </form>`;
  dialog.querySelector('[data-cookie-privacy]').href = privacyHref ?? '/' + copy.privacyRoute;
  const checkbox = dialog.querySelector('input');
  dialog.querySelector('[data-choice="save"]')?.addEventListener('click', () => save(checkbox.checked));
  document.body.append(dialog);

  banner.hidden = !enabled;
  if (enabled) {
    sync();
    window.addEventListener('storage', (event) => {
      if (event.key === CONSENT_KEY || event.key === null) sync();
    });
    window.addEventListener('pageshow', (event) => { if (event.persisted) sync(); });
  }
}
