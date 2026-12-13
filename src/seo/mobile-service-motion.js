const clamp = n => Math.min(1, Math.max(0, n));
const smooth = n => { const t = clamp(n); return t * t * (3 - 2 * t); };
const mix = (a, b, t) => a + (b - a) * t;

// The hero unfolds once. On a phone, pass the same three steps through the centre in order.
export function previewPose(progress, narrow) {
  const p = clamp(progress);
  const tilt = 1 - smooth(p / .48);
  const open = smooth((p - .28) / .67);
  const current = smooth((p - .12) / .3) + smooth((p - .56) / .3);
  return {
    rotateY: tilt * (narrow ? -10 : -23),
    rotateZ: tilt * (narrow ? -3 : -7),
    scale: narrow ? 1 : mix(1.34, 1, open),
    spread: mix(23, 109, open),
    fan: 8 * (1 - open),
    panels: narrow ? [0, 1, 2].map(index => {
      const offset = index - current;
      const distance = Math.abs(offset);
      return {
        slide: offset * 41,
        lift: distance * 3,
        depth: -distance * 90,
        lean: offset * 5,
        scale: 1 - distance * .12,
        visibility: 1 - smooth(distance / 1.65),
      };
    }) : [],
  };
}

function paintPreview(preview, panels, narrow, heroTop) {
  const rect = preview.getBoundingClientRect();
  if (rect.bottom < 0 || rect.top > innerHeight) return;
  const progress = narrow
    ? (.83 * innerHeight - rect.top - rect.height / 2) / (.55 * innerHeight)
    : -heroTop / Math.max(1, (rect.top - heroTop) * .85);
  const pose = previewPose(progress, narrow);
  preview.style.setProperty('--deck-y', pose.rotateY + 'deg');
  preview.style.setProperty('--deck-z', pose.rotateZ + 'deg');
  preview.style.setProperty('--deck-scale', pose.scale);
  preview.style.setProperty('--spread', pose.spread + '%');
  preview.style.setProperty('--fan', pose.fan + 'deg');
  pose.panels.forEach((step, index) => {
    const { style } = panels[index];
    style.setProperty('--slide', step.slide + '%');
    style.setProperty('--lift', step.lift + '%');
    style.setProperty('--depth', step.depth + 'px');
    style.setProperty('--lean', step.lean + 'deg');
    style.setProperty('--panel-scale', step.scale);
    style.setProperty('--visibility', step.visibility);
  });
}

// Measure the grid and its static cells, never the transformed links. By the time the
// cards reach the reading area they have settled into their normal document positions.
export function projectPose(progress, index, narrow) {
  const flat = smooth(progress / .45);
  const unfold = smooth((progress - .21) / .79);
  const side = narrow ? index : index - 1;
  const behind = Math.abs(side);
  return {
    collapse: (narrow ? .92 : .78) * (1 - unfold),
    tilt: (narrow ? -8 : -19) * (1 - flat),
    rotation: (narrow ? 3 : 6) * side * (1 - unfold) - 3 * (1 - flat),
    scale: 1 - (.04 + .055 * behind) * (1 - unfold),
  };
}

function paintProjects(deck, cells, narrow) {
  const { top, bottom } = deck.getBoundingClientRect();
  if (top > innerHeight || bottom < 0) return;
  const progress = (.95 - top / innerHeight) / (narrow ? .38 : .56);
  const centre = narrow ? cells[0] : cells[1];
  const offsets = cells.map(cell => narrow
    ? centre.offsetTop - cell.offsetTop
    : centre.offsetLeft - cell.offsetLeft);
  cells.forEach((cell, index) => {
    const pose = projectPose(progress, index, narrow);
    const shift = offsets[index] * pose.collapse;
    if (narrow) {
      const reveal = smooth((.98 - (top - offsets[index]) / innerHeight) / .38);
      cell.style.setProperty('--art-scale', mix(1.14, 1, reveal));
    }
    cell.style.setProperty('--case-x', (narrow ? 0 : shift) + 'px');
    cell.style.setProperty('--case-y', (narrow ? shift : 0) + 'px');
    cell.style.setProperty('--case-tilt', pose.tilt + 'deg');
    cell.style.setProperty('--case-turn', pose.rotation + 'deg');
    cell.style.setProperty('--case-scale', pose.scale);
  });
}

function init() {
  const hero = document.querySelector('.app-hero');
  const preview = hero?.querySelector('.app-preview');
  const panels = preview?.querySelectorAll('[data-preview-step]');
  const deck = document.querySelector('[data-project-deck]');
  if (!window.matchMedia || (!preview && !deck)) return;
  const cells = deck ? [...deck.children] : [];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const narrow = matchMedia('(max-width: 760px)');
  let frame = 0;

  function paint() {
    frame = 0;
    if (reduce.matches) return;
    if (panels?.length === 3) paintPreview(preview, panels, narrow.matches, hero.getBoundingClientRect().top);
    if (cells.length === 3) paintProjects(deck, cells, narrow.matches);
  }
  const queue = () => { if (!frame && !reduce.matches) frame = requestAnimationFrame(paint); };
  function sync() {
    if (reduce.matches) {
      cells.forEach(cell => cell.removeAttribute('style'));
      if (preview) {
        delete preview.dataset.motion;
        preview.removeAttribute('style');
        panels.forEach(panel => panel.removeAttribute('style'));
      }
    } else {
      if (panels?.length === 3) preview.dataset.motion = 'on';
      queue();
    }
  }
  reduce.addEventListener?.('change', sync);
  narrow.addEventListener?.('change', () => {
    panels?.forEach(panel => panel.removeAttribute('style'));
    cells.forEach(cell => cell.removeAttribute('style'));
    queue();
  });
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue, { passive: true });
  sync();
}
if (typeof document !== 'undefined') init();
