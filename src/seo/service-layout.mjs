import { portalAssets, renderPortalService } from "./portal-service.mjs";
import { mobileServiceAssets, renderMobileService } from "./mobile-service.mjs";
import { renderGuideTools } from "./guide-tools.mjs";
import { websitePriceLink } from "./website-pricing.mjs";
import { solarIcon } from "../ui/solar-icons.mjs";
import { contactActions } from "../ui/contact-actions.mjs";
import { escape, getPage, href } from "./site.mjs";

const labels = {
  de: { quote: "Offerte anfragen", why: "Warum ABUJA?", questions: "Häufige Fragen" },
  en: { quote: "Request a quote", why: "Why ABUJA?", questions: "Frequently asked questions" },
};

const laptop = "assets/imgs/devices/macbook-pro-1280.webp";
const phone = "assets/imgs/devices/iphone-pro-480.webp";
const retinaPhone = "assets/imgs/devices/iphone-pro-768.webp";

export function serviceAssets(page) {
  if (page.id === "app-development") return mobileServiceAssets;
  if (page.id === "web-apps") return portalAssets;
  return page.device ? [laptop, page.device.mobile, phone, retinaPhone] : [];
}

function serviceImage(local, base, className, attributes) {
  return `<img class="${className}" src="${escape(href(local.image, base))}" width="${local.imageWidth}" height="${local.imageHeight}" alt="${escape(local.imageAlt)}" ${attributes} decoding="async" />`;
}

function heroArt(page, local, base) {
  const image = serviceImage(local, base, "service-image", 'fetchpriority="high"');
  if (!page.device) return image;
  const asset = (path) => escape(href("/" + path, base));
  const mobile = page.device.mobile;
  return `<div class="device-pair">
    <div class="hardware macbook">
      <div class="hardware-screen">${image}</div>
      <img class="hardware-frame" src="${asset(laptop)}" width="1280" height="853" alt="" decoding="async" />
    </div>
    <div class="hardware iphone" aria-hidden="true">
      <div class="hardware-screen"><img src="${asset(mobile)}" alt="" decoding="async" /></div>
      <img class="hardware-frame" src="${asset(phone)}" srcset="${asset(phone)} 480w, ${asset(retinaPhone)} 768w" sizes="(max-width: 760px) 21vw, 12vw" width="480" height="964" alt="" decoding="async" />
    </div>
  </div>`;
}

export function renderService(page, locale, base, breadcrumbs, renderSection) {
  if (page.id === "app-development") return renderMobileService(page, locale, base, breadcrumbs);
  if (page.id === "web-apps") return renderPortalService(page, locale, base, breadcrumbs);
  const local = page[locale];
  const copy = labels[locale];
  const [offer, process, ...sections] = local.sections;
  const actions = contactActions(locale, base, copy.quote, { quote: true });
  const { cards, benefits, steps, cta, next, projectName, demo, guides, pricing } = local.landing;
  const [project, ...moreProjects] = projectName ? sections : [];
  const projectLink = ({ id, label }, external = false) => {
    const entry = getPage(id)[locale];
    const target = external ? entry.externalUrl : entry.path;
    return `<a href="${escape(href(target, base))}" class="service-project-link" data-portfolio-click="${escape(id)}">${escape(label)} ${solarIcon("alt-arrow-right")}</a>`;
  };
  return `${breadcrumbs}
    <section class="service-hero${local.image ? "" : " service-hero--text"}" aria-labelledby="service-title">
      <div class="service-intro">
        <h1 id="service-title">${escape(local.heading)}</h1>
        <p class="lead">${escape(local.intro)}</p>
        ${sections.some(section => section.websitePrice) ? websitePriceLink(locale) : ""}
        ${pricing ? `<a class="website-price-link" href="#${escape(pricing.anchor)}">${escape(pricing.linkLabel)} ↓</a>` : ""}
        ${actions}
        ${demo ? projectLink(demo, true) : ""}
      </div>
      ${local.image ? `<figure class="service-figure">
        ${heroArt(page, local, base)}
        <figcaption>${escape(local.imageCaption)}</figcaption>
      </figure>` : ""}
    </section>
    <section aria-labelledby="service-offer">
      <h2 id="service-offer">${escape(offer.heading)}</h2>
      <p class="service-section-intro">${escape(offer.text)}</p>
      <ul class="service-grid service-offers" role="list">
        ${offer.items.map((item, index) => {
          const title = cards[index];
          return `<li>
            ${solarIcon(page.offerIcons[index])}<h3>${escape(title)}</h3>
            <p>${escape(item)}</p>
          </li>`;
        }).join("")}
      </ul>
    </section>
    <section aria-labelledby="service-benefits">
      <h2 id="service-benefits">${escape(local.landing.benefitHeading ?? copy.why)}</h2>
      <ul class="service-grid service-benefits" role="list">
        ${benefits.map(([title, description], index) => `<li>
          <span class="service-benefit-icon">${solarIcon(["target", "checklist", "layers"][index])}</span>
          <div><h3>${escape(title)}</h3><p>${escape(description)}</p></div>
        </li>`).join("")}
      </ul>
    </section>
    <section aria-labelledby="service-process">
      <h2 id="service-process">${escape(process.heading)}</h2>
      <p class="service-section-intro">${escape(process.text)}</p>
      <ol class="service-steps">
        ${steps.map((step, index) => `<li>
          <span aria-hidden="true">${index + 1}</span><strong>${escape(step)}</strong>
          ${process.items?.[index] ? `<p>${escape(process.items[index])}</p>` : ""}
        </li>`).join("")}
      </ol>
    </section>
    ${project ? `<section aria-labelledby="service-project">
      <h2 id="service-project">${escape(project.heading)}</h2>
      <div class="service-project">
        ${serviceImage(local, base, "service-project-image", 'loading="lazy"')}
        <div>
          <h3>${escape(projectName)}</h3>
          <p>${escape(project.text)}</p>
          ${project.id ? projectLink(project) : ""}
        </div>
      </div>
      ${moreProjects.length ? `<ul class="service-grid service-projects" role="list">
        ${moreProjects.map((example) => `<li>
          <h3>${escape(example.heading)}</h3>
          <p>${escape(example.text)}</p>
          ${projectLink(example)}
        </li>`).join("")}
      </ul>` : ""}
    </section>` : sections.map(renderSection).join("")}
    <div class="service-project-actions">
      <strong>${locale === "de" ? "Hast du ein ähnliches Projekt im Kopf?" : "Have a similar project in mind?"}</strong>
      ${actions}
    </div>
    ${pricing ? renderSection(pricing) : ""}
    ${guides ? renderSection(guides) : ""}
    ${renderGuideTools(page, locale, base)}
    <section class="service-faq" aria-labelledby="service-questions">
      <h2 id="service-questions">${copy.questions}</h2>
      ${local.faqs.map(({ question, answer }) => `<details data-faq><summary>${escape(question)}</summary><p>${escape(answer)}</p></details>`).join("")}
    </section>
    <section class="service-enquiry" aria-labelledby="service-enquiry">
      <div><h2 id="service-enquiry">${escape(cta)}</h2><p>${escape(next)}</p></div>
      ${actions}
    </section>`;
}
