import { catalog, escape, getPage } from './site.mjs';

const testFlight = {
  styleiq: 'https://testflight.apple.com/join/6ZRB4nmA',
  naturprodukte: 'https://testflight.apple.com/join/mq8HfGBA',
};

// Editorial links can point to a case, the live site, or a demo without its fragment.
const projectIds = new Map();
for (const page of catalog.filter(page => page.type === 'project')) {
  for (const local of [page.de, page.en]) {
    if (!local) continue;
    projectIds.set(local.path, page.id);
    if (local.externalUrl) projectIds.set(local.externalUrl.split('#')[0], page.id);
  }
}

export function projectTracking(target) {
  const id = projectIds.get(target.split('#')[0]);
  return id ? ` data-portfolio-click="${escape(id)}"` : '';
}

export const newTab = 'target="_blank" rel="noopener noreferrer"';

export function projectLinks(id, locale) {
  const { externalUrl, externalLabel, heading } = getPage(id)[locale];
  const links = [];
  if (testFlight[id]) links.push([testFlight[id], locale === 'de' ? 'Beta in TestFlight testen' : 'Try the beta on TestFlight']);
  if (externalUrl) links.push([externalUrl, externalLabel]);
  return links.map(([url, label]) =>
    `<a href="${escape(url)}" data-portfolio-click="${escape(id)}" aria-label="${escape(label)} · ${escape(heading.split(' · ')[0])}" ${newTab}>${escape(label)} ↗</a>`);
}
