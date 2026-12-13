// Design concepts share the case layout, but are explicitly labelled as concepts.
function concept(id, related, visual, de, en) {
  function local(prefix, { slug, heading, intro, sections, ...facts }) {
    return {
      path: prefix + slug + '/', title: heading + ' | ABUJA', heading, description: intro, intro,
      ...visual, ...facts, sections: sections.map(([heading, text]) => ({ heading, text })),
    };
  }
  return { id, type: 'project', related, de: local('/praxis/', de), en: local('/en/work/', en) };
}

export const conceptCases = [
  concept('customer-portal', ['web-apps', 'team-workflow'], { dashboard: 1 }, {
    slug: 'kundenportal', heading: 'Kundenportal · Wo steht meine Anfrage?',
    caseType: 'Konzept · Kundenportal',
    intro: 'Nach einer Terminanfrage sucht eine Kundin die Bestätigung. In diesem Entwurf findet sie den aktuellen Stand und die zugehörigen Unterlagen in ihrem persönlichen Bereich.',
    caseGoal: 'Den nächsten Schritt erkennen, ohne eine E-Mail suchen zu müssen.',
    caseResult: 'Eine Übersicht trennt offene Aufgaben von erledigten Anfragen.',
    sections: [
      ['Was ist noch offen?', 'Eine eingegangene Anfrage ist noch kein bestätigter Termin. Die Übersicht zeigt deshalb zuerst, welche Vorgänge noch eine Reaktion brauchen. Neben jeder Aufgabe steht ihr aktueller Status.'],
      ['Vom Status zum Dokument', 'Die Kundin prüft den Eintrag für ihren Termin und wechselt zu den Unterlagen. Die Navigation trennt Anfragen und Dokumente, damit sie die Bestätigung auch später wiederfindet.'],
      ['Grenzen des Entwurfs', 'Die Darstellung arbeitet mit Beispieldaten. Für die Umsetzung wäre zu klären, wer ein Dokument hochladen oder ersetzen darf und wann es im Kundenkonto sichtbar wird.'],
    ],
  }, {
    slug: 'customer-portal', heading: 'Customer portal · Where is my request?',
    caseType: 'Concept · Customer portal',
    intro: 'After requesting an appointment, a customer needs to find the confirmation. This design brings the status and supporting documents into a personal account.',
    caseGoal: 'Identify the next step without searching an email thread.',
    caseResult: 'A dashboard separates tasks that need attention from completed requests.',
    sections: [
      ['What needs attention?', 'Submitting a request does not secure an appointment. The overview separates open items from completed ones and shows the status beside each task.'],
      ['From status to document', 'The customer checks the appointment entry and moves to the documents area. Separate navigation for requests and files gives the confirmation a predictable home for later visits.'],
      ['What the concept leaves open', 'The screens use sample data. Before building the portal, the team would decide who may upload or replace a file and when it becomes visible in the customer account.'],
    ],
  }),
  concept('team-workflow', ['web-apps', 'customer-portal'], { dashboard: 2 }, {
    slug: 'team-ablauf', heading: 'Teamansicht · Wer übernimmt die Anfrage?',
    caseType: 'Konzept · Interne Web-App',
    intro: 'Eine Terminanfrage braucht eine Bestätigung, eine andere wartet auf die Prüfung der Unterlagen. Der Entwurf zeigt, wie zwei Teams dieselbe Arbeitsliste nutzen.',
    caseGoal: 'Aufgabe und Zuständigkeit auf einen Blick erkennen.',
    caseResult: 'Die Arbeitsliste ordnet jedem offenen Schritt ein Team zu.',
    sections: [
      ['Zwei Perspektiven auf eine Anfrage', 'Die Kundschaft sucht eine Bestätigung. Für das Team ist zuerst wichtig, wer sich darum kümmert. Die interne Ansicht stellt die Zuständigkeit direkt neben den Arbeitsschritt.'],
      ['Eine Übergabe planen', 'Der Service bestätigt den Termin. Die Bearbeitung der Unterlagen liegt bei einem anderen Team. Mit diesen beiden Beispielen lässt sich prüfen, ob die Zuordnung auch ohne Rückfrage verständlich ist.'],
      ['Vor der Umsetzung', 'Dieses Konzept zeigt eine Arbeitsliste mit Beispieldaten. Im nächsten Schritt würde das Team festlegen, wer Aufgaben neu verteilen darf und wie eine Vertretung bei Abwesenheit übernimmt.'],
    ],
  }, {
    slug: 'team-workflow', heading: 'Team dashboard · Who owns the request?',
    caseType: 'Concept · Internal web app',
    intro: 'One request needs an appointment confirmation. Another is waiting for document review. This concept shows how two teams could share a queue.',
    caseGoal: 'See the next task and the team responsible at a glance.',
    caseResult: 'Each open step has an assigned team in the queue.',
    sections: [
      ['Two views of one request', 'Customers want confirmation. Staff first need to know who is handling the request. The internal view places the assigned team alongside each task.'],
      ['Designing the handover', 'The service team confirms appointments. Operations reviews documents. These two examples let staff check whether they can identify the right team without asking a colleague.'],
      ['Before development', 'This concept uses sample data. The next design decision would be who can reassign work and how another person takes over when a colleague is away.'],
    ],
  }),
  concept('alpine-brand', ['branding-marketing', 'rail-cycles'], {
    image: '/assets/imgs/work/branding-concept.webp', imageWidth: 1200, imageHeight: 800,
  }, {
    slug: 'alpine-marke', heading: 'Eine Bergsilhouette für den Radsport',
    caseType: 'Konzept · Visuelle Identität',
    imageAlt: 'Broschüre, Trinkflasche, Karte und Verpackung mit alpiner Bildmarke',
    intro: 'Eine Broschüre bietet Platz für Landschaftsfotos. Auf einer runden Trinkflasche sieht man immer nur einen Ausschnitt. Dieses Gestaltungskonzept verbindet beide Formate.',
    caseGoal: 'Die Marke auch auf kleinen, gewölbten Flächen erkennbar machen.',
    caseResult: 'Eine vereinfachte Bergkontur verbindet die vier Anwendungen.',
    sections: [
      ['Eine Form, verschiedene Grössen', 'Die markante Linie der Berge lässt sich als kompakte Bildmarke auf einer Flasche platzieren. Auf der Broschüre kann das Motiv mehr Raum einnehmen.'],
      ['Die Serie prüfen', 'Karte und Verpackung liegen zwischen diesen Extremen. Die gemeinsame Ansicht zeigt, wie Motiv und freie Flächen bei unterschiedlichen Proportionen zusammenspielen. Vor dem Druck wäre ein Test in Originalgrösse sinnvoll.'],
    ],
  }, {
    slug: 'alpine-brand', heading: 'A mountain silhouette for a cycling brand',
    caseType: 'Concept · Visual identity',
    imageAlt: 'Brochure, cycling bottle, card and packaging with a shared alpine mark',
    intro: 'A brochure has room for a landscape. Only part of a round cycling bottle is visible at once. This visual identity concept connects the two formats.',
    caseGoal: 'Keep the mark recognisable on a small, curved surface.',
    caseResult: 'A simplified mountain outline ties four applications together.',
    sections: [
      ['One shape at different scales', 'A mountain ridge becomes a compact mark on the bottle. On the brochure the same motif can occupy a much larger area.'],
      ['Checking the set', 'A card and a box sit between those extremes. Seeing them together reveals how the mark and the space around it work at different proportions. A full-size proof would be the next step before printing.'],
    ],
  }),
];
