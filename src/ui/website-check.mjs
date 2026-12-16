import { solarIcon } from './solar-icons.mjs';

const copy = {
  de: {
    url: 'https://check.abuja.ch/',
    label: 'Kostenloser Website-Check',
    title: 'Wie einfach ist eine Anfrage auf dem Handy?',
    body: 'Teste auf deiner Website den Weg zur Offerte oder zur Terminbuchung. Dein Bericht zeigt dir mit Bildschirmfotos, wo es hakt und was du verbessern kannst.',
    action: 'Website kostenlos prüfen',
    sample: 'Beispiel aus unserem Bericht',
    finding: 'Der Cookie-Hinweis nimmt 27 % der ersten Bildschirmansicht ein.',
    fix: 'Kürze den Text und lass beide Auswahlmöglichkeiten gleich gut sichtbar.',
  },
  en: {
    url: 'https://check.abuja.ch/en',
    label: 'Free website check',
    title: 'How easy is it to get in touch on mobile?',
    body: 'Test how customers request a quote or book an appointment on your website. Get a report with screenshots showing where they might get stuck and what you can improve.',
    action: 'Check my website for free',
    sample: 'Example from our report',
    finding: 'The cookie notice takes up 27% of the first screen.',
    fix: 'Shorten the text and keep both consent options equally visible.',
  },
};

export function websiteCheck(locale) {
  const t = copy[locale];
  return `<section id="website-check" aria-labelledby="website-check-title">
    <div>
      <p class="check-label">${t.label}</p>
      <h2 id="website-check-title">${t.title}</h2>
      <p class="check-description">${t.body}</p>
      <a class="pill" href="${t.url}">${t.action} ${solarIcon('alt-arrow-right')}</a>
    </div>
    <figure>
      <figcaption>${solarIcon('checklist')} ${t.sample}</figcaption>
      <div class="check-observation"><span aria-hidden="true">27%</span><strong>${t.finding}</strong></div>
      <p>${t.fix}</p>
    </figure>
  </section>`;
}
