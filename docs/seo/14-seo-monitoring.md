# SEO monitoring

The release package runs its artifact SEO validation before ZIP creation. The GitHub Pages workflow runs the Node suite and the production SEO build before generating the noindex preview. The workflow continues to serve the existing preview branch.

Run `npm test`, `npm run check:seo` and `npm run package:hosting`. The HTML check covers titles and descriptions, H1, HTML language, index directives, canonical/hreflang, required social metadata, JSON-LD, missing alt text, sitemaps, robots, internal links and fragments. The telemetry tests cover configuration gates, consent expiry, attribution sanitization and event payload allowlists. Account-specific duplicate or consent checks belong in Google Tag Assistant and real browser network inspection as well.

After an approved deployment, monitor HTTPS status for the homepage, English homepage, sitemap, robots, one route per major template and a rotating service sample. Expect 301 for known aliases and 404 for an unknown route. Alert on bad status, host changes, production noindex, sitemap shrinkage and persistent 5xx. A private staging environment must stay access-controlled. Canonical link mismatches and stale address should trigger release review.

Weekly, review applicable Search Console/Bing reports and compare Swiss non-brand clicks and impressions with the same previous period. Monthly, review real-user Core Web Vitals in Search Console or PageSpeed Insights when sufficient data is present. Check appointment and inquiry definitions with the actual business workflow. See [performance](10-performance-audit.md) and [private reporting](13-reporting-dashboard.md). No monitoring SaaS or external alert was activated.
