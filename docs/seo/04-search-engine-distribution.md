# Search engine distribution

## Microsoft Bing

1. Sign in to [Bing Webmaster Tools](https://www.bing.com/webmasters/) using a business-controlled account. Review existing properties for `https://abuja.ch/`.
2. Import the verified Google Search Console property if the owner permits connecting the two accounts. Otherwise add the URL and use a verification method Bing offers, such as DNS or a hosted verification file. Keep account-specific values out of committed examples.
3. After the authorised release, open **Sitemaps** and submit `https://abuja.ch/sitemap.xml`. Check processing status and discovered URLs.
4. Inspect the German and English homepages and representative service and project URLs in **URL Inspection** and **Live URL**. Use **Site Explorer** for crawl errors, **Site Scan** for recurring SEO issues and **Search Performance** for traffic trends. Compare Swiss filters where supported and label each report’s source.

[Bing webmaster diagnostics](https://www.bing.com/webmasters/help/webmaster-support-24ab5ebf), [Bing sitemaps](https://www2.bing.com/webmasters/help/sitemaps-3b5cf6ed)

## Optional IndexNow activation

**Status** — An opt-in production-only helper is included. A release operator controls the key file and submissions.

1. Generate a random hex key and retain it as `INDEXNOW_KEY` in the release environment for reuse. The protocol requires publishing a UTF-8 verification file at an address derived from the key. Treat it as a verification identifier and keep it out of committed examples and logs.
2. Run `node scripts/indexnow.mjs --write-key <site-root>` against a writable directory where release files are assembled. Copy the resulting `<key>.txt` to the top level of the authorised release package or upload it separately to the same production document root as `robots.txt`. Include the file in future deployments until explicitly rotating the key. If using a freshly generated ALL-INKL ZIP, add the file after the packaging script runs and check the listing before upload.
3. After deploying and confirming the exact live content, record the added, materially updated and removed canonical page paths in the release notes. Use `node scripts/indexnow.mjs --preview <path...>` to review the deduplicated list. The helper accepts lower-case directory paths ending in a slash and existing-style `.html` paths, including removed pages. Use the sitemap for regular discovery.
4. Run `node scripts/indexnow.mjs --submit <path...>` with the confirmed paths and the same key. The script checks the key at the live root before sending the batch. The command is manual and the package build and CI do not call it.
5. HTTP 200 records receipt and 202 records pending verification. Inspect 403 for the key and its URL, 422 for host/URL scope, and 429 for rate limiting. Check IndexNow activity in Bing Webmaster Tools. Search engines assess crawl and index eligibility independently.

[IndexNow submission and key protocol](https://www.indexnow.org/documentation), [Bing submission options](https://www.bing.com/webmasters/help/URL-Submission-62f2860b)

## Discovery beyond Google and Bing

| Surface | Action |
| --- | --- |
| DuckDuckGo | Keep the site independently crawlable and track discovery after Bing indexing. DuckDuckGo has its own crawler and sources traditional links largely from Bing. [DuckDuckGo sources](https://duckduckgo.com/duckduckgo-help-pages/results/sources) |
| Yahoo Search | Focus on Bing indexing and verify a small sample in the target language. [Yahoo Search ranking sources](https://en-maktoob.help.yahoo.com/kb/SLN35619.html) |
| Ecosia | Maintain both Google and Bing. Inspect the provider shown on the specific result. Ecosia also lists EUSP among its provider options. [Ecosia provider details](https://support.ecosia.org/article/579-search-results-providers) |
| Brave Search | Maintain direct crawlability and relevant published references. Brave operates its own index. Its documented re-fetch and removal workflow is for affected URLs. [Brave crawler](https://safe.search.brave.com/help/brave-search-crawler) |
| Apple Business, formerly Business Connect | Consider an owner-managed brand profile. Confirm which placements are available to ABUJA in Switzerland and review location eligibility and address visibility before adding a Maps location. [Apple Business](https://www.apple.com/newsroom/2026/03/introducing-apple-business-a-new-all-in-one-platform-for-businesses-of-all-sizes/) |
| Swiss listings | Review the address visibility gate before registering. See [Local SEO and business listings](08-local-seo-and-business-listings.md). |
