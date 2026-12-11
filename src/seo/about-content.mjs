import { webDevelopment } from "./services.mjs";

export const people = [
  {
    id: "tanja", name: "Tanja Jans", shortName: "Tanja", icon: "target",
    image: "assets/imgs/hero.jpg", width: 1280, height: 1600,
    linkedin: "https://www.linkedin.com/in/tanja-jans-0a991395/",
    de: {
      role: "Strategie & Kommunikation",
      summary: "Tanja klärt die Botschaft mit dir und begleitet dein Projekt bis zum Launch.",
      bio: "Tanja ist deine erste Ansprechpartnerin. Mit dir schärft sie die Positionierung, ordnet die Inhalte und hält fest, was dein Projekt zum Start wirklich braucht.",
    },
    en: {
      role: "Strategy & communication",
      summary: "Tanja helps you clarify your message and guides your project through to launch.",
      bio: "Tanja is your first point of contact. She works with you to sharpen your positioning, organise your content and agree what your project needs for launch.",
    },
  },
  {
    id: "abu", name: "Abouelkhair Mohamed", shortName: "Abu", icon: "monitor",
    image: "assets/imgs/team/abu.jpg", width: 768, height: 1344,
    linkedin: "https://www.linkedin.com/in/aboelkheir-mohamed/",
    de: {
      role: "UX/UI & Entwicklung",
      summary: "Abu gestaltet klare Nutzerwege und entwickelt Websites, Onlineshops und Apps.",
      bio: "Abu übersetzt Anforderungen in klare Nutzerwege, klickbare Entwürfe und funktionierende Oberflächen. Er übernimmt die technische Umsetzung und zeigt dir bei der Übergabe, wie du Inhalte selbst pflegst.",
    },
    en: {
      role: "UX/UI & development",
      summary: "Abu designs clear user journeys and builds websites, online stores and apps.",
      bio: "Abu turns requirements into clear user journeys, clickable prototypes and working interfaces. He takes care of development and shows you how to update your content at handover.",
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
    intro: "Wir gestalten und entwickeln Websites, Onlineshops und Apps für KMU in der ganzen Schweiz.",
    homeLabel: "Über uns", homeTeam: "Unser Team.", more: "Mehr über uns",
    studio: "Über ABUJA", locationLabel: "Unser Standort", location: "Steinhausen bei Zug",
    locationCopy: "Für Unternehmen in der ganzen Schweiz.",
    workLabel: "Zusammenarbeit", teamLabel: "Deine Ansprechpersonen",
    contactLabel: "Kontakt", contactHeading: "Was möchtest du umsetzen?", contactAction: "Projekt besprechen",
    sections: [
      {
        heading: "So arbeiten wir.",
        text: "Du sprichst direkt mit uns beiden. Gemeinsam klären wir, was deine Kundschaft online finden, buchen oder kaufen soll.",
        links: [{ href: webDevelopment.de.path, label: "Webdesign für KMU ansehen" }],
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
    intro: "We design and build websites, online stores and apps for small and medium-sized businesses across Switzerland.",
    homeLabel: "About us", homeTeam: "Our team.", more: "More about us",
    studio: "About ABUJA", locationLabel: "Where we’re based", location: "Steinhausen near Zug",
    locationCopy: "Working with businesses across Switzerland.",
    workLabel: "Working together", teamLabel: "Your points of contact",
    contactLabel: "Contact", contactHeading: "What would you like to build?", contactAction: "Discuss your project",
    sections: [
      {
        heading: "How we work.",
        text: "You work directly with both of us. Together we clarify what your customers should be able to find, book or buy online.",
        links: [{ href: webDevelopment.en.path, label: "Explore web design for small businesses" }],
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
