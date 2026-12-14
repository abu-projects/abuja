import test from 'node:test';
import assert from 'node:assert/strict';
import {scenes,measure,interval,progress,resolveTrack,pose} from '../src/anim/reify/catalog.js';
import {advance} from '../src/anim/reify/player.js';
import {examples} from '../src/anim/reify/examples.js';

test('all reference layers have one example and finite poses in both directions',()=>{
  assert.equal(scenes.length,10);
  assert.equal(scenes.flatMap(s=>s.tracks).length,134);
  for(const scene of scenes){
    const ids=Array.from(examples[scene.key]().matchAll(/data-track="(\d+)"/g),m=>Number(m[1]));
    assert.deepEqual(ids.sort((a,b)=>a-b),scene.tracks.map(t=>t.id));
    for(const width of [320,390,809,810,1199,1200,1440,2399,2400,3200]){
      const l=measure(scene,width,720);
      assert.ok(Number.isFinite(l.end)&&l.end>0);
      for(const raw of scene.tracks){
        const t=resolveTrack(raw,l.size);
        if(!t.marker||t.disabled) continue;
        const [a,b]=interval(t,l);
        assert.ok(a<b && b<=l.end,scene.key+' '+t.name);
        for(const p of [0,.5,1,.5,0]){
          const actual=progress(t,l,a+(b-a)*p);
          assert.ok(Math.abs(actual-p)<1e-6);
          assert.ok(Object.values(pose(t,actual,12)).every(Number.isFinite));
        }
      }
    }
  }
});

test('card reveal follows spread and source switches to vertical at tablet width',()=>{
  const hero=scenes[0];
  const l=measure(hero,1440,800);
  assert.equal(interval(hero.tracks[4],l)[1],interval(hero.tracks[5],l)[0]);
  assert.equal(pose(resolveTrack(hero.tracks[5],'desktop'),1).y,200);
  assert.equal(pose(resolveTrack(hero.tracks[4],'tablet'),1).y,-180);
  assert.equal(pose(resolveTrack(hero.tracks[4],'desktop'),1).x,384);
});

test('security orbit counter-rotates its icons as the two walls separate',()=>{
  const t=scenes.find(s=>s.key==='tools').tracks;
  const read=id=>pose(t.find(x=>x.id===id),.5,30);
  assert.equal(read(58).rotate,135);
  assert.equal(read(59).rotate,-135);
  assert.equal(read(67).x,-600);
  assert.equal(read(72).x,600);
});

test('spring smoothly reverses and converges at typical refresh rates',()=>{
  for(const fps of [30,60,120]){
    let state={p:0,v:0};
    for(const goal of [1,0]){
      for(let i=0;i<fps*3;i++)state=advance(state,goal,[1,300,60],1/fps);
      assert.equal(state.p,goal);
    }
  }
});

import {createScene} from '../src/anim/reify/player.js';

test('each standalone player reaches every marker and restores its host after scrubbing',()=>{
  for(const scene of scenes){
    const css=new Map();
    const els=scene.tracks.map(track=>({
      id:track.id,style:{transform:'none',opacity:'0.75'},children:[],
    }));
    const root={clientWidth:1440,clientHeight:700,
      style:{getPropertyValue:k=>css.get(k)||'',setProperty:(k,v)=>css.set(k,v)},
      querySelectorAll:selector=>els.filter(e=>selector==='[data-track="'+e.id+'"]')};
    const player=createScene(root,scene.key);
    for(const width of [1440,390,810,2400]){
      const l=player.resize(width,700);
      for(const raw of scene.tracks){
        const t=resolveTrack(raw,l.size);
        if(t.marker&&!t.disabled)assert.ok(interval(t,l)[0]>=0);
      }
      for(const ratio of [0,.25,.75,1,.5,0]){
        player.seek(l.end*ratio,20);
        for(const el of els) {
          assert.ok(!/NaN|undefined|Infinity/.test(el.style.transform));
          assert.ok(el.style.opacity>=0&&el.style.opacity<=1);
        }
      }
    }
    player.destroy();
    assert.ok(els.every(e=>e.style.transform==='none'&&e.style.opacity==='0.75'));
    assert.ok([...css.values()].every(v=>v===''));
  }
});

test('spring positions at reversal match across refresh rates and damping regimes',()=>{
  for(const spring of [[1,300,60],[1,400,30],[1,100,20]]){
    const results=[30,60,120].map(fps=>{
      let s={p:0,v:0};
      for(const target of [1,0]){
        for(let n=0;n<fps/10;n++) s=advance(s,target,spring,1/fps);
      }
      return s;
    });
    for(const s of results){
      assert.ok(Math.abs(s.p-results[0].p)<1e-10);
      assert.ok(Math.abs(s.v-results[0].v)<1e-10);
    }
  }
});

test('sticky containers, blur and heading follow their own markers',()=>{
  const props={};
  const root={clientWidth:1440,clientHeight:800,querySelectorAll:()=>[],
    style:{getPropertyValue:()=>'',setProperty:(name,v)=>{props[name]=v}}};
  for(const scene of scenes){
    const player=createScene(root,scene.key);
    const layout=player.resize(1440,800);
    assert.ok(layout.bounds[scene.anchor]&&scene.proposal);
    player.seek(layout.leading+400);
    if(['logos','reviews'].includes(scene.key)) assert.equal(props['--entry'],1);
    if(['features','budget','tools','chart'].includes(scene.key))assert.equal(props['--entry'],.5);
    if(scene.key==='phone'){
      const [start,end]=layout.bounds['app-scroll-blur'];
      for(const p of [0,.5,1,.5,0]){
        player.seek(start+(end-start)*p-401);
        assert.equal(props['--blur'],12*p+'px');
      }
    }
    player.destroy();
  }
});

test('reference scroll distances use the stage height, including short cues',()=>{
  const at=(key,id,width=1440)=>{
    const s=scenes.find(x=>x.key===key);
    const l=measure(s,width,800);
    const [a,b]=interval(resolveTrack(s.tracks.find(t=>t.id===id),l.size),l);
    return b-a;
  };
  assert.equal(at('hero',4),400);
  assert.equal(at('hero',5),400);
  assert.equal(at('reading',16,900),800);
  assert.equal(at('tools',71),8);
  assert.equal(at('tools',67),1600);
  assert.equal(at('phone',101),40);
  assert.equal(at('phone',110),480);
  assert.equal(at('chart',78),200);
  assert.equal(at('budget',36),80);
});
