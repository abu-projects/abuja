// Swiss provider guides, checked December 2026. Keep setup and monthly costs separate.
export const guides = {
  web: {
    name: 'Beyondweb',
    url: 'https://www.beyondweb.ch/blog/was-kostet-eine-webseite-in-der-schweiz/',
    scenarios: [
      { de: 'KMU-Website, 4–15 Seiten', en: 'SME site, 4–15 pages', setup: [5000, 15000], monthly: [50, 50] },
      { de: 'Einzelseite', en: 'Single page', setup: [1000, 3500], monthly: [25, 50] },
      { de: 'Komplex mit Schnittstellen', en: 'Complex site with integrations', setup: [10000, 30000], monthly: [150, 250] },
    ],
  },
  shop: {
    name: 'Brackmedia',
    url: 'https://brackmedia.ch/webshop-erstellen-lassen-kosten/',
    scenarios: [
      { de: 'Vorlage, bis ca. 50 Produkte', en: 'Template, up to about 50 products', setup: [4000, 8000], monthly: [50, 150] },
      { de: 'Filter, 100–1’000 Produkte', en: 'Filters, 100–1,000 products', setup: [10000, 25000], monthly: [150, 400] },
      { de: 'ERP und B2B-Preise', en: 'ERP and B2B pricing', setup: [25000, 60000], monthly: [400, 1200] },
    ],
  },
};

export const horizons = [1, 2, 3, 5];
export const maxCost = 9999999;

// Empty fields use the published reference. An explicit zero overrides it.
export function calculateBudget(scenario, years, setup = '', monthly = '') {
  if (!scenario || !horizons.includes(years)) return null;
  const range = (input, reference) => {
    if (input === '') return reference;
    const n = Number(input);
    return Number.isInteger(n) && n >= 0 && n <= maxCost ? [n, n] : null;
  };
  const build = range(setup, scenario.setup);
  const running = range(monthly, scenario.monthly);
  if (!build || !running) return null;
  return {
    build, running, total: build.map((n, i) => n + years * 12 * running[i]),
    reference: { build: setup === '', running: monthly === '' },
  };
}

export function formatCost([min, max], locale) {
  // ICU versions disagree on the Swiss thousands separator. Match the guides in every browser.
  const number = new Intl.NumberFormat(locale === 'de' ? 'de-CH' : 'en', { useGrouping: true });
  const format = value => number.formatToParts(value)
    .map(part => locale === 'de' && part.type === 'group' ? '’' : part.value).join('');
  return 'CHF ' + format(min) + (min === max ? '' : '–' + format(max));
}

// Use the same attribution on screen and in the opt-in export, even for mixed inputs.
export function budgetExample(guide, scenario, budget, term, locale) {
  const de = locale === 'de';
  const source = key => budget.reference[key] ? guide.name + ' (2026)' : de ? 'Eigene Eingabe' : 'Entered manually';
  const line = (key, label) => label + ' · ' + formatCost(budget[key], locale) + ' · ' + source(key);
  const text = [
    de ? 'Rechenbeispiel unabhängig von ABUJA-Preisen' : 'Planning example independent of ABUJA pricing',
    scenario[locale],
    line('build', de ? 'Aufbau' : 'Build'),
    line('running', de ? 'Monatlich' : 'Monthly'),
    term + ' · ' + formatCost(budget.total, locale),
  ].join('\n');
  return { buildSource: source('build'), monthlySource: source('running'), text };
}

// php/contact.php limits the UTF-8 message in bytes after multipart newline conversion.
export function fitsMessage(value, maxLength) {
  if (maxLength >= 0 && value.length > maxLength) return false;
  return new TextEncoder().encode(value.replace(/\r?\n/g, '\r\n')).length <= 10000;
}

// Only the relaunch checklist is persisted. Bump the key if steps are reordered.
export const progressKey = 'abuja:relaunch:v1';
export function readProgress(value, count) {
  if (value?.length !== count || !/^[01]+$/.test(value)) return null;
  return Array.from(value, bit => bit === '1');
}
