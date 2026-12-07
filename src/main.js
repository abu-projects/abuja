import './agents/webmcp.js';
import './analytics/entry.js';
import '../assets/js/studio.js';
import '../assets/js/contact-form.js';
import { mountShowcases } from './ui/showcase.js';

const showcases = mountShowcases();

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let destroyExperience;
let generation = 0;

async function startExperience() {
  const current = ++generation;
  destroyExperience?.();
  destroyExperience = undefined;
  if (reducedMotion.matches) return;
  try {
    const { mountMotion } = await import('./anim/scroll.js');
    if (current !== generation) return;
    const motion = mountMotion();
    destroyExperience = () => motion.destroy();
  } catch (error) {
    console.warn('The optional visual experience is unavailable.', error);
  }
}

const schedule = () => {
  if ('requestIdleCallback' in window) requestIdleCallback(startExperience, { timeout: 1500 });
  else setTimeout(startExperience, 150);
};
if (document.readyState === 'complete') schedule();
else window.addEventListener('load', schedule, { once: true });
reducedMotion.addEventListener('change', startExperience);
window.addEventListener('pagehide', () => { generation++; destroyExperience?.(); });
window.addEventListener('pageshow', (event) => { if (event.persisted) startExperience(); });
if (import.meta.hot) import.meta.hot.dispose(() => { generation++; destroyExperience?.(); showcases.destroy(); });
