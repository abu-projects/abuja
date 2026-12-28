import { projectTracking } from './project-links.mjs';
import { escape, href } from './site.mjs';

// Escape source text and render only supported Markdown elements.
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
      html += allowed ? `<a href="${escape(href(target, base))}"${projectTracking(target)}>${escape(label)}</a>` : escape(label);
    }
    offset = match.index + raw.length;
  }
  return html + escape(text.slice(offset));
};

function renderTable(lines, base) {
  if (lines.length < 3 || !lines.every((line) => /^\|.*\|$/.test(line))) return null;
  const [headers, separator, ...rows] = lines.map((line) => line.slice(1, -1).split('|').map((cell) => cell.trim()));
  if (!separator.every((cell) => /^-{3,}$/.test(cell))) return null;
  if (![separator, ...rows].every((row) => row.length === headers.length)) return null;

  const header = headers.map((cell) => `<th scope="col">${inline(cell, base)}</th>`).join('');
  const body = rows.map(([label, ...cells]) => `<tr><th scope="row">${inline(label, base)}</th>${
    cells.map((cell) => `<td>${inline(cell, base)}</td>`).join('')
  }</tr>`).join('');
  return `<table class="seo-comparison"><thead><tr>${header}</tr></thead><tbody>${body}</tbody></table>`;
}

export function renderArticleMarkdown(source, base) {
  return source.trim().split(/\n\s*\n/).map((block) => {
    const heading = /^(#{2,3}) (.+)$/.exec(block);
    if (heading) {
      const level = heading[1].length;
      return `<h${level}>${inline(heading[2], base)}</h${level}>`;
    }
    const lines = block.split('\n');
    const table = renderTable(lines, base);
    if (table) return table;
    if (lines.every((line) => line.startsWith('> '))) {
      return `<blockquote><p>${inline(lines.map((line) => line.slice(2)).join(' '), base)}</p></blockquote>`;
    }
    if (lines.every((line) => line.startsWith('- [ ] '))) {
      const tasks = lines.map((line) =>
        `<li><label><input type="checkbox"><span>${inline(line.slice(6), base)}</span></label></li>`
      );
      return `<ul class="seo-checklist">${tasks.join('')}</ul>`;
    }
    const marker = /^(?:- |\d+\. )/;
    if (lines.every((line) => marker.test(line))) {
      const tag = lines[0].startsWith('- ') ? 'ul' : 'ol';
      return `<${tag}>${lines.map((line) => `<li>${inline(line.replace(marker, ''), base)}</li>`).join('')}</${tag}>`;
    }
    return `<p>${inline(lines.join(' '), base)}</p>`;
  }).join('\n');
}
