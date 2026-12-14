import { mountScenes } from './scenes.js';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function mountMotion() {
  const state = { assembly: 0, service: 0, serviceProgress: 0, dirty: true };
  const root = document.documentElement;
  const audience = document.querySelector('.audience h2');
  const originalAudience = audience.innerHTML;
  audience.replaceChildren(...audience.textContent.trim().split(/\s+/).flatMap((word, i) => {
    const span = document.createElement('span');
    span.className = 'audience-word';
    span.textContent = word;
    return i ? [document.createTextNode(' '), span] : [span];
  }));
  root.classList.add('motion-enabled');
  const mm = gsap.matchMedia();
  const cards = [...document.querySelectorAll('[data-service]')];
  const buttons = [...document.querySelectorAll('[data-service-index]')];
  const count = document.querySelector('.service-count');
  let serviceTrigger;
  let arrival;
  const preview = document.querySelector('.service-device-preview');
  function activate(index) {
    if (state.service !== index && preview && innerWidth > 900) {
      arrival?.cancel();
      arrival = preview.animate([
        { opacity:.45, transform:'translateY(24px) scale(.95)' },
        { opacity:1, transform:'none' },
      ],{duration:420,easing:'cubic-bezier(.2,.7,.2,1)'});
    }
    state.service = index;
    cards.forEach((card, i) => {
      card.classList.toggle('is-active', i === index);
      // Visibility is only changed on desktop; mobile retains every service.
    });
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    count.textContent = `${String(index + 1).padStart(2, '0')} / ${String(cards.length).padStart(2, '0')}`;
    state.dirty = true;
    document.dispatchEvent(new CustomEvent('marknate:service', { detail: { index, card: cards[index].dataset.service } }));
  }
  const stopScenes = mountScenes();
  const ctx = gsap.context(() => {
    gsap.to(state, {
      assembly: 1, ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom 20%', scrub: .7 },
      onUpdate: () => { state.dirty = true; },
    });
    const reading = gsap.timeline({
      scrollTrigger: { trigger: '.reading-travel', start: 'top 20%', end: 'bottom 105%', scrub: true },
    });
    reading.from('.audience-word', { opacity: .55, stagger: .15, ease: 'none' });
    gsap.to('.steps', {
      '--step-progress': 1, ease: 'none',
      scrollTrigger: { trigger: '.steps', start: 'top 75%', end: 'bottom 65%', scrub: true },
    });
    mm.add('(min-width: 901px)', () => {
      activate(0);
      serviceTrigger = ScrollTrigger.create({
        trigger: '.service-section', start: 'top 84px',
        end: () => `+=${innerHeight * 3.2}`, pin: true, scrub: true,
        invalidateOnRefresh: true, anticipatePin: 1, refreshPriority: 1,
        onUpdate: (self) => {
          state.serviceProgress = self.progress;
          const index = Math.min(cards.length - 1, Math.floor(self.progress * cards.length));
          if (index !== state.service) activate(index);
        },
      });
      return () => { serviceTrigger = undefined; };
    });
    mm.add('(max-width: 900px)', () => {
      cards.forEach((card, index) => {
        ScrollTrigger.create({ trigger: card, start: 'top center', onEnter: () => activate(index), onEnterBack: () => activate(index) });
      });
    });
  });
  const handlers = buttons.map((button, index) => {
    const handler = () => {
      if (serviceTrigger) {
        const y = serviceTrigger.start + (index + .45) / cards.length * (serviceTrigger.end - serviceTrigger.start);
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    };
    button.addEventListener('click', handler);
    return handler;
  });
  // Resolve anchors after the mobile menu closes and pin spacing is refreshed.
  // Native smooth anchors can stop early when a pinned section changes its position.
  function navigate(event) {
    const link = event.target.closest('a[href^="#"]');
    if (!link || link.hasAttribute('data-legal') || event.defaultPrevented || event.metaKey || event.ctrlKey) return;
    const target = document.getElementById(link.hash.slice(1));
    if (!target || target instanceof HTMLDialogElement) return;
    event.preventDefault();
    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      const header = document.querySelector('.site-head').getBoundingClientRect().height;
      const top = target.id === 'schwerpunkte' && serviceTrigger
        ? serviceTrigger.start + 1
        : target.getBoundingClientRect().top + window.scrollY - header;
      history.pushState(null, '', link.hash);
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
      const focusTarget = target.querySelector('h1,h2') || target;
      if (!focusTarget.hasAttribute('tabindex')) focusTarget.setAttribute('tabindex', '-1');
      focusTarget.focus({ preventScroll: true });
    });
  }
  document.addEventListener('click', navigate);
  document.fonts.ready.then(() => { if (root.classList.contains('motion-enabled')) ScrollTrigger.refresh(); });
  return {
    state,
    destroy() {
      arrival?.cancel();
      stopScenes();
      mm.revert();
      ctx.revert();
      buttons.forEach((button, i) => button.removeEventListener('click', handlers[i]));
      document.removeEventListener('click', navigate);
      cards.forEach((card) => card.classList.remove('is-active'));
      audience.innerHTML = originalAudience;
      root.classList.remove('motion-enabled');
    },
  };
}
