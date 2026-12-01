# Website growth measurement plan

Pilot: https://gongolatechlab.github.io/gongola-ict-hub-site/
Product: https://gongolaictbot.vercel.app/terminal

## Activation checklist
1. Confirm live public homepage returns HTTP 200 and matches main.
2. Register the exact URL-prefix property in Search Console. Add the owner-provided HTML meta tag to the homepage head, deploy, verify, and submit sitemap.xml.
3. Create or reuse an owner-controlled GA4 property and web stream. Review privacy disclosures, consent requirements, retention and access before enabling tags. Never send account identifiers, trading records, personal data, sensitive URL parameters or form contents to analytics.
4. Configure the same measurement ID across approved public/product pages only if cross-domain measurement is required. Configure domains in GA4 and verify that the destination preserves the linker parameter. Exclude sensitive authenticated areas unless reviewed.
5. Validate page views and approved click events using GA4 DebugView/Realtime. Suggested events: terminal_open_click, intelligence_open_click, journal_open_click, community_open_click. These are intent signals, not completed signups or enquiries. Track completed outcomes only after the product confirms them and privacy review permits it.
6. Record a dated mobile/desktop PageSpeed Insights baseline and check public links. On a GitHub Pages project site, robots.txt applies at the host root; do not assume a project-subdirectory robots.txt controls crawling.
7. Export Search Console performance/indexing and GA4 acquisition, engagement and key events monthly. Keep raw metrics, time ranges, change logs and access records in an owner-controlled private workspace, not in this public repository.
8. Compare completed months with comparable data. Label missing data, partial periods and estimates. Never infer causation from before/after changes alone.

## Editorial policy
Prioritize accurate educational content about ICT concepts, trading journals, risk management and the platform's documented features. Avoid promises of profitability, guaranteed signals or rankings. Use human review before publishing.

## Status
SEO source changes staged. Search Console verification, GA4 activation, live deployment checks and actual performance baselines are pending. No credentials or analytics data belong in this repository.
