# Analytics and conversion tracking

## Configuration

The site uses full HTML document navigations. One page view is sent per consented document and anchor clicks do not register as new pages. A browser back-forward cache restore retains the document's measurement state and rechecks stored consent. If client-side routing is introduced later, add an explicit route-settled event and test for duplicate views.

Copy `.env.example` to a local build environment file. Use an authorized account to create or open a GA4 property and a web stream for `https://abuja.ch/`. Set Switzerland as the reporting time zone and CHF as the property currency if consistent with the owner’s reporting policy. Choose either direct GA4 or GTM, set the matching public ID, then set `VITE_ANALYTICS_ENABLED=true`. Build again when these values change. Keep debug mode off for production builds. The code also checks the production HTTPS origin and canonical metadata, so local, preview, and alternate hostnames cannot send events.

Disable the GA4 stream’s Enhanced Measurement features before enabling the website integration. The site supplies its own initial page view, scroll, downloads, outbound clicks and form events. Disable Google signals and advertising personalization, keep ad integrations disconnected, and use the property’s shortest approved retention period. Configure email redaction as an additional safeguard and check Google Tag Assistant and DebugView during authorized rollout. [GA4 privacy controls](https://support.google.com/analytics/answer/9019185) · [Avoid personal information in GA4](https://support.google.com/analytics/answer/6366371)

## Event contract

All permitted events carry the canonical page URL, a sanitized referrer, `page_language` and `page_type`. The provider receives no query strings, URL fragments, raw form values, emails, phone numbers, messages or coordinates. Known search-engine referrers retain only their origin so GA4 can attribute organic visits. Other external referrers are suppressed by the application, which may reduce referral attribution. Establish reviewed campaign tagging separately if needed.

| Event | Trigger and additional fields |
| --- | --- |
| `page_view` | First eligible view of a consented document |
| `service_view` | Dedicated service page view, `service_name` |
| `service_click` | Service selector or tagged service link, `service_name` and originating `project_name` on case pages |
| `case_study_view` | Dedicated case study view, `project_name` |
| `portfolio_click` | Live website link or expandable homepage story, `project_name` and `target_type=website` for links |
| `case_study_click` | Internal case link, `project_name`, `target_type=case` |
| `case_demo_click` | Prototype or shop demo, `project_name`, `target_type=demo` |
| `app_beta_click` | TestFlight invitation, `project_name`, `target_type=beta` |
| `contact_form_start` | First consented edit of the inquiry form, `form_id` |
| `quote_click` | A visitor clicks a quote CTA on a service, local or case page, `cta_location` |
| `contact_form_error` | Validation, unavailability or delivery error, `form_id`, `error_type` |
| `generate_lead` | Server confirms a real inquiry was accepted for mail delivery, `form_id` |
| `whatsapp_click` | Click on a link to `wa.me` or `api.whatsapp.com`, with `contact_method` set to `whatsapp` |
| `phone_click` | Telephone link, `contact_method` |
| `email_click` | Email contact link or opening the form’s email draft, `contact_method` |
| `language_switch` | Crawlable language link, `target_language` |
| `external_link_click` | Other external HTTP(S) link, `destination_domain` |
| `faq_open` | User opens a visible FAQ, `faq_number` |
| `scroll_depth` | First reach of 25%, 50%, 75%, or 90% of a scrollable document, `scroll_percentage` |
| `website_calculator_use` | First consented edit to the website calculator on a page. No field data or results. |
| `shop_calculator_use` | First consented edit to the shop calculator on a page. No field data or results. |
| `project_brief_use` | First consented edit to the brief on a page. No draft text. |
| `relaunch_checklist_use` | First consented checkbox change on a page. No step numbers or progress. |
| `file_download` | Explicit download link or recognized public document extension |
| `consent_update` | Consent state is applied locally and to Google Consent Mode. It is excluded from GA4 reporting. |

Use `generate_lead` as the primary GA4 key event when deployment verifies genuine server-delivered inquiries. Count email drafts and WhatsApp clicks as engagement only. A WhatsApp click cannot establish whether the visitor sent a message. Verify delivery at the intended inbox before enabling the server form. The existing public form’s email-draft mode cannot produce a confirmed lead. Use only `generate_lead` for historical comparisons with dates when `contact_form_submit` also fired.

Register event-scoped custom dimensions for the analysis you need, beginning with `page_language`, `page_type`, `service_name`, `project_name`, `target_type`, `contact_method`, `cta_location`, `target_language`, and `error_type`. The number of consented leads in GA4 will differ from the count received by the business.

## Acceptance checks

Validate German and English in Tag Assistant using a separate stream or a controlled debug session. With fresh storage and with Essential only selected, verify no Google tag loads or sends data. Grant consent and confirm one `page_view`. Navigate to a service and case study, open the footer preferences and revoke, and confirm later actions produce no collection requests. Repeat with ad blocking enabled and inspect payloads for tested, controlled query strings and form values. Use an authorized form-only test to confirm live delivery and verify the success event only on a real non-test backend acknowledgement. Separately test a validation failure and an email draft. With consent, verify that a WhatsApp link click sends one `whatsapp_click` and no `external_link_click` or `generate_lead`. Check that the payload omits the destination phone number and any message text.

Local verification covered both destination modes in isolated headless Chrome with intercepted Google and PHP requests. The browser exercised opt-in, persistence and withdrawal, one initial page view, test and failed inquiries, a successful production-like POST, a booking click, redaction and the staging guard. This confirms the application behavior at the provider boundary. Validate actual GA4 receipt and attribution after an account and stream are configured.

## ABUJA production stream

The ABUJA Digitalstudio account and abuja.ch property were created under info@abuja.ch on 6 December 2026. The ABUJA Website stream for https://abuja.ch uses Measurement ID `G-Z9TXQNRNBY`. Enhanced measurement and the optional account data-sharing boxes were turned off. The release worktree uses the direct GA4 transport through its ignored production environment file. The stream reported no data before deployment. Live verification still requires the owner-approved release.

The GA4 Events page confirms `generate_lead` was created as a key event with code and counted per event. `page_language` and `page_type` were verified as event-scoped dimensions. Confirm `service_name` and register remaining dimensions as reporting needs dictate.
