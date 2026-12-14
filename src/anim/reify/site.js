import { scenes, measure, interval, clamp, pose } from './catalog.js';
import { createScene, advance } from './player.js';


const byKey = key => scenes.find(scene => scene.key === key);
const tracks = scenes.flatMap(scene => scene.tracks);
const tag = (name, cls, track) => {
  const el = document.createElement(name);
  el.className = cls;
  if (track != null) el.dataset.track = track;
  return el;
};
function wrap(el, cls) {
  const wrapper = tag('div', cls);
  el.before(wrapper);
  wrapper.append(el);
  return wrapper;
}

// Native sticky positioning owns the pin. Run springs only near the viewport.
function watch(host, resize, draw, loop = false) {
  let frame, last, active = false, time = 0;
  function tick(now) {
    frame = 0;
    const dt = last == null ? null : Math.min(.1, (now-last)/1000);
    last = now;
    time += dt || 0;
    const moving = draw(host.getBoundingClientRect(), time, dt);
    if (loop || moving) queue();
  }
  function queue() {
    if (active && !frame && !document.hidden) frame = requestAnimationFrame(tick);
  }
  function refresh() {
    last = null;
    resize(innerWidth, innerHeight);
    queue();
  }
  const observer = new IntersectionObserver(([entry]) => {
    active = entry.isIntersecting;
    last = null;
    queue();
  }, {rootMargin:'20% 0px'});
  refresh();
  observer.observe(host);
  const carousel = host.querySelector('[data-device-carousel]');
  const slideChange = new MutationObserver(queue);
  if(carousel) slideChange.observe(carousel,{attributes:true,subtree:true,attributeFilter:['hidden']});
  const size = new ResizeObserver(refresh);
  if(host.firstElementChild) size.observe(host.querySelector('.motion-device') || host.firstElementChild);
  window.addEventListener('resize', refresh);
  window.addEventListener('scroll', queue, {passive:true});
  document.addEventListener('visibilitychange', queue);
  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    size.disconnect();
    slideChange.disconnect();
    window.removeEventListener('resize', refresh);
    window.removeEventListener('scroll', queue);
    document.removeEventListener('visibilitychange', queue);
  };
}

// If a service hero exceeds the visible area, let its title scroll out
// before holding the lower part with the enquiry buttons and artwork.
export function serviceTiming(height, header, held, small) {
  return {
    inset: Math.min(header + 16, height - held - 16),
    travel: Math.round(height * (small ? .58 : .72)),
  };
}

// A real phone is taller than a payment card. Preserve the reference intervals
// while reserving enough lead-in for the title to clear and app data to land.
export function deckTiming(width, height, approach, app) {
  const layout = measure(byKey('hero'), width, height);
  const turn = interval(tracks[3], layout)[1];
  const [start, end] = interval(tracks[4], layout);
  const [a,b] = interval(tracks[110], measure(byKey('phone'),width,height));
  const assemble = Math.max(turn, approach);
  const spread = Math.max(start, assemble + (app ? b-a : 0));
  const details = spread + end-start;
  return {turn,assemble,spread,details,end:details+interval(tracks[5],layout)[1]-end};
}

export function deckPhases(y, t) {
  return [clamp(y/t.turn),clamp((y-t.assemble)/Math.max(1,t.spread-t.assemble)),
    clamp((y-t.spread)/(t.details-t.spread)),clamp((y-t.details)/(t.end-t.details))];
}

