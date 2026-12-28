export const PRODUCTION_ORIGIN = 'https://abuja.ch';
export const CONSENT_KEY = 'abuja-consent-v1';
const CONSENT_MAX_AGE = 180 * 24 * 60 * 60 * 1000;

const guideSelectors = {
  website_calculator_use: '#cost-calculator[data-market="web"]',
  shop_calculator_use: '#cost-calculator[data-market="shop"]',
  project_brief_use: '#project-brief',
  relaunch_checklist_use: '[data-page-topic="website-relaunch"] .seo-checklist',
};

// Track the first consented edit per tool. Never inspect the input event or field data.
export function observeGuideUsage(root, allowed, send) {
  for (const [name, selector] of Object.entries(guideSelectors)) {
    let recorded = false;
    for (const element of root.querySelectorAll(selector)) {
      element.addEventListener('input', () => {
        if (recorded || !allowed()) return;
        recorded = true;
        send(name);
      });
    }
  }
}

const fields = {
  ...Object.fromEntries(Object.keys(guideSelectors).map(name => [name, []])),
  page_view: [],
  service_view: ['service_name'],
  service_click: ['service_name', 'project_name'],
  case_study_view: ['project_name'],
  portfolio_click: ['project_name', 'target_type'],
  case_study_click: ['project_name', 'target_type'],
  case_demo_click: ['project_name', 'target_type'],
  app_beta_click: ['project_name', 'target_type'],
  contact_form_start: ['form_id'],
  quote_click: ['cta_location'],
  contact_form_error: ['form_id', 'error_type'],
  generate_lead: ['form_id'],
  whatsapp_click: ['contact_method'],
  phone_click: ['contact_method'],
  email_click: ['contact_method'],
  language_switch: ['target_language'],
  external_link_click: ['destination_domain'],
  faq_open: ['faq_number'],
  scroll_depth: ['scroll_percentage'],
  file_download: [],
};

const slug = /^[a-z][a-z0-9-]{0,59}$/;
const hostname = /^(?:[a-z0-9-]+\.)+[a-z]{2,}$/;
const errorTypes = new Set(['validation', 'unavailable', 'delivery']);
const contactMethods = new Set(['whatsapp', 'phone', 'email']);
const pageTypes = new Set(['home', 'service', 'services', 'case-study', 'projects', 'about', 'contact', 'insights', 'privacy', 'legal', 'error']);
const searchHosts = new Set([
  'google.ch', 'google.com', 'google.de', 'google.fr', 'google.it',
  'bing.com', 'duckduckgo.com', 'search.yahoo.com', 'ecosia.org', 'search.brave.com',
]);

export function resolveConfig(env, location, canonical) {
  if (!env.PROD || env.VITE_ANALYTICS_ENABLED !== 'true' || location.origin !== PRODUCTION_ORIGIN) return;
  if (env.MODE === "staging") return;
  if (!canonical || canonical.origin !== PRODUCTION_ORIGIN || canonical.search || canonical.hash ||
      canonical.pathname !== location.pathname) return;
  const gaId = env.VITE_GA4_MEASUREMENT_ID?.trim();
  const gtmId = env.VITE_GTM_CONTAINER_ID?.trim();
  if (gaId && gtmId) return;
  const debug = env.VITE_ANALYTICS_DEBUG_MODE === 'true';
  if (/^G-[A-Z0-9]+$/.test(gaId ?? '')) return { gaId, debug };
  if (/^GTM-[A-Z0-9]+$/.test(gtmId ?? '')) return { gtmId, debug };
}

export function parseConsent(raw, now = Date.now()) {
  try {
    const value = JSON.parse(raw);
    if (typeof value?.analytics === 'boolean' && Number.isFinite(value.savedAt) &&
        value.savedAt <= now && now - value.savedAt < CONSENT_MAX_AGE) return value.analytics;
  } catch {
    // Invalid or expired storage is treated as a first visit.
  }
  return null;
}

export function safeReferrer(raw) {
  try {
    const url = new URL(raw);
    if (!['https:', 'http:'].includes(url.protocol)) return '';
    if (url.origin === PRODUCTION_ORIGIN) return PRODUCTION_ORIGIN + '/';
    if (searchHosts.has(url.hostname.replace(/^www\./, ''))) return url.origin + '/';
  } catch {
    // Missing referrers are valid for direct traffic.
  }
  return '';
}

export function pageContext(canonical, referrer, language, type) {
  return {
    page_location: canonical ? canonical.origin + canonical.pathname : '',
    page_referrer: safeReferrer(referrer),
    page_language: language.startsWith('en') ? 'en' : 'de-CH',
    page_type: pageTypes.has(type) ? type : 'home',
  };
}

function validField(key, value) {
  if (key === 'target_type') return ['case', 'demo', 'beta', 'website'].includes(value);
  if (key === 'target_language') return ['de-CH', 'en'].includes(value);
  if (key === 'error_type') return errorTypes.has(value);
  if (key === 'contact_method') return contactMethods.has(value);
  if (key === 'form_id') return value === 'project-enquiry';
  if (key === 'scroll_percentage') return [25, 50, 75, 90].includes(value);
  if (key === 'faq_number') return Number.isSafeInteger(value) && value > 0 && value <= 100;
  if (key === 'destination_domain') return typeof value === 'string' && value.length <= 100 && hostname.test(value);
  return typeof value === 'string' && slug.test(value);
}

export function eventParameters(event, input = {}) {
  if (!Object.hasOwn(fields, event)) return;
  return Object.fromEntries(fields[event].filter((key) => validField(key, input[key])).map((key) => [key, input[key]]));
}
