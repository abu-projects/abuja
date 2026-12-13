import { escape, getPage, href } from './site.mjs';

// Each link is the actual card. Its list item keeps a stable position for scrolling and deep links.
export function projectCards(projects, locale, base) {
  return `<ol class="app-projects" role="list" data-project-deck>${projects.map(({ id, anchor, name, category, description, label, visual }) => {
    const url = href(getPage(id)[locale].path, base);
    return `<li id="${escape(anchor)}">
      <a class="app-project" href="${escape(url)}" data-portfolio-click="${escape(id)}" aria-labelledby="${escape(anchor)}-name ${escape(anchor)}-link">
        <div class="app-project-visual" aria-hidden="true">${visual}</div>
        <div class="app-project-body">
          <span class="app-project-category">${escape(category)}</span>
          <h3 id="${escape(anchor)}-name">${escape(name)}</h3>
          <p>${escape(description)}</p>
          <span class="app-project-link" id="${escape(anchor)}-link">${escape(label)} <span aria-hidden="true">↗</span></span>
        </div>
      </a>
    </li>`;
  }).join('')}</ol>`;
}
