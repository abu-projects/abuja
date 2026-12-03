// Shared static process composition. No portraits or extra runtime code.
const icons = {
  conversation: '<path d="M21 11a8 8 0 0 1-8 8H7l-5 3 2-6a8 8 0 1 1 17-5Z"/><path d="M8 10h8m-8 4h5"/>',
  layers: '<path d="m12 3 10 5-10 5L2 8Zm-10 9 10 5 10-5M2 16l10 5 10-5"/>',
  code: '<path d="m7 6-6 6 6 6m10-12 6 6-6 6M14 3l-4 18"/>',
  launch: '<path d="M14 5c3-2 6-2 7-2 0 1 0 4-2 7l-7 7-5-5Zm-7 7-4 1 1-6 7-1m1 11 1 4 6-1 1-7M6 16l-3 3m5-1-4 4"/><circle cx="16" cy="8" r="2"/>',
  checklist: '<rect x="3" y="2" width="18" height="20" rx="3"/><path d="m6 8 1.5 1.5L10 6m3 2h5M6 14l1.5 1.5L10 12m3 2h5M6 19h12"/>',
};
const icon = (name) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;

const copy = {
  de: {
    eyebrow: 'Ablauf', heading: 'Von der Idee bis zum <span class="title-accent">Launch.</span>',
    description: 'Wir stimmen jeden Schritt mit dir ab. Vom ersten Gespräch bis zur Übergabe.',
    steps: [
      ['Kennenlernen', 'Du erzählst Tanja von deinem Unternehmen, deiner Zielgruppe und deinem Ziel.'],
      ['Umfang klären', 'Gemeinsam legen wir Funktionen, Inhalte, Kosten und Meilensteine fest.'],
      ['Gestalten &amp; entwickeln', 'Du probierst erste Entwürfe aus. Dein Feedback fliesst in die Gestaltung und Entwicklung ein.'],
      ['Testen &amp; veröffentlichen', 'Wir prüfen die wichtigsten Abläufe und zeigen dir bei der Übergabe, wie du dein Produkt betreust.'],
    ],
  },
  en: {
    eyebrow: 'Process', heading: 'From first idea to <span class="title-accent">launch.</span>',
    description: 'We work with you at every step, from the first conversation to handover.',
    steps: [
      ['Meet', 'Tell Tanja about your business, your audience and what you want to achieve.'],
      ['Agree on the scope', 'Together we agree on features, content, cost and milestones.'],
      ['Design and build', 'Try the early designs and prototypes. Your feedback shapes what we build.'],
      ['Test and launch', 'We test the main journeys and walk you through running the finished product.'],
    ],
  },
};

function ProcessArtwork() {
  return `<div class="process-art" aria-hidden="true">
    <svg class="process-orbit" viewBox="0 0 480 520" fill="none"><ellipse cx="240" cy="275" rx="205" ry="175" transform="rotate(-25 240 275)"/><circle cx="64" cy="356" r="5"/><circle cx="381" cy="113" r="5"/><circle cx="411" cy="339" r="5"/></svg>
    <div class="process-laptop"><div class="process-screen"><img src="/assets/imgs/work/rail-screen.webp" width="1300" height="573" alt="" loading="lazy" /></div><img class="process-frame" src="/assets/imgs/devices/macbook-pro.webp" width="4256" height="2834" alt="" loading="lazy" /></div>
    <span class="process-tile process-tile--conversation">${icon('conversation')}</span>
    <span class="process-tile process-tile--layers">${icon('layers')}</span>
    <span class="process-tile process-tile--checklist">${icon('checklist')}</span>
    <span class="process-tile process-tile--code">${icon('code')}</span>
    <span class="process-tile process-tile--launch">${icon('launch')}</span>
  </div>`;
}

export function renderProcess(locale = 'de') {
  const content = copy[locale === 'en' ? 'en' : 'de'];
  const stepIcons = ['conversation', 'layers', 'code', 'launch'];
  return `<div class="wrap process-layout">
    <div class="split-intro process-intro"><p class="kicker editorial-kicker">${content.eyebrow}</p><h2 class="editorial-heading" id="process-heading">${content.heading}</h2><p>${content.description}</p></div>
    ${ProcessArtwork()}
    <ol class="steps process-steps">${content.steps.map(([heading, description], index) => `<li><h3>${heading}</h3><p>${description}</p><span class="process-step-icon" aria-hidden="true">${icon(stepIcons[index])}</span></li>`).join('')}</ol>
  </div>`;
}
