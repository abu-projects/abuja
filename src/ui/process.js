// Shared static process composition. No portraits or extra runtime code.
import { solarIcon } from './solar-icons.mjs';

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
    <div class="process-laptop"><div class="process-screen"><img src="/assets/imgs/work/rail-screen.webp" width="1300" height="573" alt="" loading="lazy" /></div><img class="process-frame" src="/assets/imgs/devices/macbook-pro-1280.webp" width="1280" height="853" alt="" loading="lazy" /></div>
    <span class="process-tile process-tile--conversation">${solarIcon('chat-round-line')}</span>
    <span class="process-tile process-tile--layers">${solarIcon('layers')}</span>
    <span class="process-tile process-tile--checklist">${solarIcon('checklist')}</span>
    <span class="process-tile process-tile--code">${solarIcon('code')}</span>
    <span class="process-tile process-tile--launch">${solarIcon('rocket')}</span>
  </div>`;
}

export function renderProcess(locale = 'de') {
  const content = copy[locale === 'en' ? 'en' : 'de'];
  const stepIcons = ['chat-round-line', 'layers', 'code', 'rocket'];
  return `<div class="wrap process-layout">
    <div class="split-intro process-intro"><p class="kicker editorial-kicker">${content.eyebrow}</p><h2 class="editorial-heading" id="process-heading">${content.heading}</h2><p>${content.description}</p></div>
    ${ProcessArtwork()}
    <ol class="steps process-steps">${content.steps.map(([heading, description], index) => `<li><h3>${heading}</h3><p>${description}</p><span class="process-step-icon">${solarIcon(stepIcons[index])}</span></li>`).join('')}</ol>
  </div>`;
}
