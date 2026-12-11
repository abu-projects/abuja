import { about, people } from "../seo/about-content.mjs";
import { escape, href } from "../seo/site.mjs";
import { solarIcon } from "./solar-icons.mjs";

export function studioTitle(locale) {
  return escape(about[locale].heading).replace("Steinhausen", '<span class="title-accent">Steinhausen</span>');
}

export function renderTeamCards(locale, base, detailed = false) {
  const heading = detailed ? "h3" : "h4";
  return `<div class="people">${people.map((person) => {
    const { role, summary, bio } = person[locale];
    return `<article class="person-card" aria-labelledby="person-${person.id}">
      <div class="person-portrait person-portrait--${person.id}">
        <img src="${escape(href("/" + person.image, base))}" alt="${escape(person.name)}" width="${person.width}" height="${person.height}" loading="lazy" decoding="async"${detailed ? "" : " vite-ignore"} />
      </div>
      <div class="person-content">
        <span class="person-role">${solarIcon(person.icon, "editorial-icon")}${escape(role)}</span>
        <${heading} id="person-${person.id}">${escape(person.name)}</${heading}>
        <p>${escape(detailed ? bio : summary)}</p>
        <a class="person-link" href="${escape(person.linkedin)}" aria-label="LinkedIn · ${escape(person.name)}"><span class="linkedin-mark" aria-hidden="true">in</span>LinkedIn · ${escape(detailed && person.id === "abu" ? person.name : person.shortName)}</a>
      </div>
    </article>`;
  }).join("")}</div>`;
}

export function renderHomeTeam(locale, base) {
  const local = about[locale];
  return `<section id="team" class="section team-section team-section--home" aria-labelledby="team-intro-heading">
    <div class="wrap team-layout">
      <div class="team-intro">
        <p class="kicker editorial-kicker">${escape(local.homeLabel)}</p>
        <h2 id="team-intro-heading">${studioTitle(locale)}</h2>
        <p class="team-lead">${escape(local.intro)}</p>
      </div>
      <section class="team-profiles" aria-labelledby="team-heading">
        <h3 id="team-heading">${escape(local.homeTeam)}</h3>
        ${renderTeamCards(locale, base)}
        <a class="pill team-more" href="${escape(href(local.path, base))}">${escape(local.more)} <span aria-hidden="true">→</span></a>
      </section>
    </div>
  </section>`;
}
