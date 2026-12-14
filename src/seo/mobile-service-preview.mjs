import { escape, getPage, href } from './site.mjs';

export const previewAssets = ['assets/imgs/work/rail-workshop.webp', 'assets/imgs/work/rail-model.webp'];

export function appSwitcher(current, locale, base) {
  const de = locale === 'de';
  const tabs = [
    ['app-development', de ? 'Mobile Apps' : 'Mobile apps'],
    ['web-apps', de ? 'Web-Apps & Kundenportale' : 'Web apps & customer portals'],
  ];
  return `<nav class="app-switcher" aria-label="${de ? 'App-Typ' : 'App type'}">${tabs.map(([id, name]) =>
    `<a href="${escape(href(getPage(id)[locale].path, base))}"${current === id ? ' aria-current="page"' : ` data-service-click="${id}"`}>${escape(name)}</a>`
  ).join('')}</nav>`;
}

// These illustrations describe a fictional journey. All meaningful steps also appear in the caption.
export function appPreview(locale, screens, caption) {
  return `<div class="preview-track"><figure class="app-preview">
    <div class="app-hero-stage" aria-hidden="true"><div class="app-deck">${screens.map((screen, index) =>
      `<div class="app-panel" data-preview-step="${index}">${screen}</div>`
    ).join('')}</div></div>
    <figcaption>${locale === 'de' ? 'Konzept' : 'Concept'} · ${escape(caption)}</figcaption>
  </figure></div>`;
}

export function shopAppPreview(locale, base) {
  const de = locale === 'de';
  const image = i => `<img src="${escape(href('/' + previewAssets[i], base))}" alt="" decoding="async">`;
  return appPreview(locale, [
    `<div class="bike-photo">${image(0)}</div><small>01 / 03</small><b>${de ? 'Handgefertigt' : 'Handcrafted'}</b><span>${de ? 'Modelle entdecken' : 'Explore bikes'} →</span>`,
    `<div class="bike-photo bike-detail">${image(1)}</div><small>02 / 03</small><b>Trail 29″</b><div class="bike-sizes"><i>S</i><i>M</i><i>L</i></div><span>${de ? 'Bestellen' : 'Order'} →</span>`,
    `<div class="bike-success">✓</div><small>03 / 03</small><b>${de ? 'Bestellung bestätigt' : 'Order confirmed'}</b><span>Trail 29″ · M</span>`,
  ], de ? 'Vom ersten Blick aufs Bike bis zur Bestellung' : 'From browsing bikes to placing an order');
}
