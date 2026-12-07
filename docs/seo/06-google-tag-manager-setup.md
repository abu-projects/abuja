# Google Tag Manager

GTM is optional. Use a single web container and configure one GA4 destination. Leave `VITE_GA4_MEASUREMENT_ID` empty in the site build when selecting `VITE_GTM_CONTAINER_ID`. No container ID, property ID or publishing credentials are included.

1. In an authorized Google Tag Manager account, create or open the ABUJA Web container. Check its existing tags and triggers before changes.
2. Add a Google tag with the real GA4 measurement ID. Set `send_page_view`, `allow_google_signals`, and `allow_ad_personalization_signals` to `false`. Run the Google tag on Initialization and require additional `analytics_storage` consent. The site queues denied defaults and a grant before introducing the container script. Keep the GA4 stream’s Enhanced Measurement disabled. 
3. Add data layer variables for `abuja.event_name` and for the properties documented in the [tracking plan](05-analytics-tracking-plan.md). Include `abuja.page_location`, `abuja.page_referrer`, `abuja.page_language`, and `abuja.page_type`. Use the website-supplied sanitized page values in the GA4 Event tag. For the Google tag's initialization settings, map `page_location` and `page_referrer` from `abuja_page.page_location` and `abuja_page.page_referrer`, which exist before the bootstrap event. Avoid GTM built-in Page URL and Referrer variables for this container.
4. Add a GA4 Event tag with the same Google destination and an event name from `abuja.event_name`. Use a Custom Event trigger with the explicit regular expression below. Require `analytics_storage`. Add the corresponding event parameters from the data layer variables. The site clears the previous `abuja` object before each event, so a missing optional value cannot inherit a previous event’s data.
5. Enable the site GTM configuration in an approved production build. Use Tag Assistant to inspect consent defaults and updates, tag sequencing, payload redaction and that exactly one initial page view is delivered. For a dedicated test build, `abuja.debug_mode` maps to the GA4 `debug_mode` event parameter. Exclude debug traffic from production reporting if the owner approves the data filter.
6. Save the GTM container version and record its own verification and rollback plan. Publish after authorization. To disable distribution, switch off site analytics and rebuild. If temporarily rolling back a container, retain the consent gating and omit GA4 auto page views.

```text
^abuja_(page_view|service_view|service_click|case_study_view|portfolio_click|contact_form_start|contact_form_submit|contact_form_error|generate_lead|consultation_click|booking_click|whatsapp_click|phone_click|email_click|language_switch|external_link_click|faq_open|scroll_depth|file_download)$
```

Keep Google Ads, Microsoft Advertising, LinkedIn, Meta, and other marketing tags inactive. These require a reviewed consent category, permitted data mapping and a separate owner decision. Test with all non-analytics Google Consent Mode fields denied. [Google consent mode implementation](https://developers.google.com/tag-platform/security/guides/consent) · [Tag platform privacy controls](https://developers.google.com/tag-platform/security/guides/privacy)
