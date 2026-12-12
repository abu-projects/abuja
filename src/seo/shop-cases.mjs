const fashion = { image: '/assets/imgs/work/r-martin.webp', imageWidth: 680, imageHeight: 453 };
const shopDemo = { ...fashion, externalUrl: 'https://demo.abudesigns.com/' };
const naturalProducts = { image: '/assets/imgs/work/ageba.webp', imageWidth: 680, imageHeight: 213 };

export const shopCases = [
  {
    id: 'weshop', type: 'project', related: ['ecommerce', 'app-development'],
    de: {
      ...shopDemo,
      path: '/praxis/weshop/',
      title: 'WeShop-Demo · Vom Produkt zur Bestellung | ABUJA',
      heading: 'WeShop · Ein konfigurierbarer Onlineshop',
      description: 'Entdecke die öffentliche Shop-Demo und erfahre, wie das Team im Hintergrund Varianten, Lagerbestände, Bestellungen und Rücksendungen verwaltet.',
      intro: 'Mit WeShop verwaltest du Sortiment, Bestellungen und Retouren an einem Ort. Probiere die englische Shop-Demo von Abu Designs aus und sieh dir hier an, wie dein Team eine Bestellung bearbeitet.',
      imageAlt: 'House of R-Martin auf einem Laptop mit der Leinenkollektion im Onlineshop',
      externalLabel: 'WeShop-Demo auf Englisch öffnen',
      sections: [
        {
          heading: 'Ein Produkt auswählen',
          text: 'Öffne eine Kollektion, wähle einen Artikel und prüfe die verfügbaren Varianten. Lege eine Variante in den Warenkorb und ändere die Menge. Um die Auswahl zu testen, brauchst du keine Bestellung abzuschicken.',
        },
        {
          heading: 'Bestände verwalten',
          text: 'Das Team kann Produkte per CSV importieren, zu Kollektionen zusammenstellen und den Bestand pro Variante korrigieren. Der Shop prüft beim Checkout die ausgewählten Mengen.',
        },
        {
          heading: 'Eine Bestellung bearbeiten',
          text: 'Die interne Verwaltung trennt Zahlung und Versand. Das Team kann eine Notiz hinterlegen, die Sendungsnummer ergänzen und eine Retoure oder einen Umtausch bearbeiten. Diese Funktionen sind dem Team vorbehalten. In der öffentlichen Demo siehst du die Sicht der Kundschaft.',
        },
        {
          heading: 'Was sich für deinen Shop ändert',
          text: 'Für einen Schweizer Shop richten wir Gestaltung, Navigation und Sortiment ein. Welche Sprachen, Zahlungsarten und Versanddienste du brauchst, prüfen wir mit dir. Eine eigene Preislogik oder die Anbindung einer Warenwirtschaft planen wir separat.',
        },
      ],
    },
    en: {
      ...shopDemo,
      path: '/en/work/weshop/',
      title: 'WeShop demo · From product to order | ABUJA',
      heading: 'WeShop · A configurable online shop',
      description: 'Explore the public storefront and see how the team behind it handles product variants, stock, orders and returns.',
      intro: 'Manage your catalogue, orders and returns in WeShop. Try the customer view in the public demo by Abu Designs, then see how your team handles an order below.',
      imageAlt: 'House of R-Martin storefront displaying its linen collection on a laptop',
      externalLabel: 'Open the WeShop demo',
      sections: [
        {
          heading: 'Choose a product',
          text: 'Browse a collection, open an item and check the available options. Add a variant to the basket and change the quantity. You can try these steps without placing an order.',
        },
        {
          heading: 'Manage stock',
          text: 'Staff can import products from a CSV file, group them into collections and correct the stock count for each variant. The checkout checks the quantities in the basket.',
        },
        {
          heading: 'Handle the order',
          text: 'In the admin area, staff track payment and shipping separately. They can leave an internal note, add a tracking number and handle a return or exchange. These controls are for staff. The public demo shows the customer view.',
        },
        {
          heading: 'What changes for your shop',
          text: 'For a Swiss shop we set up the design, navigation and catalogue. Together we check which languages, payment methods and shipping providers you need. We scope custom pricing rules or a connection to an inventory system separately.',
        },
      ],
    },
  },
  {
    id: 'mode-shop', type: 'project', related: ['ecommerce', 'ux-ui-design', 'weshop'],
    de: {
      ...fashion,
      path: '/praxis/mode-shop/',
      title: 'House of R-Martin · Produktseiten für Mode | ABUJA',
      heading: 'House of R-Martin · Vom Lookbook zur passenden Grösse',
      description: 'Wie der Entwurf für einen Modeshop die Kollektion, eine Grössentabelle und die Verfügbarkeit einzelner Varianten miteinander verbindet.',
      intro: 'Eine Kollektion vermittelt einen Stil. Vor dem Kauf eines Hemds zählt eine viel konkretere Frage. Passt mir das Modell und ist es in meiner Grösse verfügbar? Der Entwurf aus dem Portfolio von Abu Designs verbindet beide Schritte.',
      imageAlt: 'Startseite von House of R-Martin mit dem Lookbook einer Leinenkollektion',
      sections: [
        {
          heading: 'Über die Kollektion einsteigen',
          text: 'Auf der Startseite zeigt ein Lookbook, wie sich die Teile der Leinenkollektion kombinieren lassen. Wer bereits ein bestimmtes Kleidungsstück sucht, kann im Entwurf direkt über die Produktkategorie einsteigen.',
        },
        {
          heading: 'Eine Grösse wählen',
          text: 'Beim Hemd stehen Produktbilder, Grössenauswahl und Grössentabelle zusammen. Ausverkaufte Grössen bleiben sichtbar, lassen sich aber nicht auswählen. So ist erkennbar, welche Grössen zum Sortiment gehören und welche gerade verfügbar sind.',
        },
        {
          heading: 'Die letzten Fragen vor dem Kauf',
          text: 'Aufklappbare Bereiche erklären Material, Pflege, Versand und Rückgabe. Auf dem Handy bleibt die Aktion für den Warenkorb beim Scrollen erreichbar. Der Entwurf zeigt, wie sich diese Informationen direkt beim Produkt unterbringen lassen.',
        },
      ],
    },
    en: {
      ...fashion,
      path: '/en/work/fashion-store/',
      title: 'House of R-Martin · Fashion product pages | ABUJA',
      heading: 'House of R-Martin · From lookbook to size selection',
      description: 'See how a fashion shop design brings together collection photography, a size guide and availability for individual variants.',
      intro: 'A collection sets the style. Someone about to buy a shirt has a more specific question. Will it fit, and is my size available? This design from the Abu Designs portfolio connects the two decisions.',
      imageAlt: 'House of R-Martin homepage with the linen collection lookbook',
      sections: [
        {
          heading: 'Browse the collection',
          text: 'The homepage lookbook pairs pieces from the linen collection. Shoppers who already have a particular garment in mind can go straight to the relevant category in the design.',
        },
        {
          heading: 'Choose a size',
          text: 'The shirt page brings product images, the size selector and the size guide together. Sold-out sizes stay visible but cannot be selected. Shoppers can distinguish the full size range from the options available today.',
        },
        {
          heading: 'Check the details before buying',
          text: 'Expandable sections cover fabric, care, shipping and returns. On a phone, the add-to-bag action stays within reach while shoppers scroll. The design keeps these decisions on the product page.',
        },
      ],
    },
  },
  {
    id: 'naturprodukte', type: 'project', related: ['ecommerce', 'weshop'],
    de: {
      ...naturalProducts,
      path: '/praxis/naturprodukte/',
      title: 'Ageba Press · Onlineshop für Naturprodukte | ABUJA',
      heading: 'Ageba Press · Naturprodukte aus Matrouh',
      description: 'Vom Produktkatalog bis zur Rechnung im Kundenkonto. Ein Onlineshop für Naturprodukte zeigt, wie Verkauf und Versand zusammenspielen.',
      intro: 'Ageba Press verkauft Naturprodukte aus Matrouh, darunter Olivenöl. Bei diesem Shop aus dem Portfolio von Abu Designs reicht der Ablauf vom Erfassen des Sortiments bis zur Rechnung im Kundenkonto.',
      imageAlt: 'Olivenöl von Ageba Press vor einem Olivenhain mit arabischer Beschriftung',
      sections: [
        {
          heading: 'Das Sortiment pflegen',
          text: 'Das Team kann Produktdaten als Tabelle importieren, Artikel in Kollektionen ordnen und den Bestand je Variante anpassen. So lässt sich auch nach einer Inventur eine einzelne Variante korrigieren.',
        },
        {
          heading: 'Vom Auftrag zum Paket',
          text: 'Das Team sieht den Zahlungsstatus einer Bestellung und kann die Sendungsdaten ergänzen. Für Ereignisse wie den Versand lässt sich festlegen, auf welchem Weg das System eine Nachricht verschickt.',
        },
        {
          heading: 'Nach dem Kauf',
          text: 'Im eigenen Konto kann die Kundschaft den Bestellverlauf einsehen und die Rechnung öffnen. Bei einer Rückfrage beziehen sich beide Seiten auf dieselbe Bestellung.',
        },
      ],
    },
    en: {
      ...naturalProducts,
      path: '/en/work/natural-products/',
      title: 'Ageba Press · Natural products online shop | ABUJA',
      heading: 'Ageba Press · Natural products from Matrouh',
      description: 'Follow a natural products shop from catalogue management to dispatch and the invoice in a customer’s account.',
      intro: 'Ageba Press sells natural products from Matrouh, including olive oil. This shop from the Abu Designs portfolio connects the work of maintaining a catalogue with the order details customers see after checkout.',
      imageAlt: 'Ageba Press olive oil in front of an olive grove with Arabic lettering',
      sections: [
        {
          heading: 'Maintain the catalogue',
          text: 'Staff can import product data from a spreadsheet, organise items into collections and adjust stock per variant. After a stocktake they can correct the count for a single variant.',
        },
        {
          heading: 'From order to dispatch',
          text: 'The team can check payment status and add tracking details to the order. For events such as dispatch, staff can choose which channel the system uses to send an update.',
        },
        {
          heading: 'After the purchase',
          text: 'Customers can sign in to review their order history and open their invoice. If a question comes up, both sides can refer to the same order.',
        },
      ],
    },
  },
];
