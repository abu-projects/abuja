// Rendered by Vite before asset processing: shared markup, no client-side hydration.
export const technologies = {
  figma: { name: 'Figma', logos: ['figma'] },
  react: { name: 'React', logos: ['react'] },
  nextjs: { name: 'Next.js', logos: ['nextjs'] },
  wordpress: { name: 'WordPress', logos: ['wordpress'] },
  tailwind: { name: 'Tailwind CSS', logos: ['tailwind'] },
  htmlcss: { name: 'HTML & CSS', logos: ['html', 'css'] },
  flutter: { name: 'Flutter', logos: ['flutter'] },
  swift: { name: 'Swift', logos: ['swift'] },
  kotlin: { name: 'Kotlin', logos: ['kotlin'] },
  postgresql: { name: 'PostgreSQL', logos: ['postgresql'] },
  mysql: { name: 'MySQL', logos: ['mysql'] },
  redis: { name: 'Redis', logos: ['redis'] },
  chatgpt: { name: 'ChatGPT', logos: ['chatgpt'] },
  claude: { name: 'Claude', logos: ['claude'] },
};

export const toolkitGroups = [
  { id: 'design', labels: { de: 'Design', en: 'Design' }, tools: ['figma'] },
  { id: 'web', labels: { de: 'Webentwicklung', en: 'Web development' }, tools: ['react', 'nextjs', 'wordpress', 'tailwind', 'htmlcss'] },
  { id: 'mobile', labels: { de: 'Mobile-Entwicklung', en: 'Mobile development' }, tools: ['flutter', 'swift', 'kotlin'] },
  { id: 'backend', labels: { de: 'Backend & Datenbank', en: 'Backend & database' }, tools: ['postgresql', 'mysql', 'redis'] },
];

const ai = {
  tools: ['chatgpt', 'claude'],
  de: { heading: 'KI mit Mehrwert.', description: 'Intelligente Lösungen, die Prozesse vereinfachen und digitale Erlebnisse verbessern.' },
  en: { heading: 'AI that adds value.', description: 'Intelligent solutions that simplify processes and improve digital experiences.' },
};

const escape = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');

export function TechnologyCard(id) {
  const technology = technologies[id];
  return `<li class="technology-card"><span class="technology-logo${technology.logos.length > 1 ? ' technology-logo--pair' : ''}" aria-hidden="true">${technology.logos.map((logo) => `<img src="/assets/imgs/technologies/${logo}.svg?no-inline" width="40" height="40" alt="" decoding="async" />`).join('')}</span><span>${escape(technology.name)}</span></li>`;
}

export function renderToolkit(locale = 'de') {
  const language = locale === 'en' ? 'en' : 'de';
  return `<div class="toolkit-grid">${toolkitGroups.map((group) => `<section class="toolkit-group toolkit-group--${group.id}" aria-labelledby="toolkit-${group.id}"><h3 id="toolkit-${group.id}">${escape(group.labels[language])}</h3><ul class="technology-list">${group.tools.map(TechnologyCard).join('')}</ul></section>`).join('')}
    <section class="toolkit-ai" aria-labelledby="toolkit-ai"><div class="toolkit-ai-copy"><h3 id="toolkit-ai">${ai[language].heading}</h3><p>${ai[language].description}</p></div><ul class="technology-list">${ai.tools.map(TechnologyCard).join('')}</ul></section>
  </div>`;
}
