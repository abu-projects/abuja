import './consent.css';
import { mountConsent } from './consent.js';
import { eventParameters, pageContext, resolveConfig } from './core.js';
import { createTransport } from './transport.js';

const serviceCards = ['branding-marketing', 'web-design', 'ecommerce', 'app-development', 'ux-ui-design'];
const projectStories = { rail: 'rail-cycles', physio: 'physio-beckenboden-yoga', shuttle: 'transpara' };
const visibilityThresholds = [25, 50, 75, 90];

function identifyClick(target, send) {
  const item = target.closest('a[href], [data-service-index], [data-service-click], [data-portfolio-click], [data-consultation]');
  if (!item) return;

  const { serviceClick, serviceIndex, portfolioClick, languageSwitch } = item.dataset;
  const serviceName = serviceClick ?? serviceCards[serviceIndex];
  const projectName = portfolioClick ?? projectStories[item.closest('article.project')?.id];
  if (serviceName) send('service_click', { service_name: serviceName });
  if (projectName) send('portfolio_click', { project_name: projectName });

  const language = languageSwitch ?? item.getAttribute('hreflang');
  if (language === 'de' || language === 'de-CH' || language === 'en') {
    send('language_switch', { target_language: language === 'en' ? 'en' : 'de-CH' });
  }

  const location = item.closest('footer') ? 'footer' : item.closest('header') ? 'header' : 'content';
  if (item.hasAttribute('data-quote')) send('quote_click', { cta_location: location });
  const consultation = item.hasAttribute('data-consultation');
  if (consultation) send('consultation_click', { cta_location: location });
  if (!item.matches('a[href]')) return;
  const url = new URL(item.href, document.baseURI);
  if (url.protocol === 'mailto:') return send('email_click', { contact_method: 'email' });
  if (url.protocol === 'tel:') return send('phone_click', { contact_method: 'phone' });
  if (url.hostname === 'wa.me' || url.hostname === 'api.whatsapp.com') {
    return send('whatsapp_click', { contact_method: 'whatsapp' });
  }
  if (url.hostname === 'calendly.com') {
    if (!consultation) send('consultation_click', { cta_location: location });
    return send('booking_click', { cta_location: location });
  }
  if (!['https:', 'http:'].includes(url.protocol)) return;
  if (item.hasAttribute('download') || /\.(pdf|docx?|xlsx?|zip)$/i.test(url.pathname)) return send('file_download');
  if (url.origin !== window.location.origin) send('external_link_click', { destination_domain: url.hostname });
}

const canonicalHref = document.querySelector('link[rel="canonical"]')?.href;
const canonical = canonicalHref ? new URL(canonicalHref) : undefined;
const { pageType, pageTopic } = document.body.dataset;
const context = pageContext(canonical, document.referrer, document.documentElement.lang, pageType);
const config = resolveConfig(import.meta.env, window.location, canonical);
const transport = config && createTransport(config, context);
let active = false;
let pageViewed = false;

function send(event, input) {
  if (!active) return;
  const parameters = eventParameters(event, input);
  if (parameters) transport.send(event, parameters);
}

mountConsent({
  language: context.page_language,
  enabled: Boolean(config),
  privacyHref: document.querySelector('footer [data-privacy-link]')?.href,
  onChange(allowed) {
    const previous = active;
    active = allowed;
    if (!allowed) {
      if (previous && transport.disable()) window.location.reload();
      return;
    }
    transport.enable();
    if (pageViewed) return;
    pageViewed = true;
    send('page_view');
    if (context.page_type === 'service') send('service_view', { service_name: pageTopic });
    if (context.page_type === 'case-study') send('case_study_view', { project_name: pageTopic });
  },
});

if (transport) {
  for (const type of ['click', 'auxclick']) {
    document.addEventListener(type, (event) => {
      if (active && event.target instanceof Element && event.button < 2) identifyClick(event.target, send);
    }, { capture: true });
  }

  const faq = [...document.querySelectorAll('.faq-list details, [data-faq]')];
  // Arm after the initial toggle task so an authored open FAQ never registers as engagement.
  window.addEventListener('load', () => {
    faq.forEach((item, index) => {
      item.addEventListener('toggle', () => {
        if (item.open) send('faq_open', { faq_number: index + 1 });
      });
    });
  }, { once: true });

  for (const [id, projectName] of Object.entries(projectStories)) {
    document.querySelector('#' + id + ' details.story')?.addEventListener('toggle', (event) => {
      if (event.target.open) send('portfolio_click', { project_name: projectName });
    });
  }

  let formStarted = false;
  document.getElementById('contact-form')?.addEventListener('input', () => {
    if (!active || formStarted) return;
    formStarted = true;
    send('contact_form_start', { form_id: 'project-enquiry' });
  });

  const reached = new Set();
  let queuedScroll = false;
  window.addEventListener('scroll', () => {
    if (!active || queuedScroll || reached.size === visibilityThresholds.length) return;
    queuedScroll = true;
    requestAnimationFrame(() => {
      queuedScroll = false;
      if (!active) return;
      const documentHeight = document.documentElement.scrollHeight;
      if (documentHeight <= window.innerHeight) return;
      const depth = (window.scrollY + window.innerHeight) * 100 / documentHeight;
      for (const threshold of visibilityThresholds) {
        if (depth < threshold || reached.has(threshold)) continue;
        reached.add(threshold);
        send('scroll_depth', { scroll_percentage: threshold });
      }
    });
  }, { passive: true });
}

export function trackContactResult(result) {
  const form_id = 'project-enquiry';
  if (result === 'received') {
    send('generate_lead', { form_id });
  } else if (result === 'draft') {
    send('email_click', { contact_method: 'email' });
  } else {
    send('contact_form_error', { form_id, error_type: result });
  }
}
