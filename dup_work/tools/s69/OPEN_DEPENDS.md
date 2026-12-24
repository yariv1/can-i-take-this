# Open Depends pages (rewritten 2026-12-24, 32 pages, 20 countries)
Regenerate: `node dup_work/tools/s69/list.js | tail -1`. Each has step 1 + step 2 attempts logged in ladder_log.json (.other); all still show the global/generic card.

dominican-republic:cbd-oil | ethiopia:cbd-oil | israel:cbd-oil+tramadol | jamaica:cbd-oil | jordan:cbd-oil | kenya:cbd-oil+sudafed+tramadol | kuwait:cbd-oil | netherlands:cbd-oil+sudafed | oman:cbd-oil | saudi-arabia:cbd-oil | seychelles:cbd-oil+sudafed+tramadol | bulgaria:sudafed+tramadol | costa-rica:sudafed+tramadol | cyprus:sudafed | indonesia:sudafed+tramadol | malta:sudafed | morocco:sudafed+tramadol | peru:sudafed+tramadol | romania:sudafed+tramadol | belgium:tramadol

## Leads for these (not yet turned into cards)
- Israel (CBD+Tramadol): gov.il/en/pages/carrying-medication and /drugs-personal-import - plain fetch empty; browser pane worked on gov.il earlier (navigate + get_page_text). Do this FIRST.
- Indonesia (Sudafed+Tramadol): official Bali customs page bcngurahrai.beacukai.go.id/?p=1316 (declare personal medicine, carry prescription) - read it, build official card.
- Bulgaria: customs.bg FAQ "Can foreign citizens import medicines containing narcotic substances" (timed out in pane+curl; try Wayback `https://web.archive.org/web/2025/<url>`). mfa.bg PDF read: only Bulgarians leaving (Art. 59 CNSPA 30 days; Schengen Art. 75 certificate 30 days) - usable ONLY as an honest Schengen Art. 75 note if worded as such.
- Morocco: ADII customs sworn statement (douane.gov.ma) + en.bladi.net article 112232 "Morocco allows personal medication import" (newspaper = unofficial); read both.
- Costa Rica: nacion.com customs list article (host already in THIRD_PARTY) - read for medicines line.
- Kuwait CBD: Arab Times resolution 302/2025 (already used for Sudafed card). Saudi/Oman/Jordan/Dominican/Jamaica/Ethiopia CBD: UK FCDO/Canada advice APIs (see below) as step-2 unofficial like add62/add63.
- Netherlands: Houthoff/blenheim factsheet for CBD; Sudafed register geneesmiddeleninformatiebank.nl.
- Belgium tramadol: AFMPS annex IV PDFs; Malta Sudafed: medicinesauthority.gov.mt; Cyprus Sudafed: Pharmaceutical Services (browser pane); Peru: DIGEMID; Romania: nomenclator.anm.ro / Schengen Art. 75 via Wayback.
- UK FCDO bulk trick (used add61/62): `https://www.gov.uk/api/content/foreign-travel-advice/<country>/<entry-requirements|health>`, parse details.parts[].body, label "Unofficial: UK FCDO travel advice". Canada trick (add63): travel.gc.ca advice.