function mountDeck(grid, app) {
  const box = grid.querySelector(app?'.app-preview':'.hero-art');
  const deck = box?.querySelector(app?'.app-deck':'.device-slides');
  if (deck?.children.length !== 3) return () => {};
  const panels = [...deck.children];
  const track = app ? box.parentElement : wrap(box,'home-travel');
  const rows = tag('div','motion-labels');
  rows.setAttribute('aria-hidden','true');
  const labels = panels.map(panel => {
    const label = tag('span','motion-label');
    label.textContent = app ? panel.querySelector('b').textContent : panel.dataset.title;
    if (!label.textContent) label.textContent = panel.dataset.project;
    rows.append(label);
    return label;
  });
  const controls = box.querySelector('.device-carousel-footer,figcaption');
  controls.before(rows);
  const centre = panels[1];
  const parts = app ? [
    ['.bike-photo,.portal-chrome',110], ['small',102], ['b',115],
    ['.bike-sizes,.slot-grid',113], ['.slot-preview > span,:scope > span',114],
  ].map(([selector,id])=>[centre.querySelector(selector),tracks[id]]).filter(([el])=>el) : [];
  const wave = tag('div','motion-wave');
  wave.setAttribute('aria-hidden','true');
  track.prepend(wave);
  grid.classList.add('motion-hero');
  box.classList.add('motion-device');
  let timing, approach, step, compact, lift, compactScale, state = [];
  const stop = watch(track, (w,h) => {
    compact = w < 810;
    const pin = Math.max(78,(h-box.offsetHeight)/2+30);
    box.style.top = pin+'px';
    approach = Math.max(0,track.getBoundingClientRect().top+scrollY-pin);
    timing = deckTiming(w,h,approach,app);
    track.style.setProperty('--run',Math.ceil(timing.end-approach+h*.25)+'px');
    step = compact ? h*.225 : deck.clientWidth*.335;
    compactScale = Math.min(1,step*.93/Math.max(1,centre.offsetHeight));
    lift = app ? Math.max(0,(deck.clientHeight-centre.offsetWidth)/2-15) : 0;
    state = [];
  }, (rect,time,dt) => {
    const y = approach + parseFloat(box.style.top) - rect.top;
    const goals = deckPhases(y,timing);
    state = goals.map((goal,i) => advance(state[i],goal,tracks[[3,110,4,5][i]].spring,state[i]?dt:null));
    const [turn,fill,spread,detail] = state.map(s=>s.p);
    const tilt = pose(tracks[3],turn);
    deck.style.transform = 'translateY('+(-lift*(1-turn))+'px) perspective(1200px) rotate('+tilt.rotate+'deg) rotateY('+tilt.rotateY+'deg)';
    wave.style.opacity = pose(tracks[2],turn).opacity;
    const active = app ? 1 : panels.findIndex(p=>p.classList.contains('is-current'));
    panels.forEach((panel,i) => {
      const side = app ? i-1 : [0,-1,1][(i-active+3)%3];
      const offset = side*step*spread;
      const scale = compact ? 1-spread*(1-compactScale) : side ? pose(tracks[4],spread).scale : 1;
      panel.style.transform = 'translate3d('+(compact?0:offset)+'px,'+(compact?offset:0)+'px,0) scale('+scale+')';
      panel.style.zIndex = side ? '1':'2';
      panel.style.opacity = side ? clamp(spread*5):1;
      labels[i].style.order = side+1;
    });
    parts.forEach(([part,track])=>{
      const {x=0,y=0,rotate=0,scale=1,opacity=1}=pose(track,fill);
      part.style.transform='translate('+x+'px,'+y+'px) rotate('+rotate+'deg) scale('+scale+')';
      part.style.opacity=opacity*clamp((turn-.65)/.35);
    });
    if(app) centre.style.setProperty('--mark',1-clamp(fill*4));
    centre.classList.toggle('assembling',app && fill<1);
    rows.style.opacity=detail;
    rows.style.transform='translateY('+(detail-1)*Math.min(200,step*.6)+'px)';
    if(app) controls.style.opacity=detail;
    else if(box.hasAttribute('data-spread') !== (spread>0)) {
      box.toggleAttribute('data-spread',spread>0);
      box.dispatchEvent(new Event('spreadchange'));
    }
    return state.some((s,i)=>s.p!==goals[i]||s.v!==0);
  });
  return () => {
    stop();
    rows.remove();
    wave.remove();
    grid.classList.remove('motion-hero');
    box.classList.remove('motion-device');
    if (box.hasAttribute('data-spread')) {
      box.removeAttribute('data-spread');
      box.dispatchEvent(new Event('spreadchange'));
    }
    centre.classList.remove('assembling');
    centre.style.removeProperty('--mark');
    for(const el of [...panels,...parts.map(([el])=>el),deck]) {
      el.style.removeProperty('transform');
      el.style.removeProperty('opacity');
      el.style.removeProperty('z-index');
    }
    controls.style.removeProperty('opacity');
    box.style.removeProperty('top');
    track.style.removeProperty('--run');
    if(!app) track.replaceWith(box);
  };
}

