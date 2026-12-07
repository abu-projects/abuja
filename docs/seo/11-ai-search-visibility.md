# AI search visibility

Use the same canonical, indexable HTML that supports conventional search. State the studio name, location at city and canton resolution, nationwide Swiss service coverage and public contact details consistently. On each service page, describe deliverables, practical constraints and workflows in language a buyer can understand. Link services to client-approved case evidence, with a clear distinction between a concept, a demo and a launched result.

When publishing educational content, include the real author, editorial reviewer when relevant, sources for material claims and the date of meaningful revision. Keep structured data aligned with the visible page. Treat chain-of-events diagrams, comparisons, FAQs and concrete checklists as editorial formats that should answer an actual buyer question.

## Crawler policy for owner approval

| Agent or product token | Recommendation |
| --- | --- |
| Googlebot | Allow public indexable content and essential rendering resources for Google Search, including generative Search features. [Google AI search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) |
| Bingbot | Allow public pages and resources. Monitor Bing indexing and AI Performance citations in supported surfaces for the verified domain. [Bing AI Performance](https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/) |
| OAI-SearchBot | Allow public crawl requests for ChatGPT Search discovery. Confirm hosting or firewall rules honour the published crawler ranges when necessary. [OpenAI crawler documentation](https://developers.openai.com/api/docs/bots) |
| PerplexityBot | Allow public pages for Perplexity search. User-initiated requests follow a separate policy. [Perplexity crawler documentation](https://docs.perplexity.ai/docs/resources/perplexity-crawlers) |
| GPTBot | Ask the owner whether to opt out of potential foundation-model training. This setting can be managed independently of OAI-SearchBot. [OpenAI crawler documentation](https://developers.openai.com/api/docs/bots) |
| Google-Extended | Ask the owner whether to opt out of eligible Gemini training and grounding. Review the tradeoff for non-Search Gemini services separately from Google Search. [Google-Extended scope](https://developers.google.com/crawling/docs/google-extended) |

The general public crawler policy supports discovery. Obtain the owner's decision before tightening training-specific rules or applying vendor-specific preview directives. Protect preview deployments with authentication and keep private data out of public files and images.

The existing `llms.txt` can be maintained as a short index of current public content if it has an owner. Verify links, brand and privacy on every update. Google documents that it does not use the file for its Search generative features. [Google on AI markup and llms.txt](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)

## Measurement

- Use the Search Console Generative AI performance report when available for the verified property. Google rolled it out globally and the report can remain hidden until the property has enough impressions. Track cited pages or traffic separately in Bing AI Performance where supported. Label the platform, dates, dimensions and data availability. [Google Generative AI performance report](https://support.google.com/webmasters/answer/16984139), [Bing AI Performance](https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/)
- Keep a small monthly Swiss German and English query sample for service discovery and brand accuracy. Record the date, language, query, assistant and linked URL. Compare examples over time and investigate crawler errors, stale pages or misleading facts with source evidence.
- Label reported AI referrals separately from citations. Use consented traffic for web analytics and keep totals specific to each platform. Inclusion depends on the platform's selection and coverage.
