# Initial ABUJA audit

Baseline measured on 6 December 2026. The ABUJA Vite worktree already contained changes from the live branding work. The adjacent Marknate worktree has the older partnership identity and has a separate deployment history.

| Severity | Verified finding | Impact and response |
| --- | --- | --- |
| Critical | Both live HTML pages and live llms.txt exposed the private business street. The static HTML included a visible legal dialog and address-bearing structured data. | Replace the live files after owner authorisation. The owner later confirmed the registered address should remain publicly available in the website legal notices. Validate both languages and check address visibility separately for Google Maps. |
| High | Production HTTP and www each returned duplicate 200 responses. The HTTPS apex and /en.html had working canonical and hreflang metadata. | Keep /en.html stable and consolidate host, HTTPS, index filenames and directory slashes using one Apache release rule set. |
| High | Sitemap contained only / and /en.html. Service and project navigation used homepage fragments. | Generate genuine service and project routes from the bilingual catalog and link them from crawlable HTML. |
| High | Live homepage form used a mail draft, and the local repo also includes a historical PHP test flow. No Google tag was found in either live page. | Preserve drafts to the company mailbox. Count server-confirmed inquiries only when production delivery is enabled and tested. Gate Google tags on opt-in. |
| Medium | Localized content was static HTML with Vite-built CSS and JS. Project and service text was in the initial response. | Preserve the rendering model and existing anchors. Use build-time generation for new routes rather than adding a framework. |
| Medium | Public content used a ProfessionalService graph keyed by the brand and included an address. | Publish a truthful address-free Organization, site, page, service and breadcrumb graph. Keep the full registered address in the public legal notices. |
| Medium | Both baseline Lighthouse runs identified headings with insufficient contrast while animation was active. The mobile device frame was 533 KiB. | Raise minimum animation opacity and use responsive WebP for the phone frame. |
| Medium | Live unknown URL correctly returned 404 with a generic response. Legal and privacy content was dialog-only. | Include a designed 404 and independent noindex privacy and legal routes for owner/legal review. |
| Low | Existing public booking link is a third-party outbound visit. The live domain uses ALL-INKL authoritative nameservers and Apache. | Count booking intent only. Collect booking completion only after supported proof and deduplication are configured. |

Baseline response samples from one location: homepage 200, 45,216 bytes, TTFB 690 ms. English 200, 44,429 bytes, TTFB 495 ms. Existing sitemap and robots returned 200. A random URL and /en/ returned 404. These timings vary by connection and cache state. See the [Lighthouse baseline](10-performance-audit.md). Search Console impressions, current index coverage and Swiss query volumes require verified owner data.

The intended hosting route is the ALL-INKL package from this worktree. The legacy Cloudflare artifact and GitHub Pages preview are distinct. Protect staging with server access control in addition to noindex. Final HTTP and Core Web Vitals evidence requires the owner-approved public deployment.
