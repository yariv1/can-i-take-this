# SESSION 91 HANDOFF (written end of session 90, 2027-01-01) - READ FIRST, OVERRIDES SESSION 89/90 NEXT-STEPS

## PLAIN SUMMARY FOR THE USER
- DONE and LIVE (deployed 2027-01-01, origin main = 5c167f5f82, Pages build success, live URLs 200, IndexNow 200 for 10 URLs):
  1. GLOBAL TABLE UX: new shared script `tablenav.js` (DS section 8.11 "Tables: sticky header + scroll arrows"). Every table with a thead (1063 pages) gets: pinned copy of the header while scrolling a long table (fixed clone `.tn-fh`), chevron arrows in the SAME style as the tab-row arrows on that header when the table overflows sideways (hover on desktop, always visible on touch), swipe works anywhere on the table on mobile, arrows 3px shorter than the header so they do not cover the divider. Long table + filter + typeahead stay exactly as before (user rejected a bounded-height box). Uses the design-system scrollbar only. Guards: `audit_tablenav.js`, `audit_inline_js.js` (parses every inline script of every built page). QA gate = 44 guards PASS.
  2. FULL-SITE TEST: all 1063 table pages x 6 setups (desktop dark, desktop light, tablet 768, phone 375 touch, plus 2 baselines without the script) = 0 failures. Harness saved in repo: `dup_work/tools/s90/tablenav_test/` (README inside). Rerun before any change to tablenav.js or table CSS.
  3. LIVE BUG FIXED: ounces calculator (/blog/how-many-ounces-can-you-bring-on-a-plane-2026/) was broken on the live site (build `decorateIcons()` injected double-quoted markup into inline JS). Now scripts are skipped by decorateIcons; live page has 0 inline script errors.
  4. Power-bank article (/blog/power-bank-rules-by-airline-2026/) refreshed for 1 Jan 2027: reads as IN FORCE ("Since 1 January 2027", "Updated 1 Jan 2027", SIA/Qantas/Virgin Australia re-read 1 Jan 2027, others 29 Dec 2026, rest Oct 2026; meta description updated). This was step 2 of the old plan: DONE AND DEPLOYED (not local-only any more).
  5. Exchange rates refreshed (rates.json committed).
- NOT tested (tell the user plainly, do not claim done): a REAL phone (touch swipe from any cell, always-visible arrows), real mouse hover, Firefox/Safari. Only 16 tables site-wide overflow sideways (1 desktop: power-bank table; 15 phone). Harness blocks external fonts/images.
- Known pre-existing, unfixed: duty-free alcohol article mobile card list ~20px wider than its box (scrollWidth 357 vs clientWidth 337).
- STILL OPEN from before (user-side): FlyerTalk link edit in the main power-bank reply (it is now AFTER 1 Jan: use "took effect on 1 Jan", see section 0b); r/travel post only if the user writes it himself; journalist pitch has NO recipients yet.
- NOT important now: declare tab, AdSense, title changes elsewhere, bag-fit (all 82 done), link outreach emails, Quora, scheduled promotion agent (user said "drop it for now"), monitoring Frontier/TripAdvisor threads automatically.

## 0. FIRST REPLY OF THE NEXT SESSION
One rules line + 3 Synced bullets, NO question, NO option menu, then START WORKING (section 4). First tool call = mcp__ccd_turn__update_plan in the same message as the first real tool call. ZERO narration between tool calls (user shouted about it in session 90: "stop violating the no narration rule!!!"). Final answers SHORT, ACTION FORMAT (1. exact link 2. exact paste-ready text inline 3. what to click).

Rules line: "I read: short, precise, effective; actions as '1. do this' with the link and the text to paste; zero narration; no questions or option menus; never invent numbers; I never write text meant to pass as human where a forum bans AI; research best practice BEFORE building UI and use the design system only; test everything 100% before saying ready; nothing deployed until you say 'deploy'; no hooks."

Synced bullets:
1. Live since 1 Jan 2027: global sticky table header + scroll arrows on all 1063 table pages (tested 0 failures), ounces calculator fix, power-bank article reading as in force; commit 5c167f5f82.
2. Not yet checked by a real phone or Firefox/Safari; FlyerTalk link edit still pending on your side; no reporters found yet.
3. Now: FlyerTalk edit text, then 5 reporters, then the promotion plan.

## 0b. FIRST ACTION: FLYERTALK EDIT (my tools cannot open flyertalk.com: Cloudflare bot page; do not retry/bypass)
1. Open https://www.flyertalk.com/forum/travel-technology/2197966-power-bank-rules-regulations-inflight.html , last page, find your reply.
2. Click Edit, add as last lines:
Update 1 Jan: the 100 Wh cap took effect today at SIA, Scoot, Qantas, Virgin Australia and JAL.
I keep a table of 35 airlines with each airline's own source link: https://canitakethis.co/blog/power-bank-rules-by-airline-2026/
3. Save. If "not allowed to post URLs": click Reply and paste the same two lines; if also blocked, wait a few hours.
(He may have done it already; do not ask. If he says so, skip.)

