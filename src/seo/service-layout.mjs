import { websiteCheck } from '../ui/website-check.mjs';
import { newTab, projectLinks } from './project-links.mjs';
import { portalAssets, serviceSpec as portals } from './portal-service.mjs';
import { mobileServiceAssets, serviceSpec as mobile } from './mobile-service.mjs';
import { websiteAssets, serviceSpec as websites } from './websites-band.mjs';
import { serviceSpec as shops } from './shops-band.mjs';
import { serviceSpec as design } from './ux-band.mjs';
import { serviceSpec as automation } from './automation-band.mjs';
import { serviceSpec as branding } from './branding-band.mjs';
import { renderGuideTools } from './guide-tools.mjs';
import { solarIcon } from '../ui/solar-icons.mjs';
import { contactActions, serviceActions } from '../ui/contact-actions.mjs';
import { escape as e, getPage, href } from './site.mjs';

const services = {
  'workflow-automation': { spec: automation, className: 'automation-service' },
  'app-development': { spec: mobile, assets: mobileServiceAssets },
  'web-apps': { spec: portals, assets: portalAssets, className: 'portal-service' },
  'web-development': { spec: websites, assets: websiteAssets },
  ecommerce: { spec: shops },
  'ux-ui-design': { spec: design },
  'branding-marketing': { spec: branding },
};

export function serviceAssets(page) {
  return services[page.id].assets ?? [];
}

function caseRows(projects, locale, base) {
  const label = locale === 'de' ? 'Fallstudie ansehen' : 'View case study';
  return projects.map(item => {
    const source = item.imageWidth ? item : getPage(item.id)[locale];
    const art = item.visual ?? `<img src="${e(href(item.image, base))}" width="${source.imageWidth}" height="${source.imageHeight}"
      alt="${e(item.imageAlt ?? source.imageAlt ?? item.name)}" loading="lazy" decoding="async">`;
    return `<article class="service-case">
    <div class="service-case-art" data-motion="frame">${art}</div>
    <div>
      ${item.tag ? `<p class="app-kicker">${e(item.tag)}</p>` : ''}
      <h3>${e(item.name)}</h3>
      <p>${e(item.text)}</p>
      <a href="${e(href(item.url, base))}" data-portfolio-click="${e(item.id)}">${e(item.label ?? label)} ↗</a>
      ${item.showDemo ? projectLinks(item.id, locale)[0] : ''}
    </div>
  </article>`;
  }).join('');
}

export function renderService(page, locale, base, breadcrumbs, renderSection) {
  const local = page[locale];
  const { spec, className = '' } = services[page.id];
  const t = spec(page, local, base, locale, renderSection);
  const { pricing, guides } = local.landing;
  const actions = contactActions(locale, base, t.quote, { quote: true });
  const anchor = t.workAnchor ?? 'service-projects';
  const workUrl = t.workUrl ? href(t.workUrl, base) : '#' + anchor;
  const faq = t.faq ?? (locale === 'de' ? 'Häufige Fragen.' : 'Frequently asked questions.');
  const preview = t.preview ?? `<div class="app-preview" data-service-motion="${e(page.id)}">${t.hero}</div>`;
  return `<div class="mobile-service${className ? ' ' + className : ''}">
    <section class="app-band app-hero" aria-labelledby="service-title"><div class="app-inner">
      ${breadcrumbs}
      ${t.switcher ?? ''}
      <div class="app-hero-grid"><div>
        <p class="app-kicker">${e(t.label)}</p>
        <h1 id="service-title">${e(t.heading ?? local.heading)}</h1>
        <p class="lead">${e(t.intro ?? local.intro)}</p>
        ${t.heroExtra ?? ''}
        ${pricing ? `<a class="website-price-link" href="#${e(pricing.anchor)}">${e(pricing.linkLabel)} ↓</a>` : ''}
        ${serviceActions(locale, base)}
        <a class="app-hero-link" href="${e(workUrl)}"${t.workId ? ` data-portfolio-click="${e(t.workId)}" ${newTab}` : ''}>${e(t.workLink)} ${t.workUrl ? '↗' : '↓'}</a>
      </div>${preview}</div>
    </div></section>
    <section class="app-band app-paper" aria-labelledby="app-process"><div class="app-inner">
      <h2 id="app-process">${e(t.process)}</h2>
      <ul class="app-cards" role="list">${t.cards.map(([icon, title, detail]) =>
        `<li><div class="app-icon">${solarIcon(icon)}</div><h3>${e(title)}</h3><p>${e(detail)}</p></li>`).join('')}</ul>
      ${t.afterCards ?? ''}
    </div></section>
    ${['web-development', 'ux-ui-design'].includes(page.id) ? websiteCheck(locale) : ''}
    <section class="app-band app-work" id="${anchor}" aria-labelledby="app-work-title"><div class="app-inner">
      <h2 id="app-work-title">${e(t.work)}</h2>
      ${t.workIntro ? `<p>${e(t.workIntro)}</p>` : ''}
      ${t.projectMarkup ?? `<section class="service-references">${caseRows(t.projects, locale, base)}</section>`}
      ${t.workActions ?? actions}
    </div></section>
    <div class="app-band app-paper app-support"><div class="app-inner">
      ${t.afterWork ?? ''}
      ${pricing ? renderSection({ ...pricing, priceActions: serviceActions(locale, base) }) : ''}
      <section aria-labelledby="app-faq-title">
        <h2 id="app-faq-title">${e(faq)}</h2>
        <div class="service-faq">${local.faqs.map(({ question, answer }) =>
          `<details data-faq><summary>${e(question)}</summary><p>${e(answer)}</p></details>`).join('')}</div>
      </section>
      ${guides ? renderSection(guides) : t.guide ?? ''}
      ${renderGuideTools(page, locale, base)}
    </div></div>
    <section class="app-band app-enquiry" aria-labelledby="app-enquiry-title"><div class="app-inner">
      <div><h2 id="app-enquiry-title">${e(t.cta)}</h2><p>${e(t.next)}</p></div>${t.closingActions ?? actions}
    </div></section>
  </div>`;
}
