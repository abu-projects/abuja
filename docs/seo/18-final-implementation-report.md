# ABUJA SEO and analytics implementation report

The ABUJA worktree contains the production candidate. The ALL-INKL ZIP bundles the same release, including the companion Agent Readiness files. The combined release is live on ALL-INKL.

| Status | Implementation and evidence |
| --- | --- |
| Completed and verified | 40 generated HTML pages including the two homepages, 36 canonical sitemap URLs and four noindex legal/privacy pages. The SEO checker validated unique metadata, reciprocal alternates, schema, social tags, internal links and fragments. |
| Completed and verified | Eight localized service pairs, German and English service/project hubs, three case studies per language, about and contact pages and a relaunch guide. The existing English homepage URL stays canonical. No city doorway pages or unconfirmed offices were created. |
| Completed and verified | Packaging, structural validation, bilingual legal address placement and a sitemap generated from the content catalog. The release preserves Apache configuration and discovery files. All 36 indexable routes were tested as HTML and Markdown on the shared local Apache harness before the final analytics configuration. |
| Completed and verified | GA4 account **ABUJA Digitalstudio**, property **abuja.ch**, and **ABUJA Website** stream set up in the Google account **info@abuja.ch**. Swiss reporting time, CHF and optional data sharing off. Enhanced measurement is off and the production package uses the verified Measurement ID. Google confirmed creation of the generate_lead key event. |
| Implemented but requires external configuration | Consent-gated page views, service and case engagement, form starts/errors, FAQ opening, contact clicks, booking clicks and language switches. A production lead requires a confirmed non-test server response. The released form opens a draft to info@abuja.ch. The analytics tests cover the activation gate and privacy controls. |
| Completed and verified | Search Console accepted apex TXT verification under info@abuja.ch. Both authoritative ALL-INKL nameservers serve the record. |
| Implemented but requires external configuration | Google Business Profile registered as a service-area business, with Switzerland selected and the public street hidden. Google’s final verification method is an on-site business video. The owner must record this video before public activation. |
| Completed and verified | Owner-authorised production release and Search Console sitemap submission. Google accepted the sitemap. Index coverage and outcome metrics need time to accumulate. |
| Requires legal review | Address disclosure duties, operator/legal pages, final processing and retention details, and analytics disclosure. The existing public street address is retained in the German and English legal notices. |
| Implemented but requires external configuration | Bing and optional IndexNow, Data Studio reporting and supported booking confirmation. Configuration and verification instructions are present. No public reporting dashboard or third-party monitor was provisioned. |

## Files and routes

- Build, metadata and patterns in `vite.config.js`, `seo-page.html` and `src/seo/`. The single sitemap catalog includes the existing `/` and `/en.html`, German routes under `/leistungen/`, `/projekte/`, `/ueber-uns/`, `/kontakt/` and `/wissen/`, and English equivalents under `/en/`. See the exact URLs in the generated sitemap.
- Updated `index.html`, `en.html`, `robots.txt`, `llms.txt`, asset loading and public contact handling. The old legal/privacy dialogs were replaced with crawlable links. The AGB dialog remains.
- Consent and tracking in `src/analytics/`, `.env.example` and `assets/js/contact-form.js`. The private production environment is excluded from Git and the archive. Compiled code includes the public tag ID.
- Release, checks and monitoring in `hosting/.htaccess`, `scripts/package-hosting.mjs`, `scripts/check-seo.mjs`, `scripts/indexnow.mjs`, `tests/analytics.test.js`, `lighthouserc.cjs` and the existing preview workflow.

## Verification and release

The Node suite passed all four tests, PHP syntax passed, staging build produced no sitemap and sets noindex, and the local artifact checker verified 40 pages and 36 canonical URLs. Lighthouse CI completed with homepage LCP warnings. Standalone before/after details and caveats are in the [performance audit](10-performance-audit.md). The Google account reported no stream data during onboarding. The model of enquiry conversions and the remaining live checks are in the [validation guide](16-testing-and-validation.md).

The public address from the existing website is retained in the candidate release’s legal notices. After approving the content and the release, follow the [hosting runbook](../ALL_INKL_UPLOAD.md), replace legacy public copies, check the canonical and alternate URLs, request recrawls where needed, and verify analytics data under the company account. See the [owner configuration checklist](15-owner-configuration-checklist.md) for Search Console, listings, Bing and reporting.

## Production verification on 6 December 2026

A WebFTP backup of the prior site was downloaded and validated before deployment. Live checks matched 81 responses to the packaged HTML, Markdown and discovery files, including 36 sitemap routes in both formats. HTTPS and canonical redirects, the custom 404, and the public legal notices passed. An isolated Chrome session observed zero Google Analytics requests before consent and exactly one GA4 page_view accepted with HTTP 204 after consent. The advertised MCP server card targets /mcp.php, where initialise, listing tools and the German and English reads passed over Streamable HTTP. The original /mcp alias returns HTTP 406 for POST on this host. Search Console confirmed successful sitemap submission under info@abuja.ch.