## 1. REPO / DEPLOY STATE
- Branch s33-integrate, local HEAD = origin/main = 5c167f5f82 ("Table script include and date stamp on 8 data pages rebuilt after rebase"), before it 6f64b3dae1 rates, 0100686300 the table commit. The handoff commit made at the end of session 90 (docs + harness, in repo) is LOCAL ONLY, not pushed: do not push without the word "deploy".
- Uncommitted, NEVER commit: sitemap.xml (build side effect), `.tmp_*`, `.claude/`, dup_work/mockups/MOCKUP_bag_fit_checker_lufthansa*.html, dup_work/tools/s69/r/, HANDOFF86B.md (untracked, harmless). A git stash "pre-deploy build side effects" exists (stash@{0}), superseded, can be dropped.
- Build side effects reappear after every `node build.js` (sitemap.xml, 8 data pages). `git status` showing ~2500 modified pages after a build = expected when a template include changes.
- Deploy routine (ONLY on the word "deploy"): `node dup_work/tools/s69/seoScopeVsLive.js`, `node audit_seo_change_scope.js` (limit 40), `node update_rates.js` (commit rates.json), stash build side effects, `git pull --rebase origin main` (origin gets automatic "Refresh travel advisories data" commits, ~26 in a day), `node build.js`, commit the rebuilt data pages, `node qa_gate.js`, `git push origin HEAD:main`, `gh run list` until success, curl live URLs 200, `node indexnow.js` (takes changed index.html of last commit). `git add` with >2000 files: use `git add --pathspec-from-file=FILE` (command line too long otherwise). Commit messages end with `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>`.
- Local preview: `python -m http.server 8765` in repo root (or harness `node dup_work/tools/s90/tablenav_test/serve.js` on 8800).

## 2. HOW tablenav.js WORKS (so nothing is re-researched)
- Loaded via `<script src="/tablenav.js" defer>` next to `track.js` in 6 template includes in build.js. Auto-attaches to every `<table>` with a `<thead>`, skips tables inside `.tn-fh`, skips tables whose header height is 0 (phone stacked-card layouts < 700px).
- Fixed clone of the header shown when the real header scrolls off the top; translated by -scrollLeft; `copyStyles()` copies computed styles (clone sits outside the wrapper so wrapper-scoped CSS does not apply); `sync()` + ResizeObserver keep cell widths equal using `getBoundingClientRect().width` (fractional; rounded widths wrapped text); MutationObserver on data-theme/class repaints on theme change.
- Arrow layer `.tn-al` with `.tn-ar.l/.r` (buttons), pointer-events none except buttons, click scrolls 70% of visible width, shown only if overflow > 4px, hover-only on desktop, always under `(hover:none)`.
- SVG built with String.fromCharCode(39) quotes because the script text lives in a static file (no build escaping issue) but the old article copy broke on escaping: do not re-inline it in build.js.
- Guard `audit_tablenav.js` fails if an include is missing or old `pbx-fh|pbx-al|pbx-top` copy returns in build.js.

## 3. USER RULES LEARNED IN SESSION 90 (also in memory feedback_session90_orders.md)
- NEVER ship a default/white scrollbar; DS scrollbar only (scrollbar_css.js, DS 8.10). NEVER place controls above a table he did not ask for. Research best practices properly BEFORE building UI (NN/g, Stanford, Morningstar read this session), then build.
- Keep the long table + filter + typeahead; do not replace a designed UX (he said "rollback" twice when I did). Reuse existing components (tab-row arrows `.tabs-arrow`), do not invent new look.
- Mobile: swipe sideways anywhere on the table.
- "Global change in the design system": shared script + DS section + audit guard, not per-article CSS.
- "Test everything 100% before deploying, go over all pages": use the full-site harness, report counts + bugs found + what was NOT tested.
- Forum promotion: only threads with a last post within 5 days count; he does the posting himself; scheduled scanning agent was offered and dropped ("drop it for now"). Promotion must cover ALL site topics, not only power banks.
- Deploy only on the word "deploy" (he said it after the commit; done).

## 4. NEXT STEPS IN ORDER (start right after the Synced bullets, do not ask)
1. FlyerTalk edit text (section 0b) in ACTION FORMAT.
2. Reporter search (WebSearch): 5 reporters who covered American/Southwest/Lufthansa/Emirates power-bank changes in 2025-2026; name, outlet, contact page/link, one pitch-variant line each (pitch text is in PROMOTION_PACK_2026-12-29.md section E; paste the text itself). Counts in the pitch come from our table (23 of 35 ban use, 4 allow one bank, 5 airlines confirm the 100 Wh cap from 1 Jan 2027).
3. Google Search Console: request indexing for /blog/power-bank-rules-by-airline-2026/ and /blog/how-many-ounces-can-you-bring-on-a-plane-2026/ (changed 1 Jan; GSC 10/day, Chrome top bar (600,25), Request indexing ~(1198,295), dismiss ~(962,445), max 3 URLs per browser_batch). Bing/IndexNow already done for them.
4. Promotion plan beyond power banks (all site topics: baggage fees, bag-fit checker, declare tab, customs, medication): the pillars are in memory session88 handoff; next deliverables: weekly 20-question AI-assistant citation test, TripAdvisor/FlyerTalk thread scan (user pastes when Reddit/Cloudflare blocks), videos/pins text ready in the pack.
5. Only if the user reports a table problem on his phone: reproduce in the harness (phone config C), fix in tablenav.js only, rerun the full harness, qa_gate, deploy only on "deploy".
6. Check the user's easyJet TripAdvisor post (#40) was not removed (open in the browser pane, TripAdvisor works for my tools).

## 5. UNTESTED / HONEST LIMITS (report if asked, never claim otherwise)
Real touch device, real mouse hover, Firefox, Safari, production fonts/images (harness blocks external requests). The duty-free alcohol mobile overflow is pre-existing.
