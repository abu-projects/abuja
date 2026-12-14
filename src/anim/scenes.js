import './reify/site.css';
import { scenes } from './reify/catalog.js';
import { mountSiteMotion, serviceTiming } from './reify/site.js';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const groups = '.app-cards, .service-steps, .people, .article-preview .article-cards, .about-work-steps, .seo-cards, .toolkit-grid, [data-motion="sequence"]';
const tracks = scenes.flatMap(scene => scene.tracks);
const fromTrack = id => Object.fromEntries(Object.entries(tracks[id].values).map(([key,[start]])=>[key,start]));
const frames = '.project .mock, .work-intro .seo-project-image, .case-dashboard, [data-motion="frame"]';
const heroes = '[data-motion="hero"]';

export function mountScenes() {
  const stopSite = mountSiteMotion();
  const media = gsap.matchMedia();
  media.add({
    animate: '(prefers-reduced-motion: no-preference)',
    small: '(max-width: 760px)',
  }, ({ conditions }) => {
    if (!conditions.animate) return;
    const small = conditions.small;
    const distance = small ? 24 : 52;
    const direction = getComputedStyle(document.documentElement).direction === 'rtl' ? -1 : 1;
    for (const preview of document.querySelectorAll('[data-service-motion]')) {
      // Stick the two columns together on desktop. On phones, let the copy
      // scroll past before holding just the artwork below the site header.
      const grid = preview.closest('.app-hero-grid');
      const track = small ? grid : grid.parentElement;
      const held = small ? preview : grid;
      const header = document.querySelector('.site-head');
      const measure = () => serviceTiming(innerHeight, header?.offsetHeight ?? 0, held.offsetHeight, small);
      let timing = measure();
      gsap.set(track, { '--scene-travel': timing.travel, '--scene-top': timing.inset + 'px' });
      gsap.fromTo(preview, { '--progress': 0 }, {
        '--progress': 1, ease: 'none',
        scrollTrigger: {
          trigger: track, scrub: .18, invalidateOnRefresh: true,
          onRefreshInit: () => {
            timing = measure();
            track.style.setProperty('--scene-travel', timing.travel);
            track.style.setProperty('--scene-top', timing.inset + 'px');
          },
          start: () => 'top+=' + (track.offsetHeight - timing.travel - held.offsetHeight) + ' ' + timing.inset + 'px',
          end: () => '+=' + timing.travel,
        },
      });
    }
    for (const hero of document.querySelectorAll(heroes)) {
      gsap.fromTo(hero, { scale: .93, rotation: -2 * direction }, {
        scale: 1, rotation: 0, y: distance, ease: 'none',
        scrollTrigger: { trigger: hero.parentElement, start: 'top 28%', end: 'bottom 45%', scrub: true },
      });
    }
    for(const art of document.querySelectorAll('.shop-illustration')) {
      gsap.from(art,{...fromTrack(30),ease:'none',scrollTrigger:{
        trigger:art.parentElement,start:'top 95%',end:'top 35%',scrub:.18,
      }});
    }
    for(const image of document.querySelectorAll('.more-grid figure img')) {
      gsap.from(image,{...fromTrack(86),ease:'none',scrollTrigger:{
        trigger:image.closest('figure'),start:'top 90%',end:'top 49%',scrub:.18,
      }});
    }
    for (const frame of document.querySelectorAll(frames)) {
      gsap.fromTo(frame, { clipPath: 'inset(10% 13% round 36px)', scale: .9 }, {
        clipPath: 'inset(0% 0% round 0px)', scale: 1, ease: 'power2.out',
        scrollTrigger: { trigger: frame, start: 'top 96%', end: 'top 38%', scrub: true },
      });
    }
    // Match the library's entry poses to the existing reading order. Keep
    // buttons, forms and accordion hit areas out of all reveal transforms.
    for(const step of document.querySelectorAll('.process-steps li')) {
      const icon=step.querySelector('.process-step-icon');
      if(icon) gsap.from(icon,{...fromTrack(78),ease:'none',scrollTrigger:{
        trigger:step,start:'top 86%',end:'top 61%',scrub:.18,
      }});
    }
    for(const el of document.querySelectorAll('.contact-layout .split-intro h2, .app-enquiry h2, .service-enquiry h2')) {
      gsap.from(el,{...fromTrack(130),ease:'none',
        scrollTrigger:{trigger:el.parentElement,start:'top 99%',end:'clamp(top 68%)',scrub:.18}});
    }
    for(const art of document.querySelectorAll('.footer-landscape')) {
      gsap.fromTo(art,{'--landscape-y':fromTrack(129).y+'px'},{
        '--landscape-y':'0px',ease:'none',
        scrollTrigger:{trigger:art,start:'top 99%',end:'clamp(top 55%)',scrub:.18},
      });
    }
    for(const group of document.querySelectorAll(groups)) {
      // Use individual triggers so stacked items settle as each enters on phones.
      Array.from(group.children).forEach((item, i) => {
        const delay = small ? 0 : (i % 3) * 5;
        gsap.from(item, {
          ...(small ? {y:distance} : fromTrack([20,21,23,25,27][i%5])),
          ease:'none',
          scrollTrigger: { trigger: item, start: 'top ' + (99 - delay) + '%',
            end: 'top ' + (67 - delay) + '%', scrub: true },
        });
      });
    }
  });
  ScrollTrigger.refresh();
  return () => { media.revert(); stopSite(); };
}
