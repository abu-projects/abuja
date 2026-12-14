# Reify → Abuja

[Current reference library and layer inventory](library.md)

## Earlier visual prototype

Reference https://reify.framer.ai/ in Chrome. Desktop opening observed with a tilted portrait card below the heading. Page Up showed three distinct horizontal cards with expanded lower panels, then overlapping cards with the details tucked away, then one central card. The following section highlights lines of text inside a rotating luminous ring. No measured Framer timings, mobile sample or verified internal library. The following values are Abuja design choices.

* App and portal pages use the same three illustrated steps. Keep the first view beside the introduction. A sticky figure travels within a bounded track. As the text clears, move the figure to the grid centre. Straighten by 48%, unfold from 28% to 95%, release at the track end. Phones pass steps through centre in sequence. The project row unfolds before it reaches the reading area.
* Home and service artwork settles as the visitor scrolls. Work imagery opens from an inset frame. Service benefits, team and process items rise in sequence. All use the existing content and links.
* Check by scrolling down and up, resizing and switching reduced motion. Compare the initial, intermediate and resting states at matching widths. The playground is a development page outside the production entry points.

## Local checks

Run `npm run dev` and open `/motion.html`. The selector loads the real local routes. The shared app preview is in `src/seo/mobile-service-preview.mjs`, with track geometry and poses in `src/seo/mobile-service-motion.js`. The studio header, enquiry and links remain live. Test interactions without submitting enquiries.

Chrome desktop showed the bike screen at the right, the overlapping stack near centre and all three separated screens. Page Up returned to the tilted screen. The 390px frame showed the mobile introduction and the first portal screen. No device touch or exact Framer timing comparison. Abuja retains portrait phones, uses a caption reveal instead of pricing panels and highlights words in a scrolling homepage section instead of pinning each line.

Use `data-motion="sequence"` on a list, `data-motion="frame"` on an illustration or `data-motion="hero"` on a hero visual inside a stationary wrapper. The shared GSAP effects live in `src/anim/scenes.js`. Avoid applying these to elements already transformed by other controllers.

REA static review of the initial local build, evidence ev_a2456031d764826c7ac286f865378ae3e879041694430bc0dae0c28ca079eb92, covered the main, scroll and SEO entries. The shared dependency chunk was inventoried only. This is not runtime evidence or analysis of Framer internals.
