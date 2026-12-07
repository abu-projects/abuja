# ABUJA SEO and lead dashboard configuration

**Status** — Configuration prepared. The private report and live data sources require business-account permissions. Google renamed Looker Studio to Data Studio in April 2026. [Data Studio documentation](https://docs.cloud.google.com/data-studio/welcome)

## Connect the data sources

Create a private report named **ABUJA | Swiss SEO and leads** in [Data Studio](https://datastudio.google.com/). Set GA4 reporting timezone to Europe/Zurich if the owner approves that property setting. Keep Search Console's source date semantics and mark exports with dates and timezone. Grant named viewers access under the business account, using viewer credentials where practical. Keep the dashboard free of personally identifying information and restrict low-volume geographic drilldowns. Retain GA4's data-suppression indicators when reconciling against the source. [GA4 data thresholds](https://support.google.com/analytics/answer/9383630)

| Source | Connection and grain |
| --- | --- |
| ABUJA GA4 | Add the verified property via the Google Analytics connector. Use the business website data stream and register event-scoped custom dimensions documented in the [tracking plan](05-analytics-tracking-plan.md). At minimum, use `page_language`, `page_type` and `service_name` where available. [GA4 connector](https://docs.cloud.google.com/data-studio/connect-to-google-analytics) |
| Search Console — Site | Add `sc-domain:abuja.ch` using the Search Console connector and select **Site Impression** and **Web**. Use for property totals and query trends. |
| Search Console — URL | Add the same property with **URL Impression** and **Web**. Use for landing page and language comparisons. Keep the two aggregations in separate charts. [Search Console connector](https://docs.cloud.google.com/data-studio/connect-to-search-console) |
| Bing, page indexing and Core Web Vitals | Store authorised aggregate exports or manual snapshots in separate private Google Sheets tabs. Record `snapshot_date, source, scope, device, metric, value, notes`. For PSI/CrUX include URL or origin, lab/field flag, device, LCP, INP, CLS and `data_status`. Leave unavailable field values null. [PageSpeed Insights data distinctions](https://developers.google.com/speed/docs/insights/v5/about) |
| Business Profile, if active | Export available aggregate profile performance from the verified profile. Store date, views and applicable click/interaction totals separately. Exclude from the report if ineligible or unavailable. |

## Pages and controls

Use a default 30-day range and expose selectable 7, 30 and 90 days. Enable prior-period comparison on compatible charts. Add a calendar-month view comparing complete months, and a prior-year comparison only when both periods have data. Show current data freshness and incomplete days.

| Page | Filters and charts |
| --- | --- |
| Acquisition and inquiries | GA4 scorecards for Sessions, Total users (filtered to Switzerland), Organic Search sessions and Swiss Organic Search sessions. Use Session default channel group for Organic Search. Show all measured `generate_lead` events and those attributed to Organic Search, and the percentage of sessions with a confirmed inquiry. Show `appointment_booked` only after verification is integrated. Give `booking_click`, `whatsapp_click`, `email_click` and `phone_click` separate interaction cards. |
| Google Search | Site Impression scorecards for Clicks, Impressions, CTR and Average Position. Default to Switzerland and offer device and date controls. Show branded and non-branded query trends using the [verified query classification approach](03-google-search-console-setup.md). Use URL Impression to rank landing pages and service pages, with route-derived page language. |
| Swiss market | Use Country = Switzerland for GA4. Break down sessions and confirmed inquiry events by Region and then City only where data is supported. Show service interest as `service_view` with `service_name` and engagement by `page_language`. Suppress small rows and avoid precise location inference. |
| Organic journey | Use a GA4 Funnel Exploration with an Organic Search session segment. Start with organic landing or session start, then `service_view`, then `case_study_view` or a documented service engagement event, then inquiry start or consultation/booking click, and finally `generate_lead` or verified `appointment_booked`. Use indirect succession and provide shorter branches for direct inquiries. Link to the exploration or import an aggregate export into Data Studio. |
| Indexing and field performance | Show submitted and indexed counts from Search Console snapshots and issue counts by reason. Show mobile and desktop p75 LCP, INP and CLS with sample scope and date. Add Bing crawl/search snapshots and Business Profile interactions where supported. |

## Metric implementation

- **Confirmed inquiry events** — use Event count filtered by `eventName = generate_lead`. An inquiry event is measured after an accepted backend response. Reconcile aggregate counts with a separate owner-approved lead source only if available, because GA4 counts cover consented measurement.
- **Organic leads** — apply `Session default channel group = Organic Search` to the same inquiry event metric. Set Country = Switzerland for the primary Swiss organic view.
- **Inquiry session conversion rate** — use the event-specific GA4 `sessionKeyEventRate:generate_lead` when the connector provides it, or publish a private aggregate export using that supported Data API metric. Keep the denominator as sessions with all applicable country/channel filters and show unavailable values as such.
- **Confirmed appointments** — use Event count filtered to `appointment_booked` after a verified integration. Keep missing or unconfigured data visually distinct from zero.
- **Search CTR** — use the native site/URL CTR or total clicks divided by total impressions for each reporting grain. Use native Average Position and avoid averaging already averaged rows. Search Console's query privacy filters can change totals.
- **Landing-language grouping** — use a maintained mapping of canonical URL to page language derived from the route catalogue. Use GA4's `page_language` for engagement events, since visitor language and page language describe different things.

[GA4 field and metric schema](https://developers.google.com/analytics/devguides/reporting/data/v1/api-schema), [Search Console data aggregation](https://support.google.com/webmasters/answer/7042828)

## Launch validation

Compare a completed date range against GA4 and Search Console source reports with identical filters. Verify that no page shows personal data, that absent source coverage stays visible and that no cross-source many-to-many blend multiplies metrics. Keep GA4 sessions, search clicks and lead events in their own reporting grains and use launch dates as annotations.
