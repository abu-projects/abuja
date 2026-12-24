import { solarIcon } from './solar-icons.mjs';

const images = {
  rail: { name: 'RAIL Cycles', desktop: new URL('../../assets/imgs/work/rail-screen.webp', import.meta.url).href },
  physio: { name: 'Physio, Beckenboden & Yoga', desktop: new URL('../../assets/imgs/work/physio-screen.webp', import.meta.url).href, mobile: new URL('../../assets/imgs/work/physio-mobile.webp', import.meta.url).href },
  shuttle: { name: 'TransPARA', desktop: new URL('../../assets/imgs/work/transpara-desktop.webp', import.meta.url).href, mobile: new URL('../../assets/imgs/work/transpara-booking.webp', import.meta.url).href },
};

/** The same hardware layers and carousel behaviour serve both languages and sections. */
export function mountShowcases() {
  const de = document.documentElement.lang.startsWith('de');
  const copy = (german, english) => de ? german : english;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const controller = new AbortController();
  const signal = controller.signal;
  const cleanups = [];
  const hero = document.querySelector('[data-device-carousel]');
  const viewport = hero.querySelector('.device-slides');
  const template = viewport.firstElementChild;
  for (const key of ['physio', 'rail']) {
    const slide = template.cloneNode(true);
    slide.dataset.project = key;
    slide.classList.remove('is-current');
    slide.hidden = true;
    const data = images[key];
    const screen = slide.querySelector('.macbook .hardware-screen img');
    screen.removeAttribute('srcset');
    screen.removeAttribute('sizes');
    screen.src = data.desktop;
    if (data.mobile) slide.querySelector('.iphone .hardware-screen img').src = data.mobile;
    else { slide.querySelector('.iphone').remove(); slide.querySelector('.device-pair').classList.add('laptop-only'); }
    slide.querySelectorAll('img').forEach((image) => { image.removeAttribute('fetchpriority'); image.loading = 'lazy'; });
    viewport.append(slide);
  }

  function carousel(root, slides, footer, { autoplay = false, onChange } = {}) {
    let index = 0;
    let timer;
    let visible = false;
    let userPaused = false;
    let pointerOver = false;
    let touchStart;
    const controls = document.createElement('div');
    controls.className = 'carousel-controls';
    const makeButton = (text, label, handler, className = '', iconName) => {
      const button = document.createElement('button');
      button.type = 'button';
      if (iconName) button.innerHTML = solarIcon(iconName);
      else button.textContent = text;
      button.setAttribute('aria-label', label);
      if (className) button.className = className;
      button.addEventListener('click', handler, { signal });
      controls.append(button);
      return button;
    };
    const status = document.createElement('span');
    status.className = 'sr-only';
    status.setAttribute('role', 'status');
    footer.append(status);
    function select(next, manual = true) {
      index = (next + slides.length) % slides.length;
      slides.forEach((slide, i) => {
        slide.hidden = i !== index;
        slide.classList.toggle('is-current', i === index);
        slide.classList.toggle('is-entering', i === index && !reduced.matches);
        slide.setAttribute('role', 'group');
        slide.setAttribute('aria-roledescription', 'slide');
        slide.setAttribute('aria-label', `${i + 1} / ${slides.length}`);
      });
      pages.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
      onChange?.(slides[index], index);
      if (manual) status.textContent = copy('Projekt ', 'Project ') + `${index + 1} / ${slides.length}`;
      schedule();
    }
    makeButton('', copy('Vorheriges Projekt', 'Previous project'), () => select(index - 1), 'carousel-arrow', 'alt-arrow-left');
    const pages = slides.map((slide, i) => makeButton(String(i + 1).padStart(2, '0'), String(i + 1).padStart(2, '0') + copy(' · Projekt ', ' · Project ') + (images[slide.dataset.project || slide.id]?.name || `${i + 1}`), () => select(i), 'carousel-page'));
    makeButton('', copy('Nächstes Projekt', 'Next project'), () => select(index + 1), 'carousel-arrow', 'alt-arrow-right');
    const pause = autoplay ? makeButton(copy('Pause', 'Pause'), copy('Pause · Automatischen Wechsel pausieren', 'Pause automatic slides'), () => {
      userPaused = !userPaused;
      pause.textContent = userPaused ? copy('Weiter', 'Play') : 'Pause';
      pause.setAttribute('aria-label', userPaused ? copy('Weiter · Automatischen Wechsel starten', 'Play automatic slides') : copy('Pause · Automatischen Wechsel pausieren', 'Pause automatic slides'));
      pause.setAttribute('aria-pressed', String(userPaused));
      schedule();
    }, 'carousel-pause') : null;
    footer.append(controls);
    function schedule() {
      clearTimeout(timer);
      if (pause) pause.hidden = reduced.matches || navigator.connection?.saveData === true;
      if (autoplay && !root.hasAttribute('data-spread') && visible && !userPaused && !pointerOver && !root.contains(document.activeElement) && !document.hidden && !reduced.matches && !navigator.connection?.saveData) {
        timer = setTimeout(() => select(index + 1, false), 6500);
      }
    }
    root.tabIndex = 0;
    root.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault(); select(index + (event.key === 'ArrowRight' ? 1 : -1));
      }
    }, { signal });
    root.addEventListener('pointerenter', (event) => { if (event.pointerType === 'mouse') { pointerOver = true; schedule(); } }, { signal });
    root.addEventListener('pointerleave', () => { pointerOver = false; schedule(); }, { signal });
    root.addEventListener('focusin', schedule, { signal });
    root.addEventListener('focusout', () => queueMicrotask(schedule), { signal });
    root.addEventListener('pointerdown', (event) => { if (event.pointerType === 'touch') touchStart = [event.clientX, event.clientY]; }, { signal, passive: true });
    root.addEventListener('pointerup', (event) => {
      if (!touchStart) return;
      const dx = event.clientX - touchStart[0];
      const dy = event.clientY - touchStart[1];
      touchStart = undefined;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) select(index + (dx < 0 ? 1 : -1));
    }, { signal, passive: true });
    root.addEventListener('pointercancel', () => { touchStart = undefined; }, { signal });
    root.addEventListener('spreadchange', schedule, { signal });
    document.addEventListener('visibilitychange', schedule, { signal });
    reduced.addEventListener('change', schedule, { signal });
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; schedule(); }, { threshold: .15 });
    observer.observe(root);
    select(0, false);
    cleanups.push(() => {
      clearTimeout(timer); observer.disconnect();
      slides.forEach((slide) => { slide.hidden = false; slide.classList.remove('is-entering', 'is-current'); });
      controls.remove(); status.remove(); root.removeAttribute('tabindex');
    });
    return { select };
  }

  for (const slide of viewport.children) slide.dataset.title = images[slide.dataset.project].name;
  carousel(hero, [...viewport.children], hero.querySelector('.device-carousel-footer'), {
    autoplay: true,
    onChange(slide) { hero.querySelector('.showcase-project').textContent = images[slide.dataset.project].name; },
  });
  const projects = document.querySelector('.projects');
  const projectFooter = document.createElement('div');
  projectFooter.className = 'project-carousel-controls';
  const hint = document.createElement('span');
  hint.textContent = copy('Entdecke unsere Projekte.', 'Explore our projects.');
  projectFooter.append(hint);
  projects.append(projectFooter);
  projects.classList.add('carousel-ready');
  projects.setAttribute('role', 'region');
  projects.setAttribute('aria-roledescription', 'carousel');
  projects.setAttribute('aria-label', copy('Referenzen', 'Selected work'));
  const projectSlides = [...projects.querySelectorAll('.project')];
  const projectCarousel = carousel(projects, projectSlides, projectFooter);
  function selectLinkedProject(hash) {
    const index = projectSlides.findIndex((slide) => `#${slide.id}` === hash);
    if (index >= 0) projectCarousel.select(index);
  }
  selectLinkedProject(location.hash);
  window.addEventListener('hashchange', () => selectLinkedProject(location.hash), { signal });
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (link) selectLinkedProject(link.hash);
  }, { signal });

  const servicePreview = document.querySelector('.service-device-preview');
  const serviceShots = {
    web: images.rail,
    shop: { desktop: new URL('../../assets/imgs/work/r-martin.webp', import.meta.url).href },
    app: { desktop: new URL('../../assets/imgs/work/styleiq.webp', import.meta.url).href },
    portal: images.shuttle,
    design: { desktop: new URL('../../assets/imgs/work/recz.webp', import.meta.url).href },
    automation: { desktop: new URL('../../assets/imgs/work/rail-workshop.webp', import.meta.url).href },
    brand: { desktop: new URL('../../assets/imgs/work/branding-concept.webp', import.meta.url).href },
  };
  const pair = servicePreview.querySelector('.device-pair');
  const mobile = pair.querySelector('.iphone');
  document.addEventListener('marknate:service', (event) => {
    const project = serviceShots[event.detail.card];
    if (!project) return;
    pair.classList.toggle('laptop-only', !project.mobile);
    mobile.hidden = !project.mobile;
    pair.querySelector('.macbook .hardware-screen img').src = project.desktop;
    if (project.mobile) mobile.querySelector('.hardware-screen img').src = project.mobile;
  }, { signal });

  return { destroy() {
    controller.abort(); cleanups.forEach((cleanup) => cleanup());
    [...viewport.children].slice(1).forEach((slide) => slide.remove());
    projectFooter.remove(); projects.classList.remove('carousel-ready');
  } };
}
