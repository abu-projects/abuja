# ABUJA preview review · 12 December 2026

This review covers the local release candidate based on 2637af5. Production publication, live mail delivery, indexing, conversions and local rankings remain unverified.

## What to review

- The homepage shows a custom store illustration. The WeShop page pairs the House of R-Martin storefront with a screenshot of the administration menu. The public demo is separate. Order and return steps use fictional data.
- Both German and English cost guides identify the contributor above the calculator. [Brackmedia](https://brackmedia.ch/webshop-erstellen-lassen-kosten/) provides the shop estimates. Service pages contain no calculators. Each of the five service briefs asks questions specific to that service.
- The shared enquiry and WhatsApp buttons use the existing Tanja contact. All 31 localized articles end with both actions. No call booking link or external WhatsApp widget remains. The WhatsApp brand mark is the [Bootstrap Icons glyph](https://icons.getbootstrap.com/icons/whatsapp/) with the MIT notice embedded in its local SVG.
- The web calculator uses [Beyondweb](https://www.beyondweb.ch/blog/was-kostet-eine-webseite-in-der-schweiz/). Inputs override reference figures individually. Each total adds setup and monthly costs over 12, 36 or 60 months. VAT has no separate calculation.
- The buyer can optionally transfer an example into an editable enquiry. No calculator amounts are passed to analytics.
- Review the existing general terms with the owner. Their description of marketing and communication services does not explicitly mention software or store development. The terms remain unchanged.

## Local checks

- 19 automated tests passed. The hosting build checked 69 routes, 69 distinct titles, links, schema and 65 sitemap URLs. All 70 preview HTML files including the error page passed the staging prefix and noindex checks.
- Checked 65 public URLs at 320, 390, 768 and 1440 pixels in Chrome. Fixed a German heading overflow at 320 pixels. Exercised the shop visual, WhatsApp, budget validation, brief transfer, checklist progress and both enquiry languages. The local PHP handler used a dummy mail sink.
- Local search and MCP queries returned the shop content. External HTTP checks on the earlier build returned success for 28 of 32 destinations including the subsequently removed scheduling link. Noevu and Gryps returned 403, and two LinkedIn profiles returned 999. Recheck those destinations interactively before release.

| Local Lighthouse run | Performance | Accessibility | SEO | LCP | CLS |
| --- | ---: | ---: | ---: | ---: | ---: |
| German home, mobile baseline | 95 | 100 | 100 | 2.8 s | 0 |
| German home, mobile | 100 | 100 | 100 | 1.1 s | 0 |
| German home, desktop | 100 | 100 | 100 | 0.3 s | 0.001 |
| German shop service, mobile | 100 | 100 | 100 | 1.7 s | 0 |
| German website cost guide, mobile | 99 | 100 | 100 | 2.0 s | 0.007 |
| German Zug page, mobile | 100 | 100 | 100 | 1.1 s | 0 |

## Editorial assessment

Seven equally weighted judgements give a provisional 9.4/10 (65.5 ÷ 7). This is a subjective review of the preview. Lighthouse measures a different set of technical checks.

| Area | Score | Evidence and remaining question |
| --- | ---: | --- |
| Visual identity | 9.5 | Reviewed the custom storefront illustration and consistent contact buttons at phone and desktop sizes. |
| Service clarity | 9.5 | Development, a configurable store, custom work and apps have distinct paths. External estimates now appear only in cost guides. |
| Technical SEO | 9.5 | Local metadata and link checks passed. Confirm production crawlability after approval. |
| Content | 9.5 | 31 localized articles, linked guides and interactive tools. Review time-sensitive prices before future releases. |
| Trust | 9 | Eight projects or demos in two languages. No invented testimonials or sales figures. Seek permission for verified client outcomes. |
| Conversion | 9.5 | Local enquiry flows passed. Check delivery and measure actual enquiry quality after release. |
| Local relevance | 9 | The Zug page now includes a regional example, visits by arrangement and direct local contact. Confirm Business Profile status and review regional query data. |

The 9.5 goal remains open. Verify production delivery after release approval and obtain independent evidence of client outcomes and local visibility before raising the score.
