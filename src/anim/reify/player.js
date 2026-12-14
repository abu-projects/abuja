import { scenes, measure, resolveTrack, progress, pose, clamp } from './catalog.js';

// Exact damped response between input samples. Keep velocity when direction changes.
export function advance(state, goal, spring, dt) {
  if (!spring || dt == null) return {p:goal,v:0};
  const [m,k,c]=spring;
  const decay=c/(2*m), delta=decay*decay-k/m;
  const x=state.p-goal, v=state.v, w=Math.sqrt(Math.abs(delta));
  const exp=Math.exp(-decay*dt);
  let a,b;
  if(delta>0){
    const slow=Math.exp((-decay+w)*dt),fast=Math.exp((-decay-w)*dt);
    a=(slow+fast)/2;
    b=(slow-fast)/(2*w);
  }else{
    a=exp*Math.cos(w*dt);
    b=w===0?exp*dt:exp*Math.sin(w*dt)/w;
  }
  const next=x*a+(v+decay*x)*b;
  const speed=v*a-(decay*v+k*x/m)*b;
  return Math.abs(next)+Math.abs(speed)<.0001 ? {p:goal,v:0} : {p:goal+next,v:speed};
}

// Bind existing markup without importing the demo or its artwork.
// The host owns scroll distance and calls seek with scene-local CSS pixels.
export function createScene(root,key) {
  const scene=scenes.find(s=>s.key===key);
  if (!scene) throw new RangeError('Unknown motion scene: '+key);
  const nodes=scene.tracks.flatMap(track=>Array.from(root.querySelectorAll('[data-track="'+track.id+'"]'),el=>({
    el,track,lines:track.steps?Array.from(el.children,line=>[line,line.style.opacity]):[],transform:el.style.transform,opacity:el.style.opacity,
  })));
  const saved=new Map();
  function set(key,value) {
    if(!saved.has(key)) saved.set(key,root.style.getPropertyValue(key));
    root.style.setProperty(key,value);
  }
  let layout;
  function resize(width,height) {
    layout=measure(scene,width,height);
    for(const n of nodes) n.t=resolveTrack(n.track,layout.size);
    return layout;
  }
  function seek(scroll,time=0,dt=null,tickerTime=time) {
    // Standalone staging for a single sticky viewport.
    const h=layout.height;
    const local=(scroll-layout.leading)/h;
    // The second sticky block follows a 100vh heading. Logos and reviews
    // instead share one sticky container with an absolutely positioned heading.
    const stacked=['features','budget','tools','chart'].includes(key);
    const entry=stacked?clamp(local):key==='phone'?clamp(local*2):1;
    set('--entry',entry);
    if(key==='hero'){
      set('--drop',Math.max(0,layout.drop-scroll)+'px');
      set('--scroll',-scroll+'px');
    }
    if(key==='phone'){
      const [a,b]=layout.bounds['app-scroll-blur'];
      set('--blur',clamp((scroll+h*.5+1-a)/(b-a))*12+'px');
    }
    if(key==='reviews') set('--slide',-(tickerTime*(layout.size==='phone'?50:25))%1296+'px');
    let moving=false;
    for (const n of nodes) {
      const {t,el}=n;
      const goal=t.enter ? Number(scroll>=layout.height*t.threshold) : progress(t,layout,scroll);
      n.state=advance(n.state,goal,t.enter?[t.transition.mass,t.transition.stiffness,t.transition.damping]:t.spring,n.state?dt:null);
      const p=n.state.p;
      moving ||= p!==goal;
      const {x=0,y=0,rotate=0,rotateY=0,scale=1,opacity=1}=t.enter
        ? {rotate:t.enter.rotate*(1-p),scale:1+(t.enter.scale-1)*(1-p)} : pose(t,p,time);
      el.style.transform=(rotateY?'perspective(1200px) ':'')+'translate3d('+x+'px,'+y+'px,0) rotate('+rotate+'deg) rotateY('+rotateY+'deg) scale('+scale+')';
      el.style.opacity=clamp(opacity);
      if(t.steps) {
        const index=t.steps.findLastIndex(k=>scroll>=layout.bounds[k][0]);
        Array.from(el.children).forEach((line,i)=>line.style.opacity=i===t.variants[Math.max(0,index)]?'1':'.18');
      }
    }
    return moving;
  }
  function destroy() {
    for (const [prop,value] of saved) root.style.setProperty(prop,value);
    for(const {el,transform,opacity,lines} of nodes) {
      el.style.transform=transform;
      el.style.opacity=opacity;
      for(const [line,original] of lines) line.style.opacity=original;
    }
  }
  resize(root.clientWidth,root.clientHeight);
  return {resize,seek,destroy};
}
