# Google Search Console for abuja.ch

**Status** — The abuja.ch Domain property is verified under info@abuja.ch. Google confirmed ownership by domain provider on 6 December 2026, and both ALL-INKL nameservers publish the issued apex TXT. The Performance report displayed Processing data and No data on 6 December. Submit the expanded sitemap and request recrawls after the authorised release.

## Verify domain ownership

1. Open [Google Search Console](https://search.google.com/search-console/) using the business-controlled Google account. Check the property picker for an existing `abuja.ch` Domain property. Request access if the business already owns it.
2. If a property is needed, choose **Add property → Domain** and enter `abuja.ch` without a scheme or path. Search Console will supply an account-specific DNS TXT value. A Domain property covers both protocols and subdomains.
3. Identify the authoritative DNS from `dig +short NS abuja.ch`. At that DNS provider, add a TXT record at the zone root, usually shown as `@` or an empty host field. Paste the exact value from Search Console. Preserve all existing TXT records, email routing and verification records.
4. Verify that the record resolves using `dig +short TXT abuja.ch`, then click **Verify** in Search Console. DNS changes can take time to propagate. Leave the token in place after verification and keep owner permissions under the business account.

[Google ownership verification](https://support.google.com/webmasters/answer/9008080)

## Submit and validate after the authorised release

1. Fetch `https://abuja.ch/robots.txt` and `https://abuja.ch/sitemap.xml`. Confirm HTTPS, public access, HTTP 200 and the expected sitemap entries. Each sitemap URL should resolve directly to an indexable page on the canonical host.
2. In the Domain property, open **Sitemaps**, enter the full sitemap URL and click **Submit**. Check processing status and discovered URLs. An owner is required for submission in the interface.
3. Use **URL Inspection** for the German and English homepages, service hubs and a representative service and case study in each language. Review the crawled response, Google-selected and declared canonical, robots directives and rendered content. Compare indexed and live results.
4. Request indexing for a small number of priority URLs with a passing live test. Use the sitemap for bulk discovery. Repeated requests consume quota and do not accelerate indexing.

[Google sitemap report](https://support.google.com/webmasters/answer/7451001), [Request a recrawl](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl)

## Monitor visibility and quality

- In **Pages**, filter to submitted URLs. Triage blocked resources and URLs, canonical mismatches, soft 404s, redirect failures, and crawled or discovered pages awaiting indexing. Log the representative URL, reason and first observed date. Confirm whether exclusions are expected before opening a ticket.
- In **Performance → Search results**, use Search type **Web** and Country **Switzerland**. Record impressions, clicks, CTR and average position for 7, 30 and 90 days. Compare the previous period and keep an unfiltered view for comparison. Use query, canonical page and device dimensions.
- Use **Query → Branded** and **Non-branded** when Search Console exposes those filters for the property. For a reproducible export or a low-impression property, start with case-insensitive `\babuja\s*(digitalstudio|digital\s+studio|\.ch)\b|\babuja\s+(webdesign|steinhausen|zug)\b`. Inspect bare `abuja` queries separately because of ambiguous city intent. Review both segments for leakage before comparing trends. Query filters exclude anonymised queries, so segmented totals may differ from all-query totals.
- In **Core Web Vitals**, review mobile and desktop field groups and representative URLs. Use PageSpeed Insights diagnostics to investigate individual URLs. When field data is unavailable, record insufficiency and attach separately labelled lab evidence.
- Save a launch baseline once data becomes available. Review sitemap processing and page indexing each week for the first month, then review Swiss search and lead trends monthly.

[Google Search Console reports](https://developers.google.com/search/docs/monitor-debug/search-console-start/), [Performance dimensions and metrics](https://support.google.com/webmasters/answer/7576553), [Branded query filtering](https://support.google.com/webmasters/answer/17010961)
