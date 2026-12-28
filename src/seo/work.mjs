// Existing public references. Keep demos distinct from commissioned work.
const project = (id, file, imageWidth, imageHeight, externalUrl, related, de, en) => {
  function local(prefix, [heading, description, imageAlt, externalLabel, facts, ...sections]) {
    return {
      path: prefix + id + '/', title: heading + ' | ABUJA', heading, description, intro: description,
      image: '/assets/imgs/work/' + file + '.webp', imageWidth, imageHeight, imageAlt,
      externalUrl, externalLabel, ...facts, sections: sections.map(([heading, text, links]) => ({ heading, text, links })),
    };
  }
  return { type: 'project', id, related, de: local('/praxis/', de), en: local('/en/work/', en) };
};

export const work = [
  project('rail-cycles', 'rail-screen', 1300, 573, 'https://railcycles.ch/', ['web-development', 'multilingual-website'], [
    'RAIL Cycles · Vom Modell zur Werkstatt', 'Vier Velomodelle, eine Werkstatt in der Zentralschweiz und zwei Sprachen. Wie die Website Interessierte zum Gespräch mit Sam führt.',
    'Startseite von RAIL Cycles mit handgefertigtem Velo', 'RAIL Cycles besuchen',
    {
      caseType: 'Website · Deutsch & Englisch',
      caseGoal: 'Das passende Velo für die eigenen Strecken finden.',
      caseResult: 'Wir haben den Katalog für vier Modelle auf Deutsch und Englisch aufgebaut. Die Modellseiten verbinden Rahmendetails mit dem direkten Kontakt zur Werkstatt.',
    },
    ['Welches Velo passt zu mir?', 'Wer einen handgebauten Rahmen sucht, möchte zuerst wissen, welches Modell zum eigenen Fahrstil passt. Die Übersicht ordnet jedem Velo ein Einsatzgebiet zu. So lässt sich etwa ein Enduro Hardtail direkt vom Trail-Modell unterscheiden.'],
    ['Die Details vor dem Gespräch', 'Sam baut jeden Stahlrahmen von Hand. Auf der Modellseite zeigen Nahaufnahmen die Details, zu denen man gerade die Rahmenangaben liest. Wer die Fertigung sehen möchte, kann einen Blick in die Werkstatt werfen. Wer schon weiss, welches Velo passt, findet den direkten Kontakt zu Sam auf der Modellseite.'],
    ['Zwei Sprachen, ein Sortiment', 'Probiere den Weg auf Deutsch und Englisch aus. Wähle ein Modell, suche ein Detail am Rahmen und finde den Kontakt zur Werkstatt. Diese drei Aufgaben eignen sich auch als Abnahmetest für deinen eigenen Produktkatalog.'],
    ['Was passiert nach einer Anfrage?', 'Kopiert dein Team jede Anfrage aus dem Postfach in eine Aufgabenliste? Eine Automatisierung kann die Angaben zum gewählten Modell übernehmen und der zuständigen Person eine Aufgabe zuweisen.', [
      { service: 'workflow-automation', label: 'Anfragen automatisch an dein Team weiterleiten' },
    ]],
  ], [
    'RAIL Cycles · From bike to workshop', 'Four bikes, one frame builder in Central Switzerland and two languages. See how riders can research a model before speaking to Sam.',
    'RAIL Cycles homepage featuring a handmade bicycle', 'Visit RAIL Cycles',
    {
      caseType: 'Website · German & English',
      caseGoal: 'Find a bike suited to the trails you ride.',
      caseResult: 'We built a catalogue for four bikes in German and English. Each model page pairs frame details with a direct way to contact the workshop.',
    },
    ['Which bike suits my riding?', 'The first decision is about terrain. The model overview pairs each bike with its intended use, helping a rider distinguish an enduro hardtail from a trail bike before diving into frame specifications.'],
    ['Details before a conversation', 'Sam builds each steel frame by hand. The model page pairs the specifications with close-ups of the frame so riders can inspect the details as they read. They can look inside the workshop to see how Sam works or contact him directly from the model page to discuss a custom build.'],
    ['One range in two languages', 'Try the same journey in German and English. Choose a model, check a frame detail and find the workshop contact. These three tasks also make a useful acceptance test for a multilingual catalogue.'],
    ['What happens after an enquiry?', 'Does your team copy each email into a task list? An automated workflow can carry over the model a customer asked about and assign the follow-up to the right person.', [
      { service: 'workflow-automation', label: 'See how to route enquiries to your team' },
    ]],
  ]),
  project('transpara', 'transpara-desktop', 1440, 850, 'https://abuja-ch.github.io/transpara/v3/#booking', ['ux-ui-design'], [
    'TransPARA · Eine Fahrt anfragen', 'Interaktiver Shuttle-Prototyp für Gleitschirmpiloten auf Teneriffa. Die Demo zeigt den Weg vom Treffpunkt bis zur Anfrage mit Beispieldaten.',
    'TransPARA mit Gleitschirm über Teneriffa', 'Anfrage in der Demo ausprobieren',
    {
      caseType: 'Interaktiver Prototyp · Shuttle',
      caseGoal: 'Eine Fahrt für sich oder die ganze Gruppe planen.',
      caseResult: 'Wir haben einen Kalender mit zwei Buchungswegen entworfen. Mit Beispieldaten kannst du einzelne Plätze oder ein ganzes Fahrzeug anfragen.',
    },
    ['Die Fahrt verstehen', 'Ein Pilot braucht den Transport zum Startplatz und nach der Landung eine Rückfahrt. Die Seite erklärt den Ablauf vom Treffpunkt bis zur Abholung mit der Ausrüstung.'],
    ['Allein oder in der Gruppe?', 'Im Kalender siehst du freie Termine. Wähle für einen Tag einen einzelnen Platz. Probiere anschliessend aus, wie du für deine Gruppe das ganze Fahrzeug anfragst. Der Vergleich zeigt, warum die Anzahl der Mitfahrenden allein noch nichts darüber sagt, ob die Gruppe den Shuttle für sich haben möchte. Die Demo löst keine echte Buchung aus.'],
    ['Vom Prototyp zum Betrieb', 'Vor dem Einsatz im Betrieb wären noch Regeln zu klären. Wann ist der letzte Platz verbindlich vergeben? Wer informiert die Gruppe, wenn sich der Treffpunkt ändert? Genau dafür lohnt sich der gemeinsame Test am Prototyp.', [
      { service: 'web-apps', label: 'Eine Web-App für Verfügbarkeit und Buchungsanfragen planen' },
    ]],
  ], [
    'TransPARA · Requesting a shuttle', 'An interactive prototype for paragliding pilots in Tenerife. Follow the journey from meeting point to ride request using sample data.',
    'TransPARA landing page with a paraglider above Tenerife', 'Try the demo request',
    {
      caseType: 'Interactive prototype · Shuttle',
      caseGoal: 'Plan a ride alone or with a group.',
      caseResult: 'We designed a calendar with two request options. Try choosing individual seats or a whole vehicle using sample data.',
    },
    ['Understand the trip', 'Pilots need to reach a launch site and get back after landing. The site walks them through meeting the driver, bringing their equipment and arranging pickup.'],
    ['One seat or a group?', 'Choose an available date in the calendar and try requesting a single seat. Then use the same date to request the whole vehicle for a group. The two options answer a question that a passenger count alone cannot resolve. Does the group want the shuttle to itself? The demo cannot reserve a real seat.'],
    ['From prototype to operations', 'A trial run surfaces decisions for a live system. When is the last seat committed? Who tells the group if the pickup point changes? The prototype gives the team a concrete way to discuss those rules.', [
      { service: 'web-apps', label: 'Plan a web app for availability and booking requests' },
    ]],
  ]),
  project('physio', 'physio-screen', 1250, 581, 'https://physio-beckenboden-yoga.de/', ['web-development','ux-ui-design'], [
    'Evi Winkler · Eine Praxis, drei Angebote', 'Physiotherapie, Beckenboden und Yoga in Sankt Wolfgang. Wie neue Besucherinnen und Besucher das passende Angebot und die Praxis erreichen.',
    'Webauftritt der Praxis von Eva Maria Winkler', 'Praxiswebsite ansehen',
    {
      caseType: 'Praxiswebsite · Sankt Wolfgang',
      caseGoal: 'Das passende Angebot finden und die Praxis anrufen.',
      caseResult: 'Wir haben die Praxiswebsite nach Physiotherapie, Beckenboden und Yoga gegliedert. Vom Kursangebot aus lassen sich Bürozeiten und Telefonnummer aufrufen.',
    },
    ['Ein Einstieg pro Anliegen', 'Ein Yogakurs und eine physiotherapeutische Behandlung werfen unterschiedliche Fragen auf. Die Praxiswebsite trennt die drei Bereiche bereits beim Einstieg, sodass jede Person direkt zu ihrem Anliegen gelangt.'],
    ['Vor dem ersten Termin', 'Bei der Wahl einer Praxis spielt auch der erste Eindruck vor Ort eine Rolle. Die Fotos zeigen die Räume von Evi Winkler. Wer zum ersten Mal kommt, kann sich so schon vor dem Anruf ein Bild von der Praxis machen.'],
    ['Kontakt auf dem Handy', 'Stell dir vor, du liest in der Mittagspause auf dem Handy von einem Yogakurs und hast eine Frage dazu. Ob du gleich anrufen kannst, hängt von den Bürozeiten ab. Vom Kursangebot aus kannst du die Zeiten prüfen und die Nummer der Praxis aufrufen.'],
  ], [
    'Evi Winkler · One practice, three services', 'Physiotherapy, pelvic floor care and yoga in Sankt Wolfgang. See how new visitors can choose a service and contact the practice.',
    'Eva Maria Winkler’s practice website', 'Visit the practice website',
    {
      caseType: 'Practice website · Sankt Wolfgang',
      caseGoal: 'Choose a service and call the practice.',
      caseResult: 'We organised the site around physiotherapy, pelvic floor care and yoga. Visitors can check office hours and call the practice from a service page.',
    },
    ['A starting point for each need', 'A visitor looking for a yoga class has different questions from someone looking for physiotherapy. The site separates the three services at the entrance so each visitor can follow the relevant path.'],
    ['Before a first visit', 'For someone visiting a new practice, the setting matters too. Photos of Evi Winkler’s rooms give visitors a sense of what to expect before they pick up the phone.'],
    ['Calling from a phone', 'Imagine reading about a yoga class on your phone over lunch. You have a question, but is anyone in the office right now? Starting from the service page, you can check office hours and find the number to call.'],
  ]),
  project('styleiq', 'styleiq', 680, 453, 'https://abu-projects.github.io/StyleIQ/', ['ux-ui-design','app-development'], [
    'StyleIQ · Der erste Schritt in die App', 'Eine Designstudie von Abu Designs zum Einstieg in eine Garderoben-App. Vergleiche die mobilen Entwürfe für die Anmeldung.',
    'StyleIQ auf einem Smartphone mit Outfit-Vorschlägen', 'Designstudie öffnen',
    {
      caseType: 'Designstudie · Mobile App',
      caseGoal: 'Den ersten Zugang zur Garderoben-App gestalten.',
      caseResult: 'Die Entwürfe zeigen den Einstieg für neue und wiederkehrende Nutzer.',
    },
    ['Vom Outfit zum Einstieg', 'Ein Outfit aus Kleidern im eigenen Schrank zusammenstellen, das ist die Idee hinter StyleIQ. Die erste Ansicht muss aber schon vor dem ersten Vorschlag zwei Situationen abdecken. Wer die App neu entdeckt, sucht einen Einstieg. Wer zurückkommt, möchte sich mit dem eigenen Konto anmelden.'],
    ['Die Reihenfolge der Aktionen', 'Im Screen Inventory lassen sich die mobilen Ansichten direkt vergleichen. Welche Aktion fällt dir zuerst auf? Die Reihenfolge von Bild, Einführung und Anmeldung bestimmt, wann du die App kennenlernst und wann du eine Entscheidung treffen musst.'],
    ['Was lässt sich am Entwurf prüfen?', 'Sieh dir nun die ganze Ansicht an und suche die Anmeldung für dein bestehendes Konto. Ist sie auch dann noch leicht zu finden, wenn dein Blick zuerst auf eine andere Aktion fällt? Die Studie dient der Designbesprechung. Eine echte Anmeldung ist dafür nicht nötig.'],
  ], [
    'StyleIQ · The first screen of a wardrobe app', 'A mobile sign-in study by Abu Designs. Compare entry screens for an app that brings personal wardrobes and outfit ideas together.',
    'StyleIQ outfit suggestions on a smartphone', 'Open the design study',
    {
      caseType: 'Design study · Mobile app',
      caseGoal: 'Design the first step into a wardrobe app.',
      caseResult: 'The screens show how new and returning users can get started.',
    },
    ['Before the first outfit', 'StyleIQ explores how people might plan outfits using clothes they already own. Before they see an outfit, the first screen has to serve two people. One is exploring the app for the first time. The other already has an account and wants to sign in.'],
    ['The order of actions', 'The screen inventory brings the mobile views together. Which action catches your eye first? The order of the imagery, introduction and sign-in options determines how much of the idea you see before you have to make a choice.'],
    ['What can a design review tell you?', 'Now look at the full screen and find the way in for an existing account. Is it easy to spot even if a different action caught your eye first? The study lets you review that choice without signing in.'],
  ]),
  project('recz-mobile', 'recz', 680, 453, 'https://abu-projects.github.io/RECZ/', ['ux-ui-design','app-development','recz'], [
    'RECZ Mobile · Empfehlungen von Freunden', 'Wie erklärt eine App beim ersten Öffnen, wessen Empfehlungen sie zeigt? Die mobilen Entwürfe von Abu Designs führen von der Begrüssung bis zur Anmeldung.',
    'Drei RECZ-Ansichten mit Startbild, Einführung und Anmeldung', 'Mobile Demo öffnen',
    {
      caseType: 'UX/UI · Mobile App',
      caseGoal: 'Vor der Anmeldung zeigen, woher die Tipps kommen.',
      caseResult: 'Die Einführung verbindet Empfehlungen von Freunden mit konkreten Situationen im Alltag.',
    },
    ['Wer empfiehlt mir diesen Ort?', 'Schon auf dem Startbild stellt RECZ Menschen aus dem eigenen Umfeld in den Mittelpunkt. Die nächste Ansicht zeigt ein Restaurant und erklärt, wie Tageszeit und Stimmung die Auswahl beeinflussen.'],
    ['Der Weg zur Anmeldung', 'Vergleiche die ersten drei Ansichten. Auf die kurze Einführung folgt die Anmeldung. An welcher Stelle würdest du entscheiden, ob du die App ausprobieren möchtest?'],
  ], [
    'RECZ Mobile · Recommendations from friends', 'How does an app explain whose recommendations you’ll see? This mobile design study by Abu Designs follows the first few screens from welcome to sign-in.',
    'RECZ splash, welcome and sign-in screens on three phones', 'View the mobile demo',
    {
      caseType: 'UX/UI · Mobile app',
      caseGoal: 'Show where suggestions come from before asking people to sign in.',
      caseResult: 'The welcome screens connect recommendations from friends to everyday decisions.',
    },
    ['Who recommended this place?', 'RECZ opens with a promise to help you discover places through people you trust. The welcome screen pairs a restaurant photo with a short explanation of how the time of day and your mood shape the suggestions.'],
    ['From welcome to sign-in', 'Compare the first three screens side by side. At what point do you know enough about the recommendations to decide whether to sign in?'],
  ]),
  project('recz', 'recz-search', 1440, 900, 'https://abu-projects.github.io/recz-search/', ['web-development','recz-mobile','ux-ui-design'], [
    'RECZ · Suche und Empfehlungen', 'Ein Suchprototyp von Abu Designs zeigt, wie sich spontane Ideen, konkrete Fragen und frühere Suchen verbinden lassen.',
    'RECZ Search im Browser mit Suchfeld, Vorschlägen und letzten Suchen', 'Suchdemo öffnen',
    {
      caseType: 'Suchprototyp · Web',
      caseGoal: 'Ein Ausflugsziel entdecken und später wiederfinden.',
      caseResult: 'Freie Suche, Vorschläge und gespeicherte Ideen teilen sich eine Oberfläche.',
    },
    ['Wenn der Suchbegriff noch fehlt', 'Wer ein Café nahe einer Galerie sucht, hat schon ein klares Ziel. Wer den Abend planen will, braucht vielleicht erst eine Idee. Die Oberfläche bietet dafür ein Suchfeld und direkt auswählbare Vorschläge an.'],
    ['Eine Suche wiederfinden', 'In der Seitenleiste steht eine angeheftete Idee getrennt von den letzten Suchen. Das ist beim Planen eines Abends ein wichtiger Unterschied. Das Café kann ein fester Teil des Plans sein, auch wenn sich die letzte Frage schon um das Abendessen dreht.'],
    ['Drei Einstiege im Vergleich', 'Probiere im Entwurf eine eigene Frage aus, wähle einen Vorschlag und suche anschliessend in den Beispielen der Seitenleiste. So lässt sich prüfen, ob man auf Anhieb erkennt, wo eine Suche beginnt und wo man sie fortsetzt.'],
  ], [
    'RECZ · Search and recommendations', 'An Abu Designs search prototype explores how prompts, specific questions and previous searches can share one interface.',
    'RECZ Search in a browser with suggested prompts and recent searches', 'Try the search demo',
    {
      caseType: 'Search prototype · Web',
      caseGoal: 'Find somewhere to go and revisit the idea later.',
      caseResult: 'Search, suggested prompts and saved ideas share one interface.',
    },
    ['When the query is still taking shape', 'Someone looking for coffee near a gallery has a precise question. Someone planning an evening might need an idea first. The interface pairs an open search field with suggested starting points.'],
    ['Picking up a previous search', 'The sidebar separates pinned examples from recent searches. Think of a café you want to visit after the gallery. It can stay on your shortlist even after your latest question has moved on to dinner.'],
    ['Three ways to start', 'Try typing a question, picking a suggestion and then looking for a previous idea among the examples in the sidebar. This gives the team a way to check whether people can tell where to start a search and where to pick one up again.'],
  ]),
];
