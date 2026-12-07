# Marknate — local animated version

Work is on feature branch `3d`, shared through GitHub for review. GitHub Pages builds
and deploys this branch through `.github/workflows/pages.yml`.

## Run locally

```sh
npm install
npm run dev -- --port 5178
```

Open http://127.0.0.1:5178/ for German or http://127.0.0.1:5178/en.html for English.
Use HTTP, not `file://`. Stop the preview with Ctrl+C.

```sh
npm run build
npm run preview -- --port 5178
```

The build goes to **dist-local/**. Existing **dist/** and Cloudflare deployment
configuration remain separate. No deployment commands are included in these scripts.

## GitHub Pages

Pages must use **GitHub Actions** as its build source. Publishing the repository root
directly serves Vite source modules and skips the shared HTML renderers, breaking
the new styles, device composition and section content.

The Pages workflow runs `npm ci` and `npm run build:pages`, then publishes only
`dist-local/`. The workflow uses the configured Pages URL path as the build base so styles, scripts, fonts,
logos and screenshots resolve under the repository URL. Local `npm run build`
retains its portable relative base. Future pushes to `3d` rebuild the Pages site.

## Current visual direction

The owner rejected the abstract SVG/Three.js device mockups. They have been replaced
by real raster MacBook Pro and iPhone hardware frames, with existing project screenshots
composited as separate HTML layers in their transparent screen openings.

- Hero slideshow: TransPARA, Physio and RAIL.
- Next/previous controls, project selectors and keyboard left/right navigation.
- Hero advances every 6.5 seconds only while visible, stopping on mouse hover,
  keyboard focus, manual pause, hidden tab, Save-Data or reduced-motion preference.
- Project details use the same carousel and frame composition, with manual navigation
  so a visitor reading a case study is never moved automatically.
- RAIL has a MacBook only; no mobile screenshot has been fabricated.
- Both German and English use the same behaviour and presentation code.
- Services retain GSAP scroll pinning on desktop, ordinary stacked content on mobile.
- Reduced motion retains manual slides without entrance animation or autoplay.
- With JavaScript unavailable, the first hero composition and every project remain visible.
- No runtime Three.js canvas or SVG device artwork is loaded in this revision.
  The earlier SVG files are retained as unused local design artifacts.

Hardware sources and measured screen coordinates: assets/imgs/devices/SOURCES.md.

## Content and contact

Original case studies, legal content, contact links and team names are retained.
Company and service are optional form fields and are included in both email-draft and
server mail payloads. No unapproved response promises or budget bands were added.
The Vite preview has no mail backend and uses the existing draft fallback.

## Checks and limits

The production build resolves both HTML entry points and local assets. The real-device
hero composition, manual slide selection and pause behaviour were checked visually in Chrome.
The previous form-handler checks used an in-memory provider stub and sent no email.

Before production: owner review, physical Android/iPhone tests,
real-network performance measurement, and actual mail-delivery verification on Cloudflare.
No Core Web Vitals score or live delivery success is claimed from local verification.

## Team and shared heading details

The team section follows the supplied reference: an introduction column, two portrait
cards, role chips and LinkedIn buttons. Tanja uses the existing project portrait; Abu
uses the portrait supplied by the owner. Portraits are cropped with CSS without
altering the source photos. Cards stack on narrow screens.

A shared hand-drawn underline is used on selected section headings in both languages.
Portfolio surfaces, FAQ rows and the contact form receive subtle rounded borders
using the existing palette. Hero markup and design are unchanged by this revision.
Services retain their layout and interactions, with only the heading accent added.

Desktop team layout was inspected in Chrome. Physical mobile review remains pending.

## Technology toolkit

The `#technik` section now uses a grouped bento grid, with the existing introduction
and underline. Its 14 requested technologies are configured in `src/ui/toolkit.js`;
`TechnologyCard` and the shared renderer produce German and English HTML through
a Vite HTML transform, before asset processing. No browser-side rendering or new
dependencies are required. Run through Vite or use the built `dist-local` output.

Logos are local SVGs with reserved dimensions; source URLs are documented in
`assets/imgs/technologies/SOURCES.md`. Categories use the existing green tokens and
a wider AI card. Hover movement is 2px over 200ms and disabled for reduced motion.
Desktop uses 35/65 columns, tablet uses balanced columns, and mobile stacks the
introduction above groups of three technology cards (two for AI).

Checks: production build, unique document IDs, 14 cards per language, valid SVGs,
HTTP asset responses and unchanged content outside this section. Desktop and
390px mobile layouts inspected in Chrome. Tablet and English visual inspection
could not be completed because Chrome control became unavailable during review.

## Contact section

The supplied contact reference is applied to `#kontakt` in both languages through
`src/ui/contact.css`: soft mint surfaces, a portrait/contact card for Tanja, a form
heading and consistent outline icons. The existing genuine Tanja portrait is reused.
On small screens the introduction, contact card and form stack in reading order.
All CSS is scoped to this section and reuses existing brand tokens and fonts.

The existing form fields, validation attributes, anti-spam field, delivery notes,
submit behaviour, privacy dialog and contact destinations are preserved. No message
was sent. Both production entries build successfully, IDs are unique, and a source
comparison confirms no unrelated section changes. Visual contact review could not
be completed because the Chrome control session timed out during verification.

## Process section

The reference is adapted to #ablauf in both languages with no people or portraits:
an introduction, a real MacBook frame showing the existing RAIL website screenshot,
outline work icons, and four numbered step cards on a timeline. Shared static markup
and localized copy are in src/ui/process.js, with scoped styles in src/ui/process.css.
The existing steps and wording are preserved; mobile stacks the composition, and
reduced-motion removes decorative tilt and keeps the timeline visible. No new
dependencies or external asset requests were added.

Production build and source checks passed: original copy, four steps per language,
unique IDs, image paths, and no unrelated section edits. The desktop composition
was inspected in Chrome; mobile visual review is still pending.

## FAQ section

The FAQ reference is applied to #fragen in both languages with scoped styles in
src/ui/faq.css. Original questions and answers are retained, with the first answer
open initially. Native details/summary controls keep keyboard support without new
JavaScript. Outline icons, a state-aware timeline and a small three-part information
card share the current palette and heading underline. Mobile stacks the two columns.

Build and source checks passed: five original Q&As per language, unique IDs and no
unrelated section edits. German desktop and 390px mobile layouts were inspected in
Chrome; keyboard opening and closing was verified. English content/build checked.
