# Airline medication pages: state 2026-12-25 (session 76)
Stage started, NOT finished. Tools: airExtract.js (cards + sources per page -> .tmp_air.json, URL list), airFetch.sh (fetch each URL, archive fallback, PDF via pypdf -> .tmp_src/air), airCheck.js (numbers on cards vs fetched source text).
Findings so far (82 pages, 173 unique source URLs):
- 25 source fetches under 1,500 chars of text (bot walls, SPA shells): need pane reads. Airlines with unreadable cards: brussels-airlines, air-india, lot-polish, transavia, aeromexico, eurowings, latam, ryanair, air-france, turkish-airlines, arkia, egyptair, el-al, etihad-airways, finnair, japan-airlines, sunexpress, volaris.
- ladder_log entries for 57 pages dated 2026-11-16 are vague ("read: <title>"): need true re-read entries like tobacco.
- Pane-verified 2026-12-25 against the card figures: United (48 hours), SAS (7 days, 48 hours, 150%), Air New Zealand (3-14 days), Philippine Airlines (48 hours), Saudia MEDIF (3 days domestic / 7 days international, in words).
- Open: TAP (72 hours not found on the health-problems page), Virgin Atlantic (source URL now redirects to a help category page), Alaska (HTTP 406 to the pane), Norwegian (Cloudflare challenge in the pane, not bypassed).
