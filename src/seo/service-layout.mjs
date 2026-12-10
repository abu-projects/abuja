import { solarIcon } from "../ui/solar-icons.mjs";
import { booking, escape, href, locales, whatsapp } from "./site.mjs";

const labels = {
  de: { quote: "Offerte anfragen", book: "Gespräch buchen", chat: "Jetzt auf WhatsApp schreiben", why: "Warum ABUJA?", process: "So läuft die Zusammenarbeit", questions: "Häufige Fragen", next: "Erzähl uns kurz, was du vorhast. Wir melden uns so schnell wie möglich." },
  en: { quote: "Request a quote", book: "Book a call", chat: "Chat on WhatsApp now", why: "Why ABUJA?", process: "How we work together", questions: "Frequently asked questions", next: "Tell us what you have in mind. We’ll get back to you as soon as we can." },
};

const laptop = "assets/imgs/devices/macbook-pro.webp";
const phone = "assets/imgs/devices/iphone-pro-480.webp";
const retinaPhone = "assets/imgs/devices/iphone-pro-768.webp";

export function serviceAssets(page) {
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
      <img class="hardware-frame" src="${asset(laptop)}" width="4256" height="2834" alt="" decoding="async" />
    </div>
    <div class="hardware iphone" aria-hidden="true">
      <div class="hardware-screen"><img src="${asset(mobile)}" alt="" decoding="async" /></div>
      <img class="hardware-frame" src="${asset(phone)}" srcset="${asset(phone)} 480w, ${asset(retinaPhone)} 768w" sizes="(max-width: 760px) 21vw, 12vw" width="480" height="964" alt="" decoding="async" />
    </div>
  </div>`;
}

function actions(locale, base, showWhatsApp = false) {
  const copy = labels[locale];
  return `<div class="seo-actions service-actions">
    <a href="${escape(href(locales[locale].home + "#contact-form", base))}" class="pill" data-contact data-quote>${copy.quote} ${solarIcon("alt-arrow-right")}</a>
    ${showWhatsApp
      ? `<a href="${whatsapp}" class="pill service-secondary">${solarIcon("chat-round-call")} ${copy.chat}</a>`
      : `<a href="${booking}" class="pill service-secondary" data-consultation>${copy.book}</a>`}
  </div>`;
}

function projectLinks(project, base) {
  return (project.links ?? []).map(({ href: target, label }) =>
    `<a href="${escape(href(target, base))}" class="service-project-link" data-portfolio-click="${escape(project.id)}">${escape(label)} ${solarIcon("alt-arrow-right")}</a>`,
  ).join("");
}

export function renderService(page, locale, base, breadcrumbs, renderSection) {
  const local = page[locale];
  const copy = labels[locale];
  const [offer, process, ...sections] = local.sections;
  const { cards, benefits, steps, cta, projectName } = local.landing;
  const [project, ...moreProjects] = projectName ? sections : [];
  return `${breadcrumbs}
    <section class="service-hero${local.image ? "" : " service-hero--text"}" aria-labelledby="service-title">
      <div class="service-intro">
        <h1 id="service-title">${escape(local.heading)}</h1>
        <p class="lead">${escape(local.intro)}</p>
        ${actions(locale, base)}
      </div>
      ${local.image ? `<figure class="service-figure">
        ${heroArt(page, local, base)}
        <figcaption>${escape(local.imageCaption)}</figcaption>
      </figure>` : ""}
    </section>
    <section aria-labelledby="service-offer">
      <h2 id="service-offer">${escape(offer.heading)}</h2>
      <p class="service-section-intro">${escape(offer.text)}</p>
      <ul class="service-grid service-offers">
        ${offer.items.map((item, index) => {
          const title = cards[index];
          const prefix = title + ". ";
          const description = item.startsWith(prefix) ? item.slice(prefix.length) : item;
          return `<li>
            ${solarIcon(page.offerIcons[index])}<h3>${escape(title)}</h3>
            <p>${escape(description)}</p>
          </li>`;
        }).join("")}
      </ul>
    </section>
    <section aria-labelledby="service-benefits">
      <h2 id="service-benefits">${copy.why}</h2>
      <ul class="service-grid service-benefits">
        ${benefits.map(([title, description], index) => `<li>
          <span class="service-benefit-icon">${solarIcon(["target", "checklist", "layers"][index])}</span>
          <div><h3>${escape(title)}</h3><p>${escape(description)}</p></div>
        </li>`).join("")}
      </ul>
    </section>
    <section aria-labelledby="service-process">
      <h2 id="service-process">${process.items ? escape(process.heading) : copy.process}</h2>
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
          ${projectLinks(project, base)}
        </div>
      </div>
      ${moreProjects.length ? `<ul class="service-grid service-projects">
        ${moreProjects.map((example) => `<li>
          <h3>${escape(example.heading)}</h3>
          <p>${escape(example.text)}</p>
          ${projectLinks(example, base)}
        </li>`).join("")}
      </ul>` : ""}
    </section>` : sections.map(renderSection).join("")}
    <section class="service-faq" aria-labelledby="service-questions">
      <h2 id="service-questions">${copy.questions}</h2>
      ${local.faqs.map(({ question, answer }) => `<details data-faq><summary>${escape(question)}</summary><p>${escape(answer)}</p></details>`).join("")}
    </section>
    <section class="service-enquiry" aria-labelledby="service-enquiry">
      <div><h2 id="service-enquiry">${escape(cta)}</h2><p>${copy.next}</p></div>
      ${actions(locale, base, true)}
    </section>`;
}
