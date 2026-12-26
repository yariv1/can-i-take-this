# Airline medication pages: state 2026-12-25 (session 76)
Stage started, NOT finished. Tools: airExtract.js (cards + sources per page -> .tmp_air.json, URL list), airFetch.sh (fetch each URL, archive fallback, PDF via pypdf -> .tmp_src/air), airCheck.js (numbers on cards vs fetched source text).
Findings so far (82 pages, 173 unique source URLs):
- 25 source fetches under 1,500 chars of text (bot walls, SPA shells): need pane reads. Airlines with unreadable cards: brussels-airlines, air-india, lot-polish, transavia, aeromexico, eurowings, latam, ryanair, air-france, turkish-airlines, arkia, egyptair, el-al, etihad-airways, finnair, japan-airlines, sunexpress, volaris.
- ladder_log entries for 57 pages dated 2026-11-16 are vague ("read: <title>"): need true re-read entries like tobacco.
- Pane-verified 2026-12-25 against the card figures: United (48 hours), SAS (7 days, 48 hours, 150%), Air New Zealand (3-14 days), Philippine Airlines (48 hours), Saudia MEDIF (3 days domestic / 7 days international, in words).
- Open: TAP (72 hours not found on the health-problems page), Virgin Atlantic (source URL now redirects to a help category page), Alaska (HTTP 406 to the pane), Norwegian (Cloudflare challenge in the pane, not bypassed).

## Session 79 update 2026-12-25 (true pane reads, entries logged)
Verified against live pages + true log entries: air-france, ryanair, finnair, etihad-airways, brussels-airlines (now bg/en page), lot-polish, transavia. Turkish Airlines: diabetes/allergy lines gone from live page -> cards changed to "not published". Still to do: sunexpress (Cloudflare, SHGM sources official), air-india, aeromexico, eurowings, latam, arkia, egyptair, el-al, japan-airlines, volaris, + open: tap-air-portugal, virgin-atlantic, alaska-airlines, norwegian; then 57 vague 2026-11-16 entries.

## Session 79 end (2026-12-26): see HANDOFF79.md section 3 for the full method and order. 8 done (air-france, ryanair, finnair, etihad-airways, turkish-airlines, brussels-airlines, lot-polish, transavia); ~74 left.
