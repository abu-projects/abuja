const clamp = n => Math.min(1, Math.max(0, n));
const smooth = n => { const t = clamp(n); return t * t * (3 - 2 * t); };
const mix = (a, b, t) => a + (b - a) * t;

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
  const deck = document.querySelector('[data-project-deck]');
  if (!window.matchMedia || !deck) return;
  const cells = [...deck.children];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const narrow = matchMedia('(max-width: 760px)');
  let frame = 0;

  function paint() {
    frame = 0;
    if (reduce.matches) return;
    if (cells.length === 3) paintProjects(deck, cells, narrow.matches);
  }
  const queue = () => { if (!frame && !reduce.matches) frame = requestAnimationFrame(paint); };
  function sync() {
    if (reduce.matches) {
      cells.forEach(cell => cell.removeAttribute('style'));
    } else {
      queue();
    }
  }
  reduce.addEventListener?.('change', sync);
  narrow.addEventListener?.('change', () => {
    cells.forEach(cell => cell.removeAttribute('style'));
    queue();
  });
  if ('ResizeObserver' in window) {
    const resize = new ResizeObserver(queue);
    if (deck) resize.observe(deck);
  }
  window.addEventListener('pageshow', queue);
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue, { passive: true });
  sync();
}
if (typeof document !== 'undefined') init();
