# Validation and release evidence

Run from the ABUJA worktree using Node 22.

```sh
npm test
npm run check:seo
npm run package:hosting
unzip -t .local-checks/abuja-all-inkl.zip
```

The artifact validator checks 40 bilingual pages, 36 sitemap URLs, unique metadata, alternate targets, schema and local links. PHP lint is separate because the hosting ZIP uses email draft mode. Configured server delivery requires a permitted sender and authorised test to the company mailbox.

## Browser and search platform checks

- Isolated Chrome runs with intercepted Google and server responses exercised GA4 and GTM consent, rejection, withdrawal, initial page-view deduplication, redaction, inquiry classification and booking-intent separation.
- Test production HTTPS redirects, both languages, priority routes, privacy, form validation, link destinations and a missing URL. Confirm the hidden address is absent from HTML, alternative representations, schema and auxiliary resources. Purge old copies before requesting recrawls.
- Use Google Rich Results Test on deployed pages or pasted public HTML, and Schema.org Validator for the full graph. The build checks syntax, references and expected semantics. Eligibility for Google search features depends on the platform and content.
- Test keyboard-only navigation and motion preferences on both homepages, case pages, a service page and the consent controls. Lighthouse is an automated sample. A manual WCAG 2.2 AA audit is pending.
- Use Tag Assistant and GA4 DebugView with the approved real stream. Verify one page_view per navigation, no tag requests before consent, no personal data, and only a confirmed production mail submission as generate_lead. See [Analytics plan](05-analytics-tracking-plan.md).
