# Business owner configuration and release checklist

Use the Google account signed in as info@abuja.ch for every Google property, listing, verification and report for this website. Keep website enquiries in the company mailbox. Maintain the owner and completion evidence for each item in the private project record. Business identifiers and credentials belong in their designated environments. The site depends on explicit production release authorisation.

| Item | Owner action and acceptance evidence |
| --- | --- |
| Production hosting and DNS | Confirm control of the authoritative DNS and ALL-INKL site root. Approve the release and rollback window. Preserve MX and existing TXT records. Verify one-hop host/protocol aliases and direct canonical 200s on the released hostname. |
| Google Search Console | Domain ownership is verified under info@abuja.ch. Preserve the approved TXT record. Submit the production sitemap after release and record its status and sample inspections. See [Search Console setup](03-google-search-console-setup.md). |
| GA4 | Confirm or create the owner-controlled property and the ABUJA web stream. Configure the real measurement ID via the documented production variables, and validate consented and rejected paths. Define applicable Key Events and document consent coverage. See [Analytics tracking](05-analytics-tracking-plan.md). |
| Google Tag Manager | Choose the GTM path if business owners need independent tag publishing. Confirm the real container ID, access control, consent rules and duplicate page-view checks in Preview before publishing. See [Tag Manager setup](06-google-tag-manager-setup.md). |
| Bing Webmaster Tools | Confirm business account ownership, verify `https://abuja.ch/`, submit the production sitemap and inspect sample URLs. |
| IndexNow | Decide whether to activate the optional helper. Configure the same valid key for future releases, publish the UTF-8 verification file at the live root and submit only reviewed changed paths. See [Search engine distribution](04-search-engine-distribution.md). |
| Google Business Profile | The owner confirmed visits to customer premises. Verify the actual service area, listed hours and account ownership. The registered profile uses Switzerland and the hidden-address service model. Complete Google’s on-site video verification and check public address visibility after approval. See [Local listing eligibility](08-local-seo-and-business-listings.md). |
| Swiss directories and Apple Business | Approve candidate listings, costs, name and allowed public fields. Request city-only display or hold listings that require a private street to be displayed. |
| Data Studio, formerly Looker Studio | Grant private access to GA4, Search Console and any approved aggregate export sources. Confirm permissions and reconcile representative date ranges. See [Dashboard configuration](13-reporting-dashboard.md). |
| Appointment booking | Confirm the live provider, account plan and supported proof of booking. Verify a completion signal and deduplication before enabling `appointment_booked`. |
| Google Keyword Planner | Confirm owner-account access and Swiss location/language filters. Add actual data with date windows to the keyword worksheet. Approve any paid account action separately. |
| Privacy and legal notices | Review actual controller identity, required disclosures, hosting and processors, tracking consent, retention and any international transfers with the owner or adviser. Confirm the published legal details before release. |
| AI crawler policy | Approve training-specific product-token settings independently of discovery controls. See [AI search visibility](11-ai-search-visibility.md). |
| Historical brands and project references | Approve the factual brand relationship, permission to publish each case and any external link update. Confirm control and destination mapping before any legacy redirects. |

## Before an authorised upload

- Generate a production package from the reviewed source. Run the documented build and validation checks, then inspect the package for address placement, private SMTP settings, unnecessary files and preview URLs. Record the package identifier.
- Keep a rollback snapshot of production files and the production configuration through the hosting workflow. Preserve the form delivery configuration and runtime state needed by the site.
- Confirm complete bilingual navigation, accurate service and project claims, and approved public contact details. Review legal notices and the selected analytics settings before release.
- Confirm approved production analytics variables are present only if activation is part of the release. Record the expected GA4 and GTM behaviour without storing credentials in release notes.

## Immediately after upload

- Check the homepage, both languages, sample service and case routes, assets, robots.txt, sitemap.xml, preferred URL redirects and a random missing URL. Verify the actual deployed HTML, HTTP headers and response status.
- Test inquiry delivery and confirmation with an owner-approved test inquiry. Confirm that bookings and contact links target the approved public channels and that consent controls block and allow tracking as designed.
- Submit sitemaps after public crawlability passes, then record the monitoring baseline and any verified changes. Leave optional providers inactive until their prerequisites and sign-off are complete.
