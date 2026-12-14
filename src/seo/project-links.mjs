import { escape, getPage } from './site.mjs';

const testFlight = {
  styleiq: 'https://testflight.apple.com/join/6ZRB4nmA',
  naturprodukte: 'https://testflight.apple.com/join/mq8HfGBA',
};

export const newTab = 'target="_blank" rel="noopener noreferrer"';

export function projectLinks(id, locale) {
  const { externalUrl, externalLabel } = getPage(id)[locale];
  const links = [];
  if (testFlight[id]) links.push([testFlight[id], locale === 'de' ? 'In TestFlight testen' : 'Try on TestFlight']);
  if (externalUrl) links.push([externalUrl, externalLabel]);
  return links.map(([url, label]) =>
    `<a href="${escape(url)}" data-portfolio-click="${escape(id)}" ${newTab}>${escape(label)} ↗</a>`);
}