function mountTools(section) {
  const intro = section.querySelector('.toolkit-intro');
  const icons = [...section.querySelectorAll('.technology-logo')];
  if (!intro || icons.length < 10) return () => {};
  const host = wrap(intro,'tool-travel');
  const stage = wrap(intro,'tool-stage');
  const inside = wrap(intro,'tool-inside');
  inside.dataset.track = 57;
  const orbit = tag('div','tool-orbit',58);
  orbit.setAttribute('aria-hidden','true');
  for (const [i,index] of [0,6,1,9,3,7,icons.length-2,icons.length-1].entries()) {
    const slot = tag('div','tool-slot');
    slot.style.setProperty('--angle',(Math.floor(i/2)*45+i%2*180)+'deg');
    const icon = tag('div','tool-icon',59+i);
    icon.append(icons[index].cloneNode(true));
    slot.append(icon);
    orbit.append(slot);
  }
  inside.append(orbit);
  const left = tag('div','tool-gate left',67);
  const right = tag('div','tool-gate right',72);
  const badge = tag('div','tool-badge',69);
  const mark = tag('div','tool-mark',70);
  mark.textContent='A';
  mark.append(tag('i','tool-light',71));
  badge.append(mark);
  left.append(tag('div','tool-beam',68),badge);
  right.append(tag('div','tool-beam',73));
  for(const gate of [left,right]) gate.setAttribute('aria-hidden','true');
  stage.append(left,right);
  section.classList.add('motion-tools');
  const player = createScene(stage,'tools');
  let start;
  const stop = watch(host,(w,h)=>{
    const layout = player.resize(w,h);
    start = layout.bounds['shield-00'][0]-h-1;
    host.style.setProperty('--run',(layout.end-start)+'px');
  }, (rect,time,dt)=>player.seek(start+Math.max(0,-rect.top),time,dt),true);
  return () => {
    stop();
    player.destroy();
    host.replaceWith(intro);
    section.classList.remove('motion-tools');
  };
}

function mountGrid(grid) {
  const host = wrap(grid,'portfolio-reveal');
  const lines = tag('div','portfolio-lines');
  lines.setAttribute('aria-hidden','true');
  for(const id of [87,89,91,93]){
    const axis = tag('div',id<91?'vertical':'horizontal',id);
    axis.append(tag('i','',id+1));
    lines.append(axis);
  }
  host.prepend(lines);
  const player=createScene(lines,'logos');
  let start,end;
  const stop=watch(host,(w,h)=>{
    const layout=player.resize(w,h);
    start=interval(tracks[88],layout)[0];
    end=interval(tracks[86],layout)[1];
  },(rect,time,dt)=>{
    const p=clamp((innerHeight-rect.top)/(.68*innerHeight));
    lines.style.opacity=clamp((1-p)*6);
    return player.seek(start+(end-start)*p,time,dt);
  });
  return ()=>{
    stop();
    player.destroy();
    host.replaceWith(grid);
  };
}

function mountReading(section) {
  const rings = [14,15].map(id=>tag('div','reading-ring',id));
  section.append(...rings);
  const host = wrap(section,'reading-travel');
  const player = createScene(section,'reading');
  let layout, travel;
  const stop = watch(host,(w,h)=>{
    layout=player.resize(w,h);
    travel=Math.min(layout.end,h*1.15);
    host.style.setProperty('--run',travel+'px');
    section.style.top=Math.min(0,h-section.offsetHeight)+'px';
  },(rect,time,dt)=>{
    const p=clamp((parseFloat(section.style.top)-rect.top)/travel);
    return player.seek(layout.end*p,time,dt);
  },true);
  return () => {
    stop();
    player.destroy();
    host.replaceWith(section);
    section.style.removeProperty('top');
    rings.forEach(r=>r.remove());
  };
}

export function mountSiteMotion() {
  const cleanups=[];
  for(const [selector,mount] of [
    ['.hero-grid', el=>mountDeck(el,false)],
    ['.app-hero-grid',el=>mountDeck(el,true)],
    ['.audience',mountReading],
    ['.more-grid',mountGrid],
    ['.toolkit-section',mountTools],
  ]) {
    const el=document.querySelector(selector);
    if(el) cleanups.push(mount(el));
  }
  return ()=>cleanups.reverse().forEach(stop=>stop());
}
