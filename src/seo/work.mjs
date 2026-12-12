// Existing public references. Keep demos distinct from commissioned work.
const project = (id, file, imageWidth, imageHeight, externalUrl, related, de, en) => {
  function local(prefix, [heading, description, imageAlt, externalLabel, ...sections]) {
    return {
      path: prefix + id + '/', title: heading + ' | ABUJA', heading, description, intro: description,
      image: '/assets/imgs/work/' + file + '.webp', imageWidth, imageHeight, imageAlt,
      externalUrl, externalLabel, sections: sections.map(([heading, text]) => ({ heading, text })),
    };
  }
  return { type: 'project', id, related, de: local('/praxis/', de), en: local('/en/work/', en) };
};

export const work = [
  project('rail-cycles', 'rail-screen', 1300, 573, 'https://railcycles.ch/', ['web-development', 'multilingual-website'], [
    'RAIL Cycles · Vom Modell zur Werkstatt', 'Vier Velomodelle, eine Werkstatt in der Zentralschweiz und zwei Sprachen. Wie die Website Interessierte zum Gespräch mit Sam führt.',
    'Startseite von RAIL Cycles mit handgefertigtem Velo', 'RAIL Cycles besuchen',
    ['Welches Velo passt zu mir?', 'Wer einen handgebauten Rahmen sucht, möchte zuerst wissen, welches Modell zum eigenen Fahrstil passt. Die Übersicht ordnet jedem Velo ein Einsatzgebiet zu. So lässt sich etwa ein Enduro Hardtail direkt vom Trail-Modell unterscheiden.'],
    ['Die Details vor dem Gespräch', 'Auf der Modellseite stehen die Rahmenangaben neben Detailfotos. Wer wissen möchte, wie Sam arbeitet, kann die Werkstatt ansehen. Der nächste Schritt ist der persönliche Kontakt für die eigene Konfiguration.'],
    ['Zwei Sprachen, ein Sortiment', 'Probiere den Weg auf Deutsch und Englisch aus. Wähle ein Modell, suche ein Detail am Rahmen und finde den Kontakt zur Werkstatt. Diese drei Aufgaben eignen sich auch als Abnahmetest für deinen eigenen Produktkatalog.'],
  ], [
    'RAIL Cycles · From bike to workshop', 'Four bikes, one frame builder in Central Switzerland and two languages. See how riders can research a model before speaking to Sam.',
    'RAIL Cycles homepage featuring a handmade bicycle', 'Visit RAIL Cycles',
    ['Which bike suits my riding?', 'The first decision is about terrain. The model overview pairs each bike with its intended use, helping a rider distinguish an enduro hardtail from a trail bike before diving into frame specifications.'],
    ['Details before a conversation', 'Close-up photography sits alongside frame details. Riders can explore how Sam works in the workshop, then contact him to discuss their own build.'],
    ['One range in two languages', 'Try the same journey in German and English. Choose a model, check a frame detail and find the workshop contact. These three tasks also make a useful acceptance test for a multilingual catalogue.'],
  ]),
  project('transpara', 'transpara-desktop', 1440, 850, 'https://marknate-ch.github.io/transpara/v3/#booking', ['app-development', 'ux-ui-design'], [
    'TransPARA · Eine Fahrt anfragen', 'Interaktiver Shuttle-Prototyp für Gleitschirmpiloten auf Teneriffa. Die Demo zeigt den Weg vom Treffpunkt bis zur Anfrage mit Beispieldaten.',
    'TransPARA mit Gleitschirm über Teneriffa', 'Anfrage in der Demo ausprobieren',
    ['Die Fahrt verstehen', 'Ein Pilot braucht den Transport zum Startplatz und nach der Landung eine Rückfahrt. Die Seite erklärt den Ablauf vom Treffpunkt bis zur Abholung mit der Ausrüstung.'],
    ['Allein oder in der Gruppe?', 'Im Formular kannst du ausprobieren, wie sich die Anfrage für einen einzelnen Platz von einer Gruppenfahrt unterscheidet. Vergleiche die Angaben zum Tag und zur Anzahl der Mitfahrenden. Die Demo löst keine echte Buchung aus.'],
    ['Vom Prototyp zum Betrieb', 'Vor dem Einsatz im Betrieb wären noch Regeln zu klären. Wann ist der letzte Platz verbindlich vergeben? Wer informiert die Gruppe, wenn sich der Treffpunkt ändert? Genau dafür lohnt sich der gemeinsame Test am Prototyp.'],
  ], [
    'TransPARA · Requesting a shuttle', 'An interactive prototype for paragliding pilots in Tenerife. Follow the journey from meeting point to ride request using sample data.',
    'TransPARA landing page with a paraglider above Tenerife', 'Try the demo request',
    ['Understand the trip', 'Pilots need to reach a launch site and get back after landing. The site walks them through meeting the driver, bringing their equipment and arranging pickup.'],
    ['One seat or a group?', 'Explore the request form for a solo ride and then for a group. Compare the date and passenger details needed in each case. The demo cannot reserve a real seat.'],
    ['From prototype to operations', 'A trial run surfaces decisions for a live system. When is the last seat committed? Who tells the group if the pickup point changes? The prototype gives the team a concrete way to discuss those rules.'],
  ]),
  project('physio', 'physio-screen', 1250, 581, 'https://physio-beckenboden-yoga.de/', ['web-development','ux-ui-design'], [
    'Evi Winkler · Eine Praxis, drei Angebote', 'Physiotherapie, Beckenboden und Yoga in Sankt Wolfgang. Wie neue Besucherinnen und Besucher das passende Angebot und die Praxis erreichen.',
    'Webauftritt der Praxis von Eva Maria Winkler', 'Praxiswebsite ansehen',
    ['Ein Einstieg pro Anliegen', 'Ein Yogakurs und eine physiotherapeutische Behandlung werfen unterschiedliche Fragen auf. Die Praxiswebsite trennt die drei Bereiche bereits beim Einstieg, sodass jede Person direkt zu ihrem Anliegen gelangt.'],
    ['Kontakt auf dem Handy', 'Praxisbilder vermitteln einen Eindruck vor dem Besuch. Für den Anruf sind vor allem die Bürozeiten und die Telefonnummer wichtig. Öffne die Seite unterwegs und prüfe, wie du diese beiden Angaben vom Angebot aus findest.'],
  ], [
    'Evi Winkler · One practice, three services', 'Physiotherapy, pelvic floor care and yoga in Sankt Wolfgang. See how new visitors can choose a service and contact the practice.',
    'Eva Maria Winkler’s practice website', 'Visit the practice website',
    ['A starting point for each need', 'A visitor looking for a yoga class has different questions from someone looking for physiotherapy. The site separates the three services at the entrance so each visitor can follow the relevant path.'],
    ['Calling from a phone', 'Practice photos help people picture their first visit. When it is time to call, the key information is the office hours and phone number. Try finding both on a phone starting from the service you need.'],
  ]),
  project('styleiq', 'styleiq', 680, 453, 'https://abu-projects.github.io/StyleIQ/', ['ux-ui-design','app-development'], [
    'StyleIQ · Der erste Schritt in die App', 'Eine Designstudie von Abu Designs zum Einstieg in eine Garderoben-App. Vergleiche die mobilen Entwürfe für die Anmeldung.',
    'StyleIQ auf einem Smartphone mit Outfit-Vorschlägen', 'Designstudie öffnen',
    ['Vom Outfit zum Einstieg', 'Die Produktidee verbindet Kleidungsstücke aus dem eigenen Schrank mit Outfit-Vorschlägen. Die verlinkte Designstudie konzentriert sich auf den Schritt davor, den ersten Zugang zur App.'],
    ['Was lässt sich am Entwurf prüfen?', 'Vergleiche die Ansichten im Screen Inventory. Achte darauf, welche Aktion zuerst auffällt und ob du erkennst, wie du mit einem bestehenden Konto fortfährst. Die Ansichten dienen der Designbesprechung.'],
  ], [
    'StyleIQ · The first screen of a wardrobe app', 'A mobile sign-in study by Abu Designs. Compare entry screens for an app that brings personal wardrobes and outfit ideas together.',
    'StyleIQ outfit suggestions on a smartphone', 'Open the design study',
    ['Before the first outfit', 'StyleIQ explores how people might plan outfits using clothes they already own. The linked study focuses on the preceding step, getting into the app for the first time.'],
    ['What can a design review tell you?', 'Compare the views in the screen inventory. Which action stands out first? Can a returning user tell how to continue with an existing account? The screens are intended for design review.'],
  ]),
  project('recz', 'recz', 680, 453, 'https://abu-projects.github.io/recz-search/', ['ux-ui-design','web-development'], [
    'RECZ · Suche und Empfehlungen', 'Ein Suchprototyp von Abu Designs zeigt, wie sich spontane Ideen, konkrete Fragen und frühere Suchen verbinden lassen.',
    'Drei Smartphones mit Startseite, Einführung und Anmeldung von RECZ', 'Suchoberfläche öffnen',
    ['Wenn der Suchbegriff noch fehlt', 'Wer ein Café nahe einer Galerie sucht, hat schon ein klares Ziel. Wer den Abend planen will, braucht vielleicht erst eine Idee. Die Oberfläche bietet dafür ein Suchfeld und direkt auswählbare Vorschläge an.'],
    ['Eine Suche wiederfinden', 'Angeheftete und zuletzt verwendete Beispiele stehen getrennt in der Seitenleiste. So kann das Team im Prototyp zwei Wege vergleichen, eine neue Frage stellen oder zu einer früheren Idee zurückkehren.'],
  ], [
    'RECZ · Search and recommendations', 'An Abu Designs search prototype explores how prompts, specific questions and previous searches can share one interface.',
    'Three phones showing the RECZ welcome, introduction and sign-in screens', 'Explore the search interface',
    ['When the query is still taking shape', 'Someone looking for coffee near a gallery has a precise question. Someone planning an evening might need an idea first. The interface pairs an open search field with suggested starting points.'],
    ['Picking up a previous search', 'The sidebar separates pinned examples from recent searches. This lets a team compare two journeys in the prototype, asking a new question and returning to a previous idea.'],
  ]),
];
