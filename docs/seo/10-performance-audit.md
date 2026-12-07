# Performance and accessibility measurements

Lighthouse 13 on 6 December 2026. Individual snapshots are lab runs. The baseline used the live Apache host and the updated build used a local server. Server and network differences affect scores and paint times. Transferred resource size is the most directly comparable result here.

| Page and run | Performance | Accessibility | SEO | LCP | TBT | CLS | Transfer |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Live German homepage, mobile | 97 | 97 | 100 | 1.8 s | 190 ms | 0 | 1,084 KiB |
| Live German homepage, desktop | 94 | 97 | 100 | 1.1 s | 0 ms | 0 | 1,084 KiB |
| Local German homepage, mobile after contrast fix | 100 | 100 | 100 | 0.9 s | 90 ms | 0 | 561 KiB |
| Local German homepage, desktop before final contrast fix | 100 | 97 | 100 | 0.5 s | 10 ms | 0 | 561 KiB |
| Local web design page, mobile | 95 | 100 | 100 | 0.9 s | 250 ms | 0.053 | 79 KiB |

The phone frame now uses two WebP sizes instead of the original 533 KiB PNG. The 480w source is about 8 KiB and the 768w source is about 15 KiB. Hero image dimensions are explicit. New pages use the existing font system and omit the homepage animation bundle. The homepage preserves its motion and remains readable with reduced motion enabled. The final mobile audit passed the observed contrast checks after lifting the minimum animation opacity and giving the new service link sufficient contrast.

Lighthouse CI ran twice each on the German and English homepage, web design page and an English case study. Accessibility and SEO assertion gates passed. Homepage LCP exceeded the 2.5 s warning threshold in the CI harness. The CI run uses the pinned Lighthouse CI release and can differ from the standalone reports. Lighthouse CI skips its robots audit because it flags the Agent Readiness `Content-Signal` extension. The release script separately validates the core robots directives and sitemap.

Field LCP, INP and CLS at the 75th percentile remain unverified. The lab TBT values are diagnostic proxies. After approved deployment, re-run mobile and desktop against the same production host and review Search Console Core Web Vitals and PageSpeed Insights field data as it becomes available. [Google Web Vitals](https://web.dev/articles/vitals)
