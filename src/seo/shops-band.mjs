import { shopVisual } from '../ui/shop-preview.mjs';
import { escape, getPage, href } from './site.mjs';

function storefront(local, base, de) {
  const photo = `<img src="${escape(href(local.image, base))}" alt="" width="${local.imageWidth}" height="${local.imageHeight}" fetchpriority="high" decoding="async">`;
  const description = de
    ? 'Beispiel für einen Mode-Shop. Ein Leinenhemd in Grösse M kommt in den Warenkorb und ist bereit für die Kasse.'
    : 'Example fashion shop. A linen shirt in size M moves into the bag, ready for checkout.';
  return `<div class="linen-scene" role="img" aria-label="${description}">
    <div class="linen-window">
      <div class="portal-chrome"><i></i><i></i><i></i><span></span></div>
      <div class="linen-nav"><b>House of R-Martin</b>${de ? 'Kollektion' : 'Collection'}
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5 7h14l2 14H3zM9 9V5a3 3 0 0 1 6 0v4"/></svg>
      </div>
      <div class="linen-look">
        <div>
          <small>${de ? 'SOMMER' : 'SUMMER'}</small>
          <strong>${de ? 'Leinen für warme Tage' : 'The Linen Edit'}</strong>
          <span>Lookbook →</span>
        </div>
        <div class="linen-photo">${photo}</div>
      </div>
    </div>
    <div class="linen-drawer">
      <div class="linen-switch">
        <b>${de ? 'Produkt' : 'Product'}</b>
        <b>${de ? 'Warenkorb' : 'Your bag'} · 1</b>
      </div>
      <div class="linen-item">
        <div class="linen-swatch">${photo}</div>
        <div><b>${de ? 'Leinenhemd' : 'Linen shirt'}</b><br>CHF 129.00</div>
      </div>
      <div class="linen-sizes"><span>${de ? 'Grösse' : 'Size'}</span><i>S</i><i>M</i><i>L</i></div>
      <div class="linen-buy linen-switch">
        <b>${de ? 'In den Warenkorb' : 'Add to bag'}</b>
        <b>${de ? 'Zur Kasse' : 'Checkout'} →</b>
      </div>
    </div>
  </div>`;
}

export function serviceSpec(page, local, base, locale) {
  const de = locale === 'de';
  const { landing } = local;
  const [offer, process, ...examples] = local.sections;
  const { demo, benefits, steps } = landing;
  const tags = de ? ['Mode · WeShop', 'Webshop & App'] : ['Fashion · WeShop', 'Website & mobile app'];
  const names = [landing.projectName, 'Ageba Press'];
  return {
    label: de ? 'ONLINESHOPS' : 'ONLINE SHOPS',
    heading: local.heading + '.',
    intro: de
      ? 'Starte mit WeShop oder lass uns einen Shop entwickeln, der zu deinem Sortiment, deinen Preisen und deinem Bestellablauf passt.'
      : 'Launch with WeShop or build a custom shop around your products, pricing and orders.',
    quote: de ? 'Shop planen' : 'Plan my shop',
    workLink: demo.label,
    workUrl: getPage(demo.id)[locale].externalUrl,
    workId: demo.id,
    hero: storefront(local, base, de),
    process: de ? 'Welcher Shop passt zu deinem Betrieb?' : 'Which shop fits your business?',
    cards: landing.cards.map((name, i) => [page.offerIcons[i], name, offer.items[i]]),
    afterCards: `<details class="shop-operations">
      <summary>${escape(landing.benefitHeading)}</summary>
      <ul class="shop-benefits" role="list">${benefits.map(([title, text]) =>
        `<li><h3>${escape(title)}</h3><p>${escape(text)}</p></li>`).join('')}</ul>
    </details>`,
    work: de ? 'Onlineshops aus dem Portfolio von Abu Designs.' : 'Online shops from the Abu Designs portfolio.',
    projects: examples.map(({ id, text, label }, i) => {
      const entry = getPage(id)[locale];
      return {
        id, text, label, name: names[i], tag: tags[i], url: entry.path,
        visual: shopVisual(id, locale, base, true), showDemo: true,
      };
    }),
    afterWork: `<section class="shop-handover">
      <h2>${escape(process.heading)}</h2>
      <p>${escape(process.text)}</p>
      <ol class="service-steps">${steps.map((step, i) =>
        `<li><span aria-hidden="true">${i + 1}</span><strong>${escape(step)}</strong><p>${escape(process.items[i])}</p></li>`).join('')}</ol>
    </section>`,
    cta: de ? 'Was verkaufst du?' : 'What do you sell?',
    next: landing.next,
  };
}
