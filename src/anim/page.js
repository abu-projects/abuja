// Load the optional motion bundle only on pages with a scene.
if (document.querySelector('.service-enquiry, .mobile-service, .work-intro, .people, .seo-cards, [data-motion]')) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let dispose;
  let revision = 0;
  async function sync() {
    const current = ++revision;
    dispose?.();
    dispose = undefined;
    if (reduce.matches) return;
    try {
      const { mountScenes } = await import('./scenes.js');
      if (current === revision) dispose = mountScenes();
    } catch (error) {
      console.warn('Optional scroll effects unavailable', error);
    }
  }
  reduce.addEventListener('change', sync);
  sync();
  if (import.meta.hot) import.meta.hot.dispose(() => {
    revision++;
    reduce.removeEventListener('change', sync);
    dispose?.();
  });
}
