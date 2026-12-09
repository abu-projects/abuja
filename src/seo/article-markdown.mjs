import { escape, href } from './site.mjs';

// The editorial sources use headings, paragraphs, lists, strong text and links.
// Escape everything else so source HTML never becomes executable markup.
const inline = (text, base) => {
  const tokens = /\*\*([^*\n]+)\*\*|\[([^\]\n]+)\]\((?:<([^<>\s]+)>|([^\s)]+))\)/g;
  let offset = 0;
  let html = '';
  for (const match of text.matchAll(tokens)) {
    const [raw, strong, label, wrapped, plain] = match;
    html += escape(text.slice(offset, match.index));
    if (strong) {
      html += `<strong>${escape(strong)}</strong>`;
    } else {
      const target = wrapped ?? plain;
      const allowed = /^(?:https:\/\/|\/(?!\/))/.test(target) && !target.includes('\\');
      html += allowed ? `<a href="${escape(href(target, base))}">${escape(label)}</a>` : escape(label);
    }
    offset = match.index + raw.length;
  }
  return html + escape(text.slice(offset));
};

export function renderArticleMarkdown(source, base) {
  return source.trim().split(/\n\s*\n/).map((block) => {
    const heading = /^(#{2,3}) (.+)$/.exec(block);
    if (heading) {
      const level = heading[1].length;
      return `<h${level}>${inline(heading[2], base)}</h${level}>`;
    }
    const lines = block.split('\n');
    const marker = /^(?:- |\d+\. )/;
    if (lines.every((line) => marker.test(line))) {
      const tag = lines[0].startsWith('- ') ? 'ul' : 'ol';
      return `<${tag}>${lines.map((line) => `<li>${inline(line.replace(marker, ''), base)}</li>`).join('')}</${tag}>`;
    }
    return `<p>${inline(lines.join(' '), base)}</p>`;
  }).join('\n');
}
