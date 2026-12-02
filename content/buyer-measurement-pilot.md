# Buyer measurement pilot — 2026-12-02

## Decision, not volume

First establish measurement before changing copy or increasing content production.
No page has been labelled low-converting based on unavailable GA/GSC data.
The pilot covers the four homepages, four SPC family pages and the three December
2 comparison guides. This is a bounded representative pilot, not whole-site
coverage. Preserve desktop design, navigation and product hierarchy.

## Event definitions

| Event | Meaning | Does not establish |
| --- | --- | --- |
| buyer_page_view | Pilot page viewed; page_type=home/product/guide | Unique visitor or qualified buyer |
| buyer_product_click | Same-site product link clicked | Product page successfully loaded |
| buyer_catalog_section | Catalogue section opened | PDF opened |
| buyer_catalog_open | PDF link clicked | Successful download or reading |
| buyer_contact_click | WhatsApp/email/form entry clicked | Message sent or received |
| inquiry_open / inquiry_start | Form opened / first input | Submission |
| inquiry_submit_attempt | Submission attempted | Acceptance or delivery |
| inquiry_provider_accepted | Existing UI confirmed provider success | Inbox receipt or qualified enquiry |

Use measurement_version=buyer_v1 and source_page/content_language to distinguish
the pilot. Existing GA page_view remains the traffic denominator; do not add
buyer_page_view to it or sum legacy contact events with the new event family.
The existing generate_lead event means form-provider acceptance only; do not
interpret it as a sales-qualified lead. New contact clicks are not key events by
default. No GA property settings have been changed.

No typed values, email addresses, message text, query strings, new storage or new
analytics vendors are introduced by the pilot. It uses the existing gtag setup;
ad blockers or denied consent may suppress measurement. Existing site's overall
consent/privacy implementation is not certified by this release.

## Review protocol

In the existing GA property, verify incoming events before evaluating results.
For regular reports, an authorized GA administrator must register event-scoped
custom dimensions for source_page, target_path, content_language, page_type,
contact_method and measurement_version as needed. This release does not perform
that account configuration or claim that server-side event ingestion is verified.
Use a same-session funnel: landing page → product/catalog intent → contact intent.
Segment by device, landing page, language and country. Do not infer a buyer's
country from article language. Exclude internal testing and compare equivalent
date ranges and acquisition sources.

Sales separately records only aggregate counts: received enquiries, qualified
enquiries and next-step opportunities. A qualified enquiry has an identifiable
product/application need and enough destination/quantity information to progress.
Do not copy customer personal data into analytics or this repository.

After a baseline exists, select ONE sufficiently visited mobile landing page.
Record the hypothesis, one change, primary metric and guardrails before release.
Maintain other page/design conditions. Small samples mean uncertainty, not a
reason to declare a winner after a few clicks. An optional Beta(1,1) prior updated
with successes/failures can describe a conversion rate, but does not establish
causality for an uncontrolled before/after comparison.

Acceptance of this engineering task is tested event emission + live files, not
proven GA ingestion, mailbox delivery or improved sales. Those outcomes remain
separate verification steps requiring authenticated analytics / sales evidence.
