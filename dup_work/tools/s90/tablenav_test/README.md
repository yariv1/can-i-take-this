# tablenav full-site test (session 90)
Needs puppeteer-core (in scratchpad node_modules, `npm i puppeteer-core` in a temp folder) and Chrome at C:/Program Files/Google/Chrome/Application/chrome.exe.
1. Edit serve.js root path to the repo root; `node serve.js` (port 8800).
2. Copy pages.json to %TEMP%/pages.json (list of 1063 pages with a table thead; regenerate if pages are added).
3. `TEMP="$TEMP" node test.js 2000 0 5` (limit offset concurrency). Result line: "PAGES n FAILING 0". Details in %TEMP%/results_0.json.
4. Subset: PAGES_FILE=path/sub.json. In Git Bash prefix MSYS_NO_PATHCONV=1 when passing /paths.
Configs: A desktop dark, B desktop baseline (tablenav blocked), C phone 375 touch, D phone baseline, E desktop light, F tablet 768. Run before any change to tablenav.js or table CSS.
