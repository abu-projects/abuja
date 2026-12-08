import { createHash } from 'node:crypto';
import { appendFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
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
    [link(text.html, local.path), link(text.language, markdownPath(page[other].path))].join(' · '),
  ];

  if (local.externalUrl) parts.push(link(local.externalLabel, local.externalUrl));
  if (local.bodyMarkdown) parts.push(local.bodyMarkdown);
  for (const section of local.sections) {
    parts.push(`## ${section.heading}`, section.text);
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
  if (page.type === "article") parts.push(
    link(locale === "de" ? "Erzähl uns von deinem Projekt" : "Tell us about your project", home[locale].path + "#kontakt"),
    link(locale === "de" ? "Tanja auf WhatsApp schreiben" : "Message Tanja on WhatsApp", whatsapp),
  );
  return `${parts.filter(Boolean).join('\n\n')}\n`;
}

export function writeAgentContent(output) {
  const pages = catalog.filter((page) => page !== home && indexable(page));
  for (const locale of Object.keys(locales)) {
    for (const page of pages) {
      const destination = join(output, markdownPath(page[locale].path));
      mkdirSync(dirname(destination), { recursive: true });
      writeFileSync(destination, renderPage(page, locale, pages));
    }
    const topPages = pages.filter((page) => page.parent === 'home' || !page.parent);
    if (topPages.length) {
      const links = topPages.map((page) => `- ${link(page[locale].heading, markdownPath(page[locale].path))}`);
      const rootDocument = join(output, markdownPath(home[locale].path));
      appendFileSync(rootDocument, `\n## ${labels[locale].more}\n\n${links.join('\n')}\n`);
    }
  }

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
