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
      caseType: 'Shop-Demo · WeShop',
      caseGoal: 'Eine Produktvariante auswählen und die Menge ändern.',
      caseResult: 'In der öffentlichen Demo lässt sich der Einkauf bis zum Warenkorb testen.',
      imageAlt: 'House of R-Martin auf einem Laptop mit der Leinenkollektion im Onlineshop',
      externalLabel: 'WeShop-Demo auf Englisch öffnen',
      sections: [
        {
          heading: 'Ein Produkt auswählen',
          text: 'Stell dir vor, du möchtest zwei Hemden in derselben Grösse kaufen. Ein Blick auf den Bestand aller Hemden hilft dir dabei wenig. Öffne in der Demo eine Kollektion, wähle eine verfügbare Variante und ändere im Warenkorb die Menge. Dafür musst du keine Bestellung abschicken.',
        },
        {
          heading: 'Bestände verwalten',
          text: 'Das Team kann Produkte per CSV importieren, zu Kollektionen zusammenstellen und den Bestand pro Variante korrigieren. Der Shop prüft beim Checkout die ausgewählten Mengen.',
        },
        {
          heading: 'Eine Bestellung bearbeiten',
          text: 'Ein bezahltes Paket kann noch im Lager stehen. Deshalb führt die interne Verwaltung Zahlung und Versand getrennt. Das Team kann eine Notiz hinterlegen, die Sendungsnummer ergänzen und eine Retoure oder einen Umtausch bearbeiten. Diese Funktionen sind dem Team vorbehalten. In der öffentlichen Demo siehst du die Sicht der Kundschaft.',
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
      caseType: 'Storefront demo · WeShop',
      caseGoal: 'Choose a product variant and adjust the quantity.',
      caseResult: 'The public demo takes shoppers from a collection to their basket.',
      imageAlt: 'House of R-Martin storefront displaying its linen collection on a laptop',
      externalLabel: 'Open the WeShop demo',
      sections: [
        {
          heading: 'Choose a product',
          text: 'Suppose you want two shirts in the same size. The total number of shirts in stock tells you little about whether you can buy that pair. In the demo, open a collection, choose an available variant and change the quantity in your basket. You can stop there without placing an order.',
        },
        {
          heading: 'Manage stock',
          text: 'Staff can import products from a CSV file, group them into collections and correct the stock count for each variant. The checkout checks the quantities in the basket.',
        },
        {
          heading: 'Handle the order',
          text: 'An order can be paid for and still be waiting in the warehouse. The admin area tracks payment and shipping separately. They can leave an internal note, add a tracking number and handle a return or exchange. These controls are for staff. The public demo shows the customer view.',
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
      caseType: 'Designentwurf · Modeshop',
      caseGoal: 'Ein Hemd aus dem Lookbook in der passenden Grösse finden.',
      caseResult: 'Die Produktseite zeigt Passform und Verfügbarkeit bei der Grössenwahl.',
      imageAlt: 'Startseite von House of R-Martin mit dem Lookbook einer Leinenkollektion',
      sections: [
        {
          heading: 'Über die Kollektion einsteigen',
          text: 'Ein Bild im Lookbook zeigt ein ganzes Outfit. Vielleicht interessiert dich aber nur das Hemd. Im Entwurf gibt es zwei Einstiege. Du kannst die Kombinationen der Leinenkollektion auf der Startseite ansehen oder über die Produktkategorie gezielt nach Hemden suchen.',
        },
        {
          heading: 'Eine Grösse wählen',
          text: 'Beim Hemd stehen Produktbilder, Grössenauswahl und Grössentabelle zusammen. Ausverkaufte Grössen bleiben sichtbar, lassen sich aber nicht auswählen. So ist erkennbar, welche Grössen zum Sortiment gehören und welche gerade verfügbar sind.',
        },
        {
          heading: 'Die letzten Fragen vor dem Kauf',
          text: 'Kann ich das Hemd zu Hause waschen? Was passiert, wenn es doch nicht passt? Aufklappbare Bereiche erklären Material, Pflege, Versand und Rückgabe direkt beim Produkt. Auf dem Handy bleibt die Schaltfläche für den Warenkorb erreichbar, auch wenn du gerade die Pflegehinweise liest.',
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
      caseType: 'Design concept · Fashion store',
      caseGoal: 'Find a shirt from the lookbook in the right size.',
      caseResult: 'Shoppers can check fit and availability as they select a size.',
      imageAlt: 'House of R-Martin homepage with the linen collection lookbook',
      sections: [
        {
          heading: 'Browse the collection',
          text: 'A lookbook photograph shows an entire outfit. You might only want the shirt. The design gives you two ways in. Browse combinations from the linen collection on the homepage or head straight to the shirt category.',
        },
        {
          heading: 'Choose a size',
          text: 'The shirt page brings product images, the size selector and the size guide together. Sold-out sizes stay visible but cannot be selected. Shoppers can distinguish the full size range from the options available today.',
        },
        {
          heading: 'Check the details before buying',
          text: 'Can I wash this shirt at home? What if it turns out to be the wrong size? Expandable sections on the product page cover fabric, care, shipping and returns. On a phone, the add-to-bag button stays within reach while you scroll through the care instructions.',
        },
      ],
    },
  },
  {
    id: 'naturprodukte', type: 'project', related: ['ecommerce', 'app-development', 'weshop'],
    de: {
      ...naturalProducts,
      path: '/praxis/naturprodukte/',
      title: 'Ageba Press · Onlineshop für Naturprodukte | ABUJA',
      heading: 'Ageba Press · Naturprodukte aus Matrouh',
      description: 'Vom Produktkatalog bis zur Rechnung im Kundenkonto. Ein Onlineshop für Naturprodukte zeigt, wie Verkauf und Versand zusammenspielen.',
      intro: 'Ageba Press verkauft Naturprodukte aus Matrouh, darunter Olivenöl. Bei diesem Shop aus dem Portfolio von Abu Designs reicht der Ablauf vom Erfassen des Sortiments bis zur Rechnung im Kundenkonto.',
      caseType: 'Onlineshop · Naturprodukte',
      caseGoal: 'Eine Bestellung vom Lager bis zur Rechnung verfolgen.',
      caseResult: 'Das Team erfasst den Versand, die Kundschaft findet die Rechnung im Konto.',
      imageAlt: 'Olivenöl von Ageba Press vor einem Olivenhain mit arabischer Beschriftung',
      sections: [
        {
          heading: 'Vom Produktfoto zum Sortiment',
          text: 'Auf dem Handy füllt das Bild der Olivenölflasche schnell den Bildschirm. Wie findet man von hier aus die passende Variante? Der Weg führt vom Bild zur Kollektion und dort zur verfügbaren Auswahl.',
        },
        {
          heading: 'Das Sortiment pflegen',
          text: 'Beim Einrichten eines Sortiments geht es um viele Artikel auf einmal. Nach einer Inventur stimmt vielleicht nur eine einzige Menge nicht. Für den ersten Fall kann das Team Produktdaten als Tabelle importieren und Artikel in Kollektionen ordnen. Für den zweiten lässt sich der Bestand einer einzelnen Variante korrigieren.',
        },
        {
          heading: 'Vom Auftrag zum Paket',
          text: 'Das Team sieht den Zahlungsstatus einer Bestellung und kann die Sendungsdaten ergänzen. Für Ereignisse wie den Versand lässt sich festlegen, auf welchem Weg das System eine Nachricht verschickt.',
        },
        {
          heading: 'Nach dem Kauf',
          text: 'Wer mehrmals Olivenöl bestellt hat und eine bestimmte Rechnung braucht, öffnet den Bestellverlauf im eigenen Konto. Von der passenden Bestellung aus lässt sich die Rechnung aufrufen. Bei einer Rückfrage können sich beide Seiten auf denselben Auftrag beziehen.',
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
      caseType: 'Online shop · Natural products',
      caseGoal: 'Follow an order from stock check to invoice.',
      caseResult: 'Staff record dispatch and customers can retrieve the invoice in their account.',
      imageAlt: 'Ageba Press olive oil in front of an olive grove with Arabic lettering',
      sections: [
        {
          heading: 'From a photo to the collection',
          text: 'A bottle of olive oil can fill a phone screen. How does someone who likes what they see find the right product? The mobile shopping journey starts with that photo, leads into the collection and ends with a choice of available variants.',
        },
        {
          heading: 'Maintain the catalogue',
          text: 'Setting up the catalogue means handling many products at once. After a stocktake, a single count might need correcting. Staff can import a spreadsheet and organise items into collections for the initial setup, then adjust stock for just one variant when necessary.',
        },
        {
          heading: 'From order to dispatch',
          text: 'The team can check payment status and add tracking details to the order. For events such as dispatch, staff can choose which channel the system uses to send an update.',
        },
        {
          heading: 'After the purchase',
          text: 'Someone who regularly buys olive oil might need the invoice for a particular delivery. They can sign in, find the purchase in their order history and open its invoice. If they need help, the customer and the team can refer to the same order.',
        },
      ],
    },
  },
];
