import { renderTeamCards, studioTitle } from "../ui/team.mjs";
import { escape, href, locales } from "./site.mjs";

export function renderAbout(local, locale, base) {
  const [work, team] = local.sections;
  const [service] = work.links;
  const contact = href(locales[locale].home, base) + "#contact-form";

  return `<main id="main" class="about-main">
    <section class="about-hero" aria-labelledby="about-heading">
      <div class="wrap about-hero-layout">
        <div>
          <p class="kicker editorial-kicker">${escape(local.studio)}</p>
          <h1 class="editorial-heading" id="about-heading">${studioTitle(locale)}</h1>
          <p class="about-lead">${escape(local.intro)}</p>
        </div>
        <div class="about-location">
          <p class="kicker">${escape(local.locationLabel)}</p>
          <p class="about-location-name">${escape(local.location)}</p>
          <p>${escape(local.locationCopy)}</p>
        </div>
      </div>
    </section>
    <section class="about-work" aria-labelledby="about-work-heading">
      <div class="wrap about-work-layout">
        <div>
          <p class="kicker editorial-kicker">${escape(local.workLabel)}</p>
          <h2 id="about-work-heading">${escape(work.heading)}</h2>
          <p>${escape(work.text)}</p>
          <a class="inline-link" href="${escape(href(service.href, base))}" data-service-click="web-development">${escape(service.label)} <span aria-hidden="true">→</span></a>
        </div>
        <ol class="about-work-steps" role="list">
          ${work.steps.map(([heading, description], index) => `<li>
            <span class="about-step-number" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span>
            <div><h3>${escape(heading)}</h3><p>${escape(description)}</p></div>
          </li>`).join("")}
        </ol>
      </div>
    </section>
    <section class="team-section team-section--about" aria-labelledby="about-team-heading">
      <div class="wrap">
        <p class="kicker editorial-kicker">${escape(local.teamLabel)}</p>
        <h2 id="about-team-heading">${escape(team.heading)}</h2>
        ${renderTeamCards(locale, base, true)}
      </div>
    </section>
    <section class="about-contact" aria-labelledby="about-contact-heading">
      <div class="wrap about-contact-layout">
        <div>
          <p class="kicker">${escape(local.contactLabel)}</p>
          <h2 id="about-contact-heading">${escape(local.contactHeading)}</h2>
        </div>
        <a class="pill" href="${escape(contact)}" data-contact>${escape(local.contactAction)} <span aria-hidden="true">→</span></a>
      </div>
    </section>
  </main>`;
}
