const fashion = { externalUrl: 'https://demo.abudesigns.com/', image: '/assets/imgs/work/r-martin.webp', imageWidth: 680, imageHeight: 453 };
const naturalProducts = { image: '/assets/imgs/work/ageba-web-en.webp', imageWidth: 1536, imageHeight: 1024 };

export const shopCases = [
  {
    id: 'mode-shop', type: 'project', related: ['ecommerce', 'ux-ui-design', 'naturprodukte'],
    de: {
      ...fashion,
      path: '/praxis/mode-shop/',
      externalLabel: 'Shop-Demo von House of R-Martin öffnen',
      title: 'House of R-Martin · Produktseiten für Mode | ABUJA',
      heading: 'House of R-Martin · Vom Lookbook zum Versand',
      description: 'Wie der Entwurf für einen Modeshop die Kollektion, eine Grössentabelle und die Verfügbarkeit einzelner Varianten miteinander verbindet.',
      intro: 'Eine Kollektion vermittelt einen Stil. Vor dem Kauf eines Hemds zählt eine viel konkretere Frage. Passt mir das Modell und ist es in meiner Grösse verfügbar? Bei House of R-Martin zeigt der Shop die verfügbaren Grössen. Im Hintergrund verwaltet das Team mit WeShop den Bestand und den Versand.',
      caseType: 'Modeshop · WeShop',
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
      ...fashion,
      path: '/en/work/fashion-store/',
      externalLabel: 'Open the House of R-Martin demo',
      title: 'House of R-Martin · Fashion product pages | ABUJA',
      heading: 'House of R-Martin · From lookbook to dispatch',
      description: 'See how a fashion shop design brings together collection photography, a size guide and availability for individual variants.',
      intro: 'A collection sets the style. Someone about to buy a shirt has a more specific question. Will it fit, and is my size available? House of R-Martin shows which sizes are available. Behind the scenes, the team uses WeShop to manage stock and dispatch.',
      caseType: 'Fashion store · WeShop',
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
    id: 'naturprodukte', type: 'project', related: ['ecommerce', 'app-development', 'mode-shop'],
    de: {
      ...naturalProducts,
      path: '/praxis/naturprodukte/',
      title: 'Ageba Press · Onlineshop für Naturprodukte | ABUJA',
      heading: 'Ageba Press · Naturprodukte aus Matrouh',
      description: 'Vom Produktkatalog bis zur Rechnung im Kundenkonto. Ein Onlineshop für Naturprodukte zeigt, wie Verkauf und Versand zusammenspielen.',
      intro: 'Ageba Press verkauft Naturprodukte aus Matrouh, darunter Olivenöl. Im Webshop und in der App führen Bilder direkt zu den Produktkategorien. Die Ansichten zeigen das arabische Original in englischer Übersetzung.',
      caseType: 'Onlineshop · Naturprodukte',
      caseGoal: 'Eine Bestellung vom Lager bis zur Rechnung verfolgen.',
      caseResult: 'Das Team erfasst den Versand, die Kundschaft findet die Rechnung im Konto.',
      imageAlt: 'Englische Ansicht des Ageba Press Onlineshops mit Olivenöl und Produktkategorien',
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
      intro: 'Ageba Press sells natural products from Matrouh, including olive oil. Customers can browse by category on the website and in the app. These previews translate the original Arabic screens into English.',
      caseType: 'Online shop · Natural products',
      caseGoal: 'Follow an order from stock check to invoice.',
      caseResult: 'Staff record dispatch and customers can retrieve the invoice in their account.',
      imageAlt: 'Ageba Press web shop with olive oil and product categories in English',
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
