import Lenis from 'lenis';
import { scenes, resolveTrack, interval, clamp } from './catalog.js';
import { createScene, advance } from './player.js';
import { examples } from './examples.js';

const el=id=>document.getElementById(id);
const view=el('view'), pick=el('pick'), slider=el('seek');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let smooth,scene,player,layout,last,time=0,paused=false,immediate=true,frame;
const cursor=document.createElement('div');
cursor.id='blend';
cursor.hidden=true;
document.body.append(cursor);
let cursorSize={p:24,v:0}, targetSize=24, tickerTime=0;
function point(event) {
  cursor.hidden=event.pointerType!=='mouse'||reduce.matches||!view.contains(event.target);
  if(cursor.hidden) return;
  cursor.style.left=event.clientX+'px';
  cursor.style.top=event.clientY+'px';
  targetSize=event.target.closest('.tag,.logos b,.market,.tile')?84:24;
}
document.addEventListener('pointermove',point);
document.documentElement.onpointerleave=()=>{cursor.hidden=true};
const titles={phone:'هاتف',tablet:'تابلت',desktop:'ديسكتوب',wide:'شاشة واسعة'};
scenes.forEach((s,i)=>pick.add(new Option((i+1)+' · '+s.title,s.key)));

function go(distance) {
  immediate=true;
  if(smooth) smooth.scrollTo(distance,{immediate:true,force:true});
  else window.scrollTo(0,distance);
}

function describe() {
  el('original').hash=scene.anchor;
  el('proposal').textContent='اقتراح لـ Abuja · '+scene.proposal;
  const phase=el('phase');
  const current=phase.value;
  const phases=new Map();
  for(const raw of scene.tracks){
    const t=resolveTrack(raw,layout.size);
    if(t.marker&&!t.disabled) phases.set(t.marker+' · '+(t.threshold||0)*100+'%',interval(t,layout));
    if(t.steps) for(const name of t.steps.slice(1)) phases.set(name,layout.bounds[name]);
  }
  phase.replaceChildren(...Array.from(phases,([label,range])=>new Option(label,JSON.stringify(range))));
  if(Array.from(phase.options).some(o=>o.value===current)) phase.value=current;
  el('title').textContent=scene.title+' · '+scene.section;
  el('description').textContent=scene.description;
  el('metrics').textContent=titles[layout.size]+' · '+scene.tracks.length+' طبقة · اسكرول أو حرّك الشريط. اضغط على طبقة لمعاينة منتصف حركتها. الأرقام مستخرجة من المرجع، والتصميم هنا للتجربة.';
  el('items').replaceChildren(...scene.tracks.map(raw=>{
    const t=resolveTrack(raw,layout.size);
    const button=document.createElement('button');
    const range=t.marker && !t.disabled ? interval(t,layout) : null;
    const props=Object.entries(t.values||{}).map(([key,pair])=>key+' '+pair.join(' → ')).join(' · ');
    const loop=t.seconds ? '↻ '+t.seconds+'s '+t.repeat+' '+JSON.stringify(t.cycle) : '';
    button.dir='ltr';
    button.textContent=[t.id+'  /  '+t.name,t.path,!range&&!t.enter&&!t.steps&&!t.seconds?'Inactive at this width':'',range ? t.marker+' · '+range.map(Math.round).join(' → ')+'px' : '',
      t.disabled?'Scroll off':props,loop,t.steps?.join(' → '),t.enter?'In view · 50% · 5° → 0° · 1.2 → 1':'',
      t.spring && !t.disabled?'Spring '+t.spring.join(' / '):''].filter(Boolean).join('\n');
    button.disabled=!range&&!t.steps&&!t.enter&&!t.seconds;
    button.onclick=()=>{toggle(false);go(range?Math.max(0,(range[0]+range[1])/2):layout.end*.55)};
    return button;
  }));
}

