> **UPDATE 2026-12-28:** only the 85 COUNTRY pages were built and deployed (commit a1533b8ed2). The AIRLINE pages are HELD (duplicate share 54% > 40% limit, `AIRLINE_DECLARE=false` in build.js). Everything below about airline pages is NOT live and not approved to build. Tab label is "What to declare" (first tab on country pages).

# Declare tab: rollout plan (written session 85, awaiting written approval)

Tab name and position decided session 85: "What to declare"; country = first tab, airline = after Baggage fees.

Approved looks: MOCKUP_declare_table_argentina.html (country), MOCKUP_declare_airline_lufthansa.html (airline).

## What gets built
1. **declare_data.js** (new): one row set per country, built from the existing country pages (cash, alcohol, tobacco, food, plants, medication, vapes, pets). No new research. Rows keep the wording rules: "On arrival in <Country>" / "Before you fly", never "border", "Check with <country> customs" where a page does not say when. Both page types read this one file, so they never disagree.
2. **New pages** (about 167): `/country/<x>/declare/` for 84 countries (EU master excluded: it has no overview) and `/airline/<x>/declare/` for 82 airlines. Airline page = the airline's own rules table + country typeahead (same `.tinput/.suggest/.sug/.tclear` component, arrow keys, aria) + the country table after a pick. Chosen country is remembered per tab (sessionStorage), prefilled on the next airline page.
3. **Tab bar** (build.js, country tab list near line 349, `airTabs` line 566): Tab label **"What to declare"** (not "Declare": it reads like an order). Country: first tab. Airline: after "Baggage fees" (before Liquids).
4. **Guards**: audit that every Declare row links to an existing page; audit that no row says "border"; audit that airline rules rows match the airline's own pages.

## What changes on existing pages
- About 1,560 existing pages get one extra tab link in the tab bar (country 515, food 85, pets 85, medication 85, airline 791). Nothing else on them changes: titles, descriptions, canonicals, text untouched.
- Fix on the live Argentina plants card: "At the border" wording.

## Not changed
Titles, descriptions, canonicals, noindex state, existing URLs.

## Risk
- Internal links from about 1,560 pages to 166 new pages (sitemap + internal links; no removal of anything).
- Google impressions already fell after 25 Nov: this adds pages, it does not rewrite existing text.

## Order
1. Build data file + generator, build locally.
2. Run qa_gate.js, audit_seo_change_scope.js (expect 0 SEO fields changed, about 167 new URLs, about 1,560 tab-bar edits).
3. Preview on localhost (citt-preview, port 5055), user reviews Argentina + Germany + Lufthansa + Ryanair.
4. Wait for the word "deploy". Then GSC/Bing/IndexNow for the 166 new URLs.

## Needs the user's written approval
Build the Declare tab as described (about 167 new pages, tab link added to about 1,560 existing pages).
