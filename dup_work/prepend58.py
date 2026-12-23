import re
R = 'C:/Users/yariv/Utility Website/can-i-take-this/'
M = 'C:/Users/yariv/.claude/projects/C--Users-yariv-Utility-Website-can-i-take-this/memory/project_blog_roadmap.md'
blk = open(R + '.tmp_handoff58.md', encoding='utf8', newline='').read().replace('\r\n', '\n')

m = open(M, encoding='utf8', newline='').read().replace('\r\n', '\n')
i = m.index('## SESSION 57 HANDOFF')
head = m[:i]
head = re.sub(r'description: ".*?"\n', 'description: "SESSION 58 HANDOFF (2026-11-22). READ FIRST. main=fc94e0b1c deployed; local undeployed: 12 vaping national sections + China Southern card fix; vaping group 57% vs 52%; next = continue worst-first vaping pages via ladder 1/2a/2b; deploy only on his word; no hooks; zero narration."\n', head, count=1)
open(M, 'w', encoding='utf8', newline='').write(head + blk + m[i:].replace('## SESSION 57 HANDOFF (2026-11-19, end of session 56) — READ THIS FIRST, OVERRIDES EVERYTHING BELOW', '## SESSION 57 HANDOFF (2026-11-19, superseded by session 58 block above; method and facts still valid)', 1))

B = R + 'BLOG_ROADMAP.md'
b = open(B, encoding='utf8', newline='').read()
nl = '\r\n' if '\r\n' in b else '\n'
b = b.replace('\r\n', '\n')
short = '''# SESSION 58 HANDOFF (2026-11-22, end of session 57) - READ FIRST

- First reply: one line of rules read (worst pages first, source ladder official -> 2a -> 2b -> global, no noindex ever, never raise limits, deploy only on his word, no hooks, zero narration) + 3 Synced bullets, no question; then continue the stream at once.
- State: main (origin) = fc94e0b1c deployed. LOCAL UNCOMMITTED on s33-integrate: China Southern power-bank card fix; 12 national vaping sections (SK CY GR IL DK MV FI LB KW CN ID MT, dup_work/cv_batch4-7.py); audit_country_cat_sources OK_SAME extended; vape_extra.json, ladder_log.json. Not deployed.
- Numbers: country vaping 57% vs limit 52% (approved exception); gate 38/39 (only vaping); ladder_queue 0; 2284 pages.
- Stream: next worst vaping pages (Bulgaria 74, Bahrain, Romania, Nigeria, Philippines, Italy, then Cuba, Lithuania, Morocco, South Africa ...) re-ranked with node dup_work/cv_rank.js; ladder mandatory; template dup_work/cv_batch7.py.
- Then: deploy only on his word (DEPLOY_FLOW.md, update_rates.js, ALLOW_MASS_SEO confirmation); daily GSC ~10 (section A ~275 left) and Bing 100.
- Full detail: memory project_blog_roadmap.md (SESSION 58 block).

'''
open(B, 'w', encoding='utf8', newline='').write((short + b).replace('\n', nl))
