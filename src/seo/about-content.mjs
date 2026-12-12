import { webDevelopment } from "./services.mjs";

export const people = [
  {
    id: "tanja", name: "Tanja Jans", shortName: "Tanja", icon: "target",
    image: "assets/imgs/hero.jpg", width: 1280, height: 1600,
    linkedin: "https://www.linkedin.com/in/tanja-jans-0a991395/",
    de: {
      role: "Strategie & Kommunikation",
      summary: "Tanja klärt die Botschaft mit dir und begleitet dein Projekt bis zum Launch.",
      bio: "Tanja Jans ist deine Ansprechpartnerin in Steinhausen. Mit ihr klärst du, wen du erreichen möchtest, welche Inhalte du brauchst und was die Offerte abdecken soll.",
    },
    en: {
      role: "Strategy & communication",
      summary: "Tanja helps you clarify your message and guides your project through to launch.",
      bio: "Tanja Jans is your contact in Steinhausen. She works with you to identify your audience, organise your content and agree what the quote should cover.",
    },
  },
  {
    id: "abu", name: "Abouelkhair Mohamed", shortName: "Abu", icon: "monitor",
    image: "assets/imgs/team/abu.jpg", width: 768, height: 1344,
    linkedin: "https://www.linkedin.com/in/aboelkheir-mohamed/",
    de: {
      role: "UX/UI & Entwicklung",
      summary: "Abu gestaltet klare Nutzerwege und entwickelt Websites, Onlineshops und Apps.",
      bio: "Abu gestaltet und entwickelt deine Website, deinen Shop oder deine App. Mit ihm probierst du etwa eine Buchung am Handy aus und prüfst, welche Angaben dein Team danach erhält.",
    },
    en: {
      role: "UX/UI & development",
      summary: "Abu designs clear user journeys and builds websites, online stores and apps.",
      bio: "Abu designs and builds your website, shop or app. You can test a booking on a phone with him, for example, and check which details reach your team.",
    },
  },
];

export const about = {
  id: "about",
  type: "about",
  de: {
    path: "/ueber-uns/",
    title: "Über uns · Digitalstudio in Steinhausen | ABUJA",
    description: "Lerne Tanja Jans und Abouelkhair Mohamed kennen. So arbeitet das ABUJA Digitalstudio aus Steinhausen bei Zug mit KMU in der ganzen Schweiz.",
    heading: "Digitalstudio in Steinhausen bei Zug.",
    intro: "Wir gestalten und entwickeln Websites, Onlineshops und Apps für KMU in der ganzen Schweiz. ABUJA ist ein Angebot der Tanja Jans GmbH. Die separat gekennzeichneten Arbeiten stammen aus Abus Portfolio bei Abu Designs.",
    homeLabel: "Über uns", homeTeam: "Unser Team.", more: "Mehr über uns",
    studio: "Über ABUJA", locationLabel: "Zusammenarbeit vor Ort", location: "Steinhausen bei Zug",
    locationCopy: "Nach Absprache besuchen wir dich in deinem Betrieb. Schreib Tanja, wo du arbeitest und welchen Ablauf du uns zeigen möchtest.",
    workLabel: "Zusammenarbeit", teamLabel: "Deine Ansprechpersonen",
    contactLabel: "Kontakt", contactHeading: "Was möchtest du mit Tanja besprechen?", contactAction: "Tanja schreiben",
    sections: [
      {
        heading: "So arbeiten wir.",
        text: "Du arbeitest direkt mit uns beiden. Zeig uns eine typische Anfrage ohne persönliche Daten. Wir gehen mit dir durch, was deine Kundschaft vor dem Absenden wissen muss und wie dein Team die Anfrage bearbeitet.",
        links: [{ href: webDevelopment.de.path, label: "Beispiele für KMU-Websites ansehen" }],
        steps: [
          ["Ziele klären", "Mit Tanja legst du Zielgruppe, Inhalte und Projektumfang fest."],
          ["Gestalten und umsetzen", "Abu entwickelt Nutzerwege und Entwürfe, die du vor der Umsetzung ausprobieren kannst."],
          ["Übergeben", "Wir erklären dir, wie du deine Inhalte selbst pflegst."],
        ],
      },
      { heading: "Das Team hinter ABUJA." },
    ],
  },
  en: {
    path: "/en/about/",
    title: "About our studio in Steinhausen | ABUJA",
    description: "Meet Tanja Jans and Abouelkhair Mohamed and see how our digital studio near Zug works with small and medium-sized businesses across Switzerland.",
    heading: "A digital studio in Steinhausen near Zug.",
    intro: "We design and build websites, online stores and apps for small and medium-sized businesses across Switzerland. ABUJA is a service of Tanja Jans GmbH. Work labelled Abu Designs comes from Abu’s own portfolio.",
    homeLabel: "About us", homeTeam: "Our team.", more: "More about us",
    studio: "About ABUJA", locationLabel: "Meeting in person", location: "Steinhausen near Zug",
    locationCopy: "We can arrange to visit your business. Tell Tanja where you’re based and what you’d like to walk us through.",
    workLabel: "Working together", teamLabel: "Your points of contact",
    contactLabel: "Contact", contactHeading: "What would you like to discuss with Tanja?", contactAction: "Message Tanja",
    sections: [
      {
        heading: "How we work.",
        text: "You work directly with both of us. Bring a typical enquiry with personal details removed. We’ll go through what a customer needs to know before sending it and how your team handles it afterwards.",
        links: [{ href: webDevelopment.en.path, label: "Explore examples of small business websites" }],
        steps: [
          ["Define the goals", "Tanja helps you agree on the audience, content and scope of the project."],
          ["Design and build", "Abu creates user journeys and prototypes you can try before development."],
          ["Hand over", "We show you how to update your content yourself."],
        ],
      },
      { heading: "The team behind ABUJA." },
    ],
  },
};

for (const locale of ["de", "en"]) {
  const [work, team] = about[locale].sections;
  work.items = work.steps.map(([title, description]) => `${title} — ${description}`);
  team.items = people.map((person) => `${person.name} — ${person[locale].bio}`);
}
