const clamp = n => Math.min(1, Math.max(0, n));
const smooth = n => { const t = clamp(n); return t * t * (3 - 2 * t); };
const mix = (a, b, t) => a + (b - a) * t;

// A pure timeline: reversing native scrolling reverses the same scene.
export function appStoryPose(position, count = 3, narrow = false) {
  const bounded = Math.max(0, Math.min(count - .00001, position));
  const chapter = Math.floor(bounded);
  const phase = bounded - chapter;
  const enter = smooth((phase - .11) / .27);
  const exit = smooth((phase - .61) / .26);
  const zoom = enter * (1 - exit);
  const shift = narrow ? 15 : 46;
  const direction = chapter % 2 ? -1 : 1;
  const nextDirection = chapter === count - 1 ? direction : -direction;
  // Keep the chassis moving through the cut instead of teleporting on screen swap.
  const travel = mix(direction, nextDirection, smooth((phase - .84) / .16));
  const drift = Math.sin(phase * Math.PI * 2);
  const tilt = mix(-19 * direction, 19 * direction, smooth(phase));
  return {
    chapter,
    zoom,
    x: narrow ? drift * 2 : travel * (17 - 6 * zoom),
    y: (narrow ? -17 : 0) + drift * shift / 2 - zoom * (narrow ? 0 : 12),
    rotateY: tilt * (narrow ? .45 : 1) * (1 - zoom),
    rotateZ: (narrow ? -2 : -4) * travel * (1 - zoom),
  };
}

function init() {
  const story = document.querySelector('[data-app-story]');
  const phone = story?.querySelector('[data-app-phone]');
  const stage = story?.querySelector('.app-device-stage');
  if (!story || !phone || !stage || !window.matchMedia || !CSS.supports('position', 'sticky')) return;
  const isPortal = story.hasAttribute('data-portal-story');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const narrow = matchMedia('(max-width: 760px)');
  const steps = [...story.querySelectorAll('[data-app-step]')];
  const screens = [...stage.querySelectorAll('[data-app-screen]')];
  const backdrops = [...stage.querySelectorAll('[data-app-backdrop]')];
  const hero = document.querySelector('.app-hero');
  const heroDevice = hero?.querySelector('.app-hero-device');
  let frame = 0, active = -1;

  function paint() {
    frame = 0;
    if (reduce.matches || !steps.length) return;
    const box = story.getBoundingClientRect();
    const probe = innerHeight * (narrow.matches ? .42 : .48);
    if (heroDevice && hero?.getBoundingClientRect().bottom > 0) {
      const p = clamp(-hero.getBoundingClientRect().top / Math.max(1, hero.offsetHeight));
      heroDevice.style.setProperty('--app-hero-y', p * 34 + 'px');
      heroDevice.style.setProperty('--app-hero-ry', mix(-16, 5, p) + 'deg');
    }
    if (box.bottom < 0 || box.top > innerHeight) return;
    const idx = Math.max(0, steps.findLastIndex(step => step.getBoundingClientRect().top <= probe));
    const rect = steps[idx].getBoundingClientRect();
    const pose = appStoryPose(idx + clamp((probe - rect.top) / Math.max(1, rect.height)) * .99999, steps.length, narrow.matches);
    if (pose.chapter !== active) {
      active = pose.chapter;
      screens.forEach((el, i) => el.toggleAttribute('data-visible', i === active));
      backdrops.forEach((el, i) => el.toggleAttribute('data-visible', i === active));
    }
    // The same frame expands until the screen fills the stage vertically, then retracts.
    const maxScale = isPortal
      ? Math.max(1, Math.min((stage.clientHeight * .86) / Math.max(1, phone.offsetHeight), (stage.clientWidth * (narrow.matches ? 1.02 : .70)) / Math.max(1, phone.offsetWidth)))
      : Math.max(1, (stage.clientHeight + 20) / Math.max(1, phone.offsetHeight));
    phone.style.setProperty('--app-scale', mix(1, maxScale, pose.zoom));
    phone.style.setProperty('--app-x', (isPortal && !narrow.matches ? pose.x * .87 : pose.x) + 'vw');
    phone.style.setProperty('--app-y', pose.y + 'px');
    phone.style.setProperty('--app-ry', pose.rotateY + 'deg');
    phone.style.setProperty('--app-rz', pose.rotateZ + 'deg');
    stage.style.setProperty('--app-backdrop', mix(.33, .75, pose.zoom));
  }
  const queue = () => { if (!frame) frame = requestAnimationFrame(paint); };
  function sync() {
    if (reduce.matches) {
      delete story.dataset.motion;
      heroDevice?.style.removeProperty('--app-hero-y');
      heroDevice?.style.removeProperty('--app-hero-ry');
    } else {
      story.dataset.motion = 'on';
      queue();
    }
  }
  reduce.addEventListener?.('change', sync);
  narrow.addEventListener?.('change', queue);
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue, { passive: true });
  sync();
}
if (typeof document !== 'undefined') init();