function resize() {
  const ratio=layout ? clamp(scrollY/layout.end):0;
  const bar=document.body.classList.contains('expanded')?0:el('bar').offsetHeight;
  document.body.style.setProperty('--bar',bar+'px');
  const height=Math.max(1,innerHeight-bar);
  layout=player.resize(view.clientWidth,height);
  el('stage').style.height=(height+Math.ceil(layout.end))+'px';
  smooth?.resize();
  go(ratio*layout.end);
  describe();
}

function render() {
  scene=scenes.find(s=>s.key===location.hash.slice(1))||scenes[0];
  pick.value=scene.key;
  player?.destroy();
  layout=null;
  view.className=scene.key;
  view.innerHTML=examples[scene.key]();
  player=createScene(view,scene.key);
  time=0;
  tickerTime=0;
  resize();
  el('prev').disabled=pick.selectedIndex===0;
  el('next').disabled=pick.selectedIndex===scenes.length-1;
  if(reduce.matches) go(layout.end*.8);
}
function tick(now) {
  smooth?.raf(now);
  const dt=last==null?0:Math.min(.1,(now-last)/1000);
  last=now;
  if(!paused&&!reduce.matches) {
    time+=dt;
    if(scene.key==='reviews') tickerTime+=dt*(view.querySelector('.rail:hover') ? (layout.size==='phone'?.5:0):1);
  }
  if(!cursor.hidden){
    cursorSize=advance(cursorSize,targetSize,[1,400,30],dt);
    cursor.style.transform='translate(-50%,-50%) scale('+cursorSize.p/24+')';
  }
  const p=clamp(scrollY/layout.end);
  slider.value=Math.round(p*1000);
  el('percent').textContent=Math.round(100*p)+'%';
  // Keep the sticky stage fixed. Only the internal layers move.
  player.seek(scrollY,time,immediate||reduce.matches?null:dt,tickerTime);
  immediate=false;
  frame=requestAnimationFrame(tick);
}
function scrolling(){
  smooth?.destroy();
  smooth=reduce.matches?null:new Lenis({duration:1});
}
function toggle(open){
  el('drawer').hidden=!open;
  el('info').setAttribute('aria-expanded',String(open));
}
for(const button of document.querySelectorAll('[data-point]')) button.onclick=()=>{
  const [start,end]=JSON.parse(el('phase').value);
  toggle(false);
  go(start+(end-start)*Number(button.dataset.point));
};
function expand(on){
  document.body.classList.toggle('expanded',on);
  el('expand').setAttribute('aria-pressed',String(on));
  el('expand').textContent=on?'رجوع':'عرض كامل';
  if(on) el('expand').blur();
  resize();
}
el('expand').onclick=()=>expand(!document.body.classList.contains('expanded'));
el('info').onclick=()=>toggle(el('drawer').hidden);
el('freeze').onclick=()=>{
  paused=!paused;
  document.body.classList.toggle('paused',paused);
  el('freeze').textContent=paused?'تشغيل الوقت':'تجميد الوقت';
};
slider.oninput=()=>go(layout.end*slider.value/1000);
pick.onchange=()=>{location.hash=pick.value};
el('prev').onclick=()=>{pick.selectedIndex--;pick.onchange()};
el('next').onclick=()=>{pick.selectedIndex++;pick.onchange()};
window.addEventListener('hashchange',render);
window.addEventListener('resize',resize);
function escape(e){
  if(e.key!=='Escape') return;
  if(!el('drawer').hidden) toggle(false);
  else if(document.body.classList.contains('expanded')) expand(false);
}
window.addEventListener('keydown',escape);
reduce.addEventListener('change',scrolling);
history.scrollRestoration='manual';
scrolling();
render();
frame=requestAnimationFrame(tick);
if(import.meta.hot) import.meta.hot.dispose(()=>{
  smooth?.destroy();
  player.destroy();
  cancelAnimationFrame(frame);
  reduce.removeEventListener('change',scrolling);
  window.removeEventListener('keydown',escape);
  cursor.remove();
  document.removeEventListener('pointermove',point);
  window.removeEventListener('hashchange',render);
  window.removeEventListener('resize',resize);
});
