import { projectLinks } from './project-links.mjs';
import { escape, getPage, href } from './site.mjs';

// Keep both destinations inside the moving card without nesting anchors.
export function projectCards(projects, locale, base) {
  return `<ol class="app-projects" role="list" data-project-deck>${projects.map(({ id, anchor, name, category, description, label, visual, showDemo }) => {
    const url = href(getPage(id)[locale].path, base);
    const demo = showDemo && projectLinks(id, locale)[0];
    return `<li id="${escape(anchor)}">
      <article class="app-project">
        <div class="app-project-visual" aria-hidden="true">${visual}</div>
        <div class="app-project-body">
          <span class="app-project-category">${escape(category)}</span>
          <h3 id="${escape(anchor)}-name">${escape(name)}</h3>
          <p>${escape(description)}</p>
          <div class="app-project-actions">
            ${demo || ''}
            <a class="app-project-link" href="${escape(url)}" data-portfolio-click="${escape(id)}" aria-labelledby="${escape(anchor)}-name ${escape(anchor)}-link">
              <span id="${escape(anchor)}-link">${escape(label)}</span> <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </article>
    </li>`;
  }).join('')}</ol>`;
}
