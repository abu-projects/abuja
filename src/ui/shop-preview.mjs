import { escape, getPage, href } from '../seo/site.mjs';

export const shopMenu = 'assets/imgs/work/weshop-menu.webp';

export function shopVisual(id, locale, base, lazy = false) {
  const de = locale === 'de';
  const shop = getPage(id)[locale];
  const app = id === 'naturprodukte';
  const secondary = app ? 'assets/imgs/work/ageba-app-en.webp' : shopMenu;
  const alt = app
    ? (de ? 'Produktkategorien in der Ageba Press App' : 'Product categories in the Ageba Press app')
    : (de ? 'WeShop-Menü für Bestellungen, Produkte und Retouren' : 'WeShop menu for orders, products and returns');
  const caption = app
    ? (de ? 'Ageba Press · Webshop und App' : 'Ageba Press · Website and mobile app')
    : (de ? 'House of R-Martin · Shop und Verwaltungsmenü' : 'House of R-Martin · Storefront and admin menu');
  return `<figure class="shop-views${app ? ' shop-views--app' : ''}">
    <div>
      <img src="${escape(href(shop.image, base))}" width="${shop.imageWidth}" height="${shop.imageHeight}" alt="${escape(shop.imageAlt)}" ${lazy ? 'loading="lazy"' : 'fetchpriority="high"'} />
      <img src="${escape(href('/' + secondary, base))}" width="${app ? 853 : 286}" height="${app ? 1844 : 788}" ${lazy ? 'loading="lazy"' : ''} alt="${alt}" />
    </div>
    <figcaption>${caption}</figcaption>
  </figure>`;
}

export function shopPreview(locale, base) {
  const t = (de, en) => locale === 'de' ? de : en;
  const shop = getPage('mode-shop')[locale];
  const path = id => escape(href(getPage(id)[locale].path, base));
  return `<section id="weshop" class="section shop-preview" aria-labelledby="shop-heading">
    <div class="wrap shop-layout">
      <div>
        <p class="kicker">WeShop · ABUJA</p>
        <h2 id="shop-heading" class="editorial-heading">${t('Dein Shop,', 'Your store,')} <span class="title-accent">${t('deine Marke.', 'your brand.')}</span></h2>
        <p>${t('Wir passen WeShop an deine Marke und dein Sortiment an. Du verwaltest Produkte, Bestellungen und Retouren an einem Ort. Brauchst du eigene Preisregeln oder eine Anbindung an dein Lager?', 'We tailor WeShop to your brand and catalogue. You manage products, orders and returns in one place. Need custom pricing or a connection to your inventory system?')} <a class="inline-link" data-service-click="ecommerce" href="${path('ecommerce')}">${t('Wir entwickeln deinen Shop auch individuell.', 'We also build custom stores.')}</a></p>
        <div class="actions">
          <a class="pill" data-portfolio-click="mode-shop" target="_blank" rel="noopener noreferrer" href="${escape(shop.externalUrl)}">${t('Shop-Demo öffnen', 'Try the store demo')}</a>
          <a class="sub-link" data-portfolio-click="mode-shop" href="${path('mode-shop')}">${t('House of R-Martin ansehen', 'Explore House of R-Martin')}</a>
        </div>
      </div>
      <img class="shop-illustration" src="/assets/imgs/work/abu-custom-store.webp" alt="${t('Illustration von Abu beim Gestalten eines Keramikshops für Desktop und Smartphone.', 'Illustration of Abu designing a ceramics store for desktop and mobile.')}" width="1080" height="865" loading="lazy" decoding="async" />
    </div>
  </section>`;
}

// A fictional order keeps internal shop records out of static pages.
export function orderExample(locale) {
  const t = (de, en) => locale === 'de' ? de : en;
  const steps = [
    [t('Eingang', 'Received'), t('Bezahlt', 'Paid'), t('Offen', 'Pending'), '4 → 3', t('Eine Kundin bezahlt einen Artikel. Im Lager sind noch drei Stück verfügbar.', 'A customer pays for one item. Three units remain in stock.')],
    [t('Versand', 'Dispatch'), t('Bezahlt', 'Paid'), t('Versandt', 'Dispatched'), '3', t('Das Team hinterlegt die Sendungsnummer. Der Lagerbestand wurde bereits beim Kauf angepasst.', 'The team adds a tracking number. Stock was adjusted at purchase.')],
    [t('Retoure', 'Return'), t('Erstattet', 'Refunded'), t('Zurück', 'Returned'), '3 → 4', t('In diesem Beispiel prüft das Team den Artikel und nimmt ihn nach der Erstattung wieder ins Lager auf.', 'In this example, staff check the item and return it to stock after the refund.')],
  ];
  const labels = [t('Zahlung','Payment'),t('Versand','Delivery'),t('Lagerbestand','Stock')];
  return `<section class="order-example" aria-labelledby="order-heading">
    <p class="kicker">${t('Verwaltung · Beispieldaten', 'Admin workflow · Sample data')}</p>
    <h2 id="order-heading">${t('Eine Bestellung in drei Schritten', 'One order in three steps')}</h2>
    <p>${t('Was ändert sich, wenn die Kundin ihre Bestellung zurückschickt? Verfolge hier ein Beispiel vom Kauf bis zur Erstattung.', 'What changes when a customer returns an order? Follow this example from purchase to refund.')}</p>
    ${steps.map(([name,payment,delivery,stock,note], i) => `<details ${i===0?'open':''}>
      <summary>${i+1}. ${name}</summary>
      <dl>${[payment,delivery,stock].map((value,j) => `<div><dt>${labels[j]}</dt><dd>${value}</dd></div>`).join('')}</dl>
      <p>${note}</p></details>`).join('')}
  </section>`;
}
