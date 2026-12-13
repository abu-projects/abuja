import { mobileServiceSections } from '../src/seo/mobile-service.mjs';
import { portalServiceSections } from '../src/seo/portal-service.mjs';
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { searchDiscovery } from '../src/agents/search-discovery.mjs';
import { abs, catalog, getPage, home, indexable, locales, opposite, whatsapp } from '../src/seo/site.mjs';

const labels = {
  de: { html: 'Webseite', questions: 'Häufige Fragen', related: 'Passende Seiten', more: 'Weitere Seiten', language: 'English' },
  en: { html: 'Website', questions: 'Frequently asked questions', related: 'Related pages', more: 'More pages', language: 'Deutsch' },
};

function markdownPath(path) {
  if (path.endsWith('/')) return `${path}index.md`;
  return path.replace(/\.html$/, '.md');
}

function link(label, path) {
  return `[${label.replace(/[\[\]]/g, '\\$&')}](<${abs(path)}>)`;
}

function renderPage(page, locale, pages) {
  const local = page[locale];
  const other = opposite(locale);
  const text = labels[locale];
  const parts = [
    `# ${local.heading}`,
    local.intro,
    page[other] ? [link(text.html, local.path), link(text.language, markdownPath(page[other].path))].join(' · ')
      : link(text.html, local.path),
  ];

  if (page.type === 'project') parts.push(local.caseType, local.caseGoal, local.caseResult);
  if (page.author) parts.push(page.author + (page.dateModified ? ' · ' + page.dateModified : ''));
  if (local.externalUrl) parts.push(link(local.externalLabel, local.externalUrl));
  if (local.bodyMarkdown) parts.push(local.bodyMarkdown);
  const sections = page.id === 'app-development' ? mobileServiceSections(locale)
    : page.id === 'web-apps' ? portalServiceSections(locale)
    : local.sections;
  for (const section of [...sections, local.landing?.pricing, local.landing?.guides].filter(Boolean)) {
    parts.push(`## ${section.heading}`, section.text);
    if (section.id && section.label) parts.push(link(section.label, getPage(section.id)[locale].path));
    for (const { name, id, text: summary } of section.references ?? []) {
      parts.push(`### ${name}`, summary, link(name, getPage(id)[locale].path));
    }
    if (section.followUp) parts.push(section.followUp);
    if (section.items?.length) parts.push(section.items.map((item) => `- ${item}`).join('\n'));
    if (section.links?.length) parts.push(section.links.map(({ label, href }) => `- ${link(label, href)}`).join('\n'));
  }
  if (local.faqs?.length) {
    parts.push(`## ${text.questions}`, ...local.faqs.map(({ question, answer }) => `### ${question}\n\n${answer}`));
  }
  const related = [...pages.filter((entry) => entry.parent === page.id), ...(page.related ?? []).map(getPage)]
    .filter((entry) => entry && pages.includes(entry));
  if (related.length) {
    parts.push(`## ${text.related}`, related.map((entry) => `- ${link(entry[locale].heading, markdownPath(entry[locale].path))}`).join('\n'));
  }
  parts.push(
    link(locale === "de" ? "Anfrage starten" : "Start an enquiry", home[locale].path + "#kontakt"),
    link(locale === "de" ? "Tanja auf WhatsApp schreiben" : "Message Tanja on WhatsApp", whatsapp),
  );
  return `${parts.filter(Boolean).join('\n\n')}\n`;
}

const searchFrontMatter = [
  '---',
  'agent:',
  ...Object.entries(searchDiscovery).map(([key, value]) => `  ${key}: ${JSON.stringify(value)}`),
  '---',
  '',
  '',
].join('\n');

function writeSearchablePage(output, page, locale, markdown, searchIndex) {
  const { path, heading } = page[locale];
  const destination = join(output, markdownPath(path));
  mkdirSync(dirname(destination), { recursive: true });
  writeFileSync(destination, searchFrontMatter + markdown);

  const sections = markdown.trim().split(/\n(?=#{1,3} )/);
  for (const section of sections) {
    const separator = section.indexOf('\n');
    if (separator === -1) continue;
    const title = section.slice(0, separator).replace(/^#+ /, '');
    if ([labels[locale].related, labels[locale].more].includes(title)) continue;
    const text = section.slice(separator + 1)
      .replace(/\[([^\]]+)\]\((?:<[^>]+>|[^)]+)\)/g, '$1')
      .replace(/\*\*|^-\s+/gm, '')
      .replace(/\s+/g, ' ').trim();
    if (text) searchIndex.push({ url: abs(path), page: heading, title, text, locale });
  }
}

export function writeAgentContent(output) {
  const pages = catalog.filter((page) => page !== home && indexable(page));
  const searchIndex = [];
  for (const locale of Object.keys(locales)) {
    const localizedPages = pages.filter((page) => page[locale]);
    for (const page of localizedPages) {
      writeSearchablePage(output, page, locale, renderPage(page, locale, localizedPages), searchIndex);
    }
    const topPages = localizedPages.filter((page) => page.parent === 'home' || !page.parent);
    const rootDocument = join(output, markdownPath(home[locale].path));
    let markdown = readFileSync(rootDocument, 'utf8');
    if (topPages.length) {
      const links = topPages.map((page) => `- ${link(page[locale].heading, markdownPath(page[locale].path))}`);
      markdown += `\n## ${labels[locale].more}\n\n${links.join('\n')}\n`;
    }
    writeSearchablePage(output, home, locale, markdown, searchIndex);
  }
  writeFileSync(join(output, '.well-known', 'search-index.json'), JSON.stringify(searchIndex));

  const skillsPath = join(output, '.well-known', 'agent-skills');
  const skillUrl = 'explore-abuja/SKILL.md';
  const skill = readFileSync(join(skillsPath, skillUrl));
  const skills = {
    $schema: 'https://schemas.agentskills.io/discovery/0.2.0/schema.json',
    skills: [{
      name: 'explore-abuja',
      type: 'skill-md',
      description: 'Find Abuja’s public services, project references and project enquiry options.',
      url: `/.well-known/agent-skills/${skillUrl}`,
      digest: `sha256:${createHash('sha256').update(skill).digest('hex')}`,
    }],
  };
  writeFileSync(join(skillsPath, 'index.json'), `${JSON.stringify(skills, null, 2)}\n`);
}
