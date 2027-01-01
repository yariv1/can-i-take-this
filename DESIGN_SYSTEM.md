# canitakethis.co — DESIGN SYSTEM (Single Source of Truth)

> **Rule zero:** This file is authoritative. Before changing any color, size, weight, radius,
> spacing, or hover behavior, check it here first. After any approved change, update this file
> in the same session. Values below are extracted from the real `build.js` — not invented.
> If code and this doc ever disagree, that is a bug to be reconciled, not ignored.

> **Golden rule for every color:** every color has a **dark** value and a **light** value.
> Never hardcode a single hex where a theme pair is needed — use a CSS variable so light mode
> resolves automatically. Hardcoded hexes are only acceptable when the value is intentionally
> identical in both themes (and that intent must be noted here).

---

## 0. Theme mechanism

- Theme is set on `<html data-theme="dark|light">`, persisted in `localStorage['citt-theme']`, default `dark`.
- Dark tokens live in `:root,[data-theme="dark"]{…}`. Light overrides in `[data-theme="light"]{…}`.
- **These token blocks are duplicated inside every shell** (`shell`, `airShell`, `countryShell`,
  `airPlaneShell`, `guideShell`, `tShell`). A token change must be applied to **every shell that
  defines it**, or themes drift between page types. Not all shells define all tokens (see §1).

---

## 1. Color tokens (dark / light)

Canonical values. A blank light cell means the token isn't redefined in light mode (inherits dark — audit before relying on it).

| Token | Dark | Light | Meaning / usage |
|---|---|---|---|
| `--bg` | `#0E1428` | `#ECEAE1` | Page background base |
| `--glow` | `#1A2542` | `#FFFFFF` | Radial glow at top of page |
| `--surface` | `#161F3A` | `#FFFFFF` | Card / panel / chip / tab background |
| `--surface-2` | `#22304F` | `#F0EEE4` | Secondary surface (placeholders, toggled states) |
| `--line` | `#2A3A5E` | `#DED9CB` | Borders, dividers, hairlines |
| `--text` | `#EDF0F7` | `#1B2233` | Primary text |
| `--muted` | `#8A96B8` | `#6B7488` | Secondary / muted text |
| `--accent` | `#4CC2FF` | `#1E86D6` | Links, accents, CTA background, featured title |
| `--go` | `#2FCF9B` | `#2FCF9B` | Verdict: allowed (same both themes) |
| `--warn` | `#F5B841` | `#F5B841` | Verdict: check first (same both themes) |
| `--stop` | `#FF6B6B` | `#FF6B6B` | Verdict: not allowed (same both themes) |
| `--info` | `#4CC2FF` | `#4CC2FF` | Verdict: info (same both themes) |
| `--card` | `#182238` | `#FFFFFF` | Country/plane pass-card background |
| `--card-text` | `#EDF0F7` | `#141414` | Pass-card text |
| `--card-muted` | `#98A4C2` | `#6A6A6A` | Pass-card muted text |
| `--card-line` | `#2A3A5E` | `#E7E3D6` | Pass-card border |
| `--card-notch` | `#0E1428` | `#ECEAE1` | Pass-card notch cut (countryShell/airPlaneShell) |
| `--card-sub` | `#1E2A46` | `#F4F1E8` | Pass-card sub-panel (help block) |
| `--card-sub-line` | `#2A3A5E` | `#E4DFCE` | Pass-card sub-panel border |
| `--tg-neutral` | `#C2CCE4` | `#333333` | Tag text: neutral |
| `--tg-green` | `#54DDAD` | `#0F6F49` | Tag text: green |
| `--tg-amber` | `#F3C765` | `#8A6410` | Tag text: amber |
| `--tg-stop` | `#FF9A9A` | `#A23131` | Tag text: stop |
| `--mark-bg` | `#26324E` | `#333A48` | Logo mark background |
| `--sel-bg` | `#4CC2FF` | `#1B2233` | Selected chip/tab background |
| `--sel-text` | `#08111f` | `#FFFFFF` | Selected chip/tab text |
| `--ntc-title` | `#FFC9A7` | `#E88345` | Notice box title (airShell) |
| `--ntc-text` | `#9E8373` | `#9C4E1E` | Notice box text |
| `--ntc-stroke` | `#9E8373` | `#E59868` | Notice box border |
| `--ntc-bg` | `rgba(158,131,115,.10)` | `rgba(229,152,104,.14)` | Notice box fill |
| `--more-t` | `#A4B0CF` | `#6B7488` | "Show more" text (countryShell) |
| `--more-th` | `#D2DAEF` | `#1B2233` | "Show more" text hover |
| `--more-hbg` | `#161F3A` | `#FFFFFF` | "Show more" hover background |

### Non-token literals in use (intentional, both-theme-aware)
- **Blog card hover background:** dark `#192443`, light `#F2F2F2`. Applied via explicit
  `[data-theme='light']` override (see §5). These are the *only* sanctioned hover-bg literals.
- **`.bcard-new` badge:** background `rgba(47,207,155,.15)`, text `#2FCF9B` (green, both themes).
- **`.cta` text:** `#fff` (white on accent, both themes).

---

## 2. Typography

**Font families** (imported from Google Fonts):
- **Space Grotesk** — weights 500/600/700 — headings, titles, brand, card titles.
- **Inter** — weights 300/400/500/600 — body, UI, chips/tabs. Base `body` font. Weight 300 is loaded for the light-text rule below.
- **Space Mono** — weights 400/700 — labels, tags, dates, category labels, badges.

**Base:** `body{font-size:16px;line-height:1.55}` (guide/air/country shells use Inter;
the simple `shell()` uses the system sans stack at `16px/1.55`).

**Scale (blog hub / guide `prose`):**
| Use | Font | Size | Weight | Line-height |
|---|---|---|---|---|
| Hub H1 (`.hub-head h1`) | Space Grotesk | `2rem` | 700 | 1.1 |
| Guide H1 (`.guide-h1`) | Space Grotesk | `1.9rem` | 700 | 1.15 |
| Prose H2 | Space Grotesk | `1.4rem` | 700 | 1.2 |
| Prose H3 | Space Grotesk | `1.1rem` | 600 | 1.3 |
| Prose P | Inter | inherit (16px) | 400 | 1.65 |
| Featured card title | Space Grotesk | `1.2rem` | 700 | 1.25 |
| Regular card title | Space Grotesk | `.97rem` | 700 | 1.3 |
| Soon card title | Space Grotesk | `.97rem` | **400** | 1.3 |
| Featured excerpt | Inter | `.92rem` | 400 | 1.6 |
| Regular excerpt | Inter | `.85rem` | 400 | 1.5 |
| Card "Read →" | Inter | `.85rem`/`.82rem` | 600 | — |
| Card tag (`.bcard-tag`) | Space Mono | `.7rem` | 700 (inherited from `.tag`) | — |
| Category label | Space Mono | `.72rem` | 700 | letter-spacing 1.5px, uppercase |
| Soon card date | Space Mono | `.72rem` | 400 | — |

**LIGHT TEXT AFTER A BOLD LEAD (HARD RULE, added 2026-10-06):** body text inside checklist items (`.cl-item`) and descriptive table cells (`.cox-t td`) is Inter **300**; the bold lead-in / labels inside them (`<strong>`, `<b>`, row-header `th`) stay **600**. Reason: 400 on the dark background reads too heavy next to a bold lead. Any new list/table component of this kind must follow it. The CSS lives in `build.js` (`.cl-item>div:last-child`) and `carryon_pages.js` (`.cox-t td`). Keep contrast at WCAG AA (colour is unchanged).

---

## 3. Spacing, radius, sizing

**Radii:**
- `16px` — featured card
- `13px` — regular card, soon card
- `12px` — CTA, callouts, most panels
- `10px` — logo mark, small inputs
- `999px` — pills (chips, tabs, blog header link, theme toggle)
- `8px` — verdict chips in article tables and flows (`.pp-y`, `.pp-n`, `.pp-p`, visual_helpers.js). User rule 2026-10-11: a full capsule only suits one or two words; longer text wraps and needs the smaller radius, so all verdict chips use 8px.
- **Airline page tabs (user order 2026-10-11):** one horizontally scrollable row like YouTube filter chips (`airTabs` in build.js + `/airtabs.js`): no 'All rules' tab (the header Back button replaces it), no 'Show more'. Order: Baggage, Liquids, Power bank, Vape, Perfume, Alcohol, then Compensation (only for airlines in `airline_compensation.js`), then Customer Service ALWAYS LAST (only for airlines in `airline_customer_service.js`; official contact info only, user order 2026-10-11). Desktop shows fade arrows when the row overflows, touch devices swipe, the active tab is scrolled into view. Country pages use the same row (`countryShell`, shared `tabRowBlock()` in build.js): Duty-free, Vapes, Tobacco, Medication, Pets, Food, Cash, Plants; no 'All rules', no 'Show more'.
- **Font floor in cards (user order 2026-10-11):** every verdict-card and picker text (`.route`, `.slab`, `.strip .vsub`, `.help-h`, `.hi-l`, `.hi-l small`, `.hnote`, `.chip`, `.chip.sm`, `.bag2 button small`, `.tab`) is at least 13.6px (0.85rem) in `airPlaneShell` and the other shells in build.js. No new card text below it. Header controls (`.hdr-blog-link`, `.theme-toggle`) are still 12px, not part of the card rule.

**Layout widths:** `.wrap` max-width `720px` (simple shell) / `760px` (guide/air/country shells).

**Card image heights:** featured `min-height:200px`; regular & soon `140px`.

**Grid:**
- `.bcard-grid` → `repeat(auto-fill,minmax(220px,1fr))`, gap `1.1em`, margin-bottom `2.2em`.
- `.bcard-featured` → 1 col mobile; `@media(min-width:580px)` → `1.1fr 1fr` (image left, text right).

**Transitions:** cards `.18s`; chips/tabs `.14s`; theme fade `.25s`.

---

## 4. Components

### 4.1 CTA button (`.cta`)
`background:var(--accent); color:#fff; padding:12px 20px; radius:12px; font-weight:700; text-decoration:none`.

### 4.2 Chips (`.chip`) & Tabs (`.tab`)
`background:var(--surface); border:1px solid var(--line); radius:999px; color:var(--text);
font Inter 13.5px; padding:9px 14px/15px`. Selected (`.on`): `background:var(--sel-bg);
color:var(--sel-text); border-color:var(--sel-bg)`.

### 4.3 Tags (`.tag` family)
Base `.tag`: inline-flex, Space Mono, uppercase. Color variants use `--tg-*` tokens on tinted
backgrounds. `.bcard-tag` overrides size to `.7rem`.

### 4.4 Verdict pass-cards (country/plane)
Backed by `--card*` tokens; status color from `--go/--warn/--stop/--info`.

---

## 5. Blog hub cards (locked spec)

Three card types share one hover behavior. **All three are the source of truth for blog UI.**

### 5.1 Structure
- **Featured** (`.bcard-featured`) — `<a>`. Grid: image left half / text right half ≥580px.
  Body: tag → title → excerpt → "Read article →". Radius 16px.
- **Regular** (`.bcard`) — `<a>`. Column: image (140px) → body. Radius 13px. Used in the section
  swipe rows (image 120px, no "Read article →", see 5.4) and in the section-page grid (full card).
- **Soon** (`.bcard-soon`) — non-link placeholder. Dashed border. Column: image/placeholder
  (140px) → body (tag → title → "Coming soon" date). Radius 13px.

### 5.1b Hub section layout (HARD, user design 2026-10-04; code: `blog_sections.js`, CSS `BLOGSEC.CSS`)
Each blog hub section, top to bottom:
1. `.cat-label` (icon + section name, unchanged).
2. **Featured card** (`.bcard-featured`, see 5.1) = the first card of the section.
3. `.sec-more`: right-aligned accent link "More on **SECTION NAME** →" (name uppercase, 0.92rem, 600) to `/blog/<section-slug>/`. Shown for EVERY section, also with one article (SEO, future growth).
4. `.bcard-scroll`: horizontal swipe row of all remaining cards. Card width 200px (230px ≥640px), image 120px (forced, overrides the inline 140px), title up to 4 lines, **no "Read article →"**, scroll-snap, bleeds to the screen edge (margin -18px), carousel scrollbar per 8.10 (thin, accent track colours as `.hg-row`). Hidden when the section has one article.
Section page `/blog/<slug>/`: title, "← All articles" link, intro line (INTROS in blog_sections.js), featured card, then `.bcard-grid` of the remaining full cards (one column on phones). Sitemap priority 0.8. No duplicate cat-label (the h1 is the name).
Article meta tag (`.art-meta .tag`) is auto-converted to `a.tag.tag-neutral.tag-link` to its section page (hover: accent colour, focus ring). Never hand-write that link.

### 5.2 Colors (locked this session)
| Element | Color | Notes |
|---|---|---|
| Featured excerpt | `var(--text)` | = `#EDF0F7` dark / `#1B2233` light |
| Featured title | `var(--text)`, links tint via accent | title inherits text |
| Soon card title | `var(--text)`, **weight 400** | |
| Soon card tag | `var(--accent)` | = `#4CC2FF` dark / `#1E86D6` light |
| `.bcard-new` badge | `#2FCF9B` on `rgba(47,207,155,.15)` | green, both themes |

### 5.3 Hover (locked — applies identically to ALL cards)
The **only** hover effect is a background color change:
- Dark: `background:#192443`
- Light: `background:#F2F2F2`
- **No** border/stroke color change.
- **No** box-shadow.
- **No** text underline anywhere (enforced via
  `.bcard-featured,.bcard,.bcard-soon,… *{text-decoration:none !important}`).

```css
.bcard-featured,.bcard,.bcard-soon,.bcard-featured *,.bcard *,.bcard-soon *{text-decoration:none !important}
.bcard-featured:hover,.bcard:hover,.bcard-soon:hover{background:#192443;text-decoration:none}
.bcard-featured:hover *,.bcard:hover *,.bcard-soon:hover *{text-decoration:none}
[data-theme='light'] .bcard-featured:hover,[data-theme='light'] .bcard:hover,[data-theme='light'] .bcard-soon:hover{background:#F2F2F2}
```

> **⚠ KNOWN BUG (not yet approved to fix):** in the current `build.js` the light-mode hover
> selector reads `.bcard-featured:hover,[data-theme='light'] .bcard:hover,…` — the **featured
> selector is missing its `[data-theme='light']` prefix**. Effect: the featured card turns
> `#F2F2F2` on hover in **dark mode too**, overriding `#192443`. Correct first selector should be
> `[data-theme='light'] .bcard-featured:hover`. Flagged for a one-fix approval.

---

## 6. Change protocol (how we avoid the nightmare)

1. **Locate before editing.** `grep` the exact rule in `build.js`; never edit from memory.
2. **Theme pairs.** Any color change ships a dark value AND a light value. If using a raw hex,
   justify why it's theme-identical here.
3. **Scope precisely.** Confirm which selector(s) — featured vs regular vs soon vs tag vs title —
   before touching. When unsure, ask, don't guess.
4. **All 6 shells** when touching shared tokens/topbar: `shell`, `airShell`, `countryShell`,
   `airPlaneShell`, `guideShell`, `tShell`.
5. **JS-string CSS.** Blog hub CSS lives inside a double-quoted JS string in `guideShell`; use
   `\n` (escaped), never a literal newline. No `${fn()}` inside double-quoted string vars.
   No `<h1>` in `BODY_*` (guideShell adds it).
6. **Verify:** `node -c build.js` must pass before every delivery.
7. **Preview = downloadable .html** via `guideShell()` against the body var. Never a widget.
8. **Update this file** in the same session as the change.

---

## 7. Changelog

- **2026-10-06:** light text (Inter 300) after a bold lead in checklist items and table cells (§2).
- **2026-10-01:** added §8.10 — article scrollbars must match the home-page carousel scrollbar (`:has(>table)` + `.scroll-x` in guideShell CSS).

- **This session:** featured excerpt → `var(--text)`; soon title weight → 400; soon tag →
  `var(--accent)`; unified card hover (bg `#192443`/`#F2F2F2`, no stroke/shadow/underline).
  Flagged featured light-hover selector bug (§5.3).

---

## 8. Article page components (guideShell)

All classes below are defined inside `guideShell` CSS and are available in every `BODY_*` article var. Use these — never invent new classes or inline styles.

### 8.1 Figures (images)

| Class | Use | Notes |
|---|---|---|
| `art-hero` | Hero image at top of article | `<figure class="art-hero"><img ...><figcaption>...</figcaption></figure>` |
| `art-fig` | Inline article image | Same structure as art-hero. **Always use this class — plain `<figure>` has no styling.** |

Both get: border-radius, border `var(--line)`, overflow hidden, caption styled with `var(--muted)` on `var(--surface)` background.

### 8.2 Callout box

```html
<div class="callout">
  <div class="callout-icon">💡</div>
  <div><strong>Label:</strong> Body text here.</div>
</div>
```
Left accent border `var(--accent)`, background `var(--surface)`. Use for key warnings, tips, rules.

### 8.3 Checklist

```html
<div class="checklist">
  <div class="cl-item"><span class="cl-num">1</span>Item text</div>
  <div class="cl-item"><span class="cl-num">✅</span>Item text</div>
  <div class="cl-item"><span class="cl-num">❌</span><div><strong>Title.</strong> Detail text.</div></div>
</div>
```
`cl-num` accepts numbers, emoji, or icons. Each item is a card on `var(--surface)`.

### 8.4 Stat strip

```html
<div class="stat-strip">
  <div class="stat-box"><div class="stat-num">100ml</div><div class="stat-label">Description</div></div>
</div>
```
Auto-fill grid. `stat-num` in `var(--accent)`, large. Use for 2–4 key facts. **Text is left-aligned (user rule 2026-10-11): never centre paragraph text inside cards, it is hard to read.**

### 8.5 Timeline

```html
<div class="timeline">
  <div class="tl-head">Title</div>
  <div class="tl-item">
    <div class="tl-icon">✈️</div>
    <div class="tl-body"><span class="tl-when">Label</span>Body text.</div>
  </div>
</div>
```
Bordered card, icon left column, `tl-when` in `var(--muted)` Space Mono. Use for history, events, steps.

### 8.6 Blockquote

```html
<blockquote><p>Quote text.</p></blockquote>
```
Left border `var(--accent)`, background `var(--surface)`, text `var(--muted)`.

### 8.7 Article meta
(The category tag is turned into a link to its blog section page at build time by `blog_sections.js`; write it as a plain span.)

```html
<div class="art-meta">
  <span class="tag tag-neutral">Category</span>
  <span class="art-meta-sep">&middot;</span>
  <span>Updated 2026</span>
  <span class="art-meta-sep">&middot;</span>
  <span>X min read</span>
</div>
```
Always the first element in every article body.

### 8.8 Icon usage — mandatory

Icons make articles scannable. Humans do not consume content as walls of text. **Every article must use icons throughout.**

**Where icons are required:**
- Every `.cl-item` in a `.checklist` — emoji in `cl-num` (✅ ❌ 💊 ⚠️ 💡 etc.)
- Every `.tl-item` in a `.timeline` — emoji in `tl-icon`
- Every `.callout` — emoji in `callout-icon` (💡 ⚠️ 🔍 ❗)
- Section headers (`h2`) — lead with a relevant emoji where it aids scanning
- Lists (`<ul>`) with 4+ items — consider converting to `.checklist` with icons instead

**Icon selection:**
- Use semantically relevant emoji — ✅/❌ for allowed/banned, 💊 for medicine, ✈️ for flights, ⚠️ for warnings, 💡 for tips, 🔍 for updates/research
- Never use decorative-only icons that add noise without meaning
- Consistent within a block — don't mix ✅ and 👍 for the same concept

**Minimum icon density per article:**
- At least one `.callout` with icon
- At least one `.checklist` with icons
- No section longer than 3 prose paragraphs without a visual component (callout, checklist, stat-strip, timeline, or art-fig)

### 8.9 Rules

- **Every article MUST start with** `art-meta` → `art-hero` figure
- **Every inline image MUST use** `class="art-fig"` — plain `<figure>` has no styling (invisible container)
- **No `<h1>`** in body — `guideShell` renders it
- **No `${fn()}`** inside double-quoted JS string vars
- Use components freely — callouts, checklists, stat strips make articles scannable; walls of prose do not

### 8.11 Card grids: footer pinned to the bottom (HARD RULE, 2026-10-06)

Any grid of cards inside an article (country cards, island cards, risk cards, anything in a CSS grid where the cards stretch to the tallest one) follows the same rule as the blog hub cards (BLOG_SYSTEM): the card is a flex column (`display:flex;flex-direction:column`) and its LAST element (date line, "Read the full advisory" links, read-more) gets `margin-top:auto`, so the footers of all cards in a row sit on one line at the bottom edge and never float in the middle of a card with empty space under them. The user had to point this out on the Level 4 countries article (Burkina Faso card next to a longer card). Reference implementation: `.l4-card` + `.l4-foot` in `level4_guide.js`. `audit_article_qa.js` fails an article whose CSS has a flex-column `*-card` and no `margin-top:auto`.

**Exception:** cards with very different amounts of text use the bento grid in section 8.13 instead (no pinned footers there).

### 8.12 Table cells: no sentences in a row header, no accidental horizontal scroll (HARD RULE, 2026-10-07)

`.tw-t th[scope=row]` is nowrap. Never put a note or sentence in a row header: one long note in the Coahuila row stretched the State column of the Mexico table to 1,027px and pushed all other columns off screen. Put notes in a normal cell (they wrap), keep row headers to a short name, give the table a `min-width` no wider than its container at 900px, and let `td` wrap (`white-space:normal`). Check in the browser: at a 1000px and a 900px viewport the table wrapper's `scrollWidth` must not exceed its `clientWidth` (a scrollbar only on phone widths).

### 8.13 Bento (masonry) card grid: cards hug their content (added 2026-10-07)

**When to use:** a set of cards whose text lengths differ a lot (destination cards, region cards, case cards). An equal-height grid would leave big empty areas inside the short cards. **When not to use:** short, uniform cards (stat boxes, country cards with the same fields): use the equal-height grid with pinned footers (8.11).

**Behaviour:** two columns on desktop, one column on phone. Every card is exactly as tall as its own content, so heights are unequal on purpose and the columns interlock like a bento box. No empty space inside a card, no `margin-top:auto` footer, no stretching to match a neighbour. Cards flow down column 1, then column 2 (reading order is top-to-bottom per column, so put the most important card first).

**CSS (copy this, do not use `display:grid` for it):**
```css
.bento{display:block;column-width:290px;column-count:2;column-gap:12px;margin:1em 0}
.bento-card{break-inside:avoid;-webkit-column-break-inside:avoid;margin:0 0 12px;
  border:1px solid var(--line);border-radius:14px;background:var(--surface);padding:14px;
  display:flex;flex-direction:column;gap:10px}
```
Three-up variant for short cards (national overview): `column-width:250px;column-count:3` on the wrapper. `column-width` makes it collapse to one column on a phone by itself (verified at 375px: one column, no horizontal scroll).

**Card content pattern (Mexico destination cards):** `h3` title, muted one-line context ("State: ..."), the status pill, one sentence of reason, a quoted official sentence with a bold source lead, then one labelled block per extra source (label in muted bold 0.9rem, pill, one short sentence). Body text Inter 300 (8.x light-text rule), min font 0.95rem, pills as in 8.x components.

**Rules:** a card must never be split across columns (`break-inside:avoid`); live-refreshed cards are re-rendered by script into the same wrapper, so the wrapper is the element carrying the column CSS; check at 900px and 375px that the page has no horizontal scroll (`scrollWidth <= innerWidth`) and that left offsets show two columns at 900px and one at 375px.

**Reference implementation:** `.mx-grid` / `.mx-card` in `mexico_guide.js`, rendered by `mexico_shared.js`.

### 8.14 Country page links: flag + name, never a button (HARD RULE, 2026-10-08)

A link to a country page is always shown ONE way everywhere on the site: the country flag (flagcdn.com img, left, about 22x15, 2px radius) followed by the country name, in the accent colour, underline on hover. No button shape: no background, no border, no pill, no padding box. Layout is ALWAYS a cloud (items one after another, wrapping to the next line); never a grid or column list (2026-10-16: the EU master `.eu-cl` list was a 3-column grid, fixed, guard `audit_font_floor.js`). Implementations: `eu_master.js` (`.eu-cl`) and the `a.rc` links in the `relnav` block of `seo_post.js`. Any new template or component that links to a country page must reuse this pattern.

**General rule: design consistency first.** The same kind of thing is presented the same way on every page. Before adding a component, check whether the site already has one for that job and reuse it; never invent a second style for the same thing.

### 8.10 Horizontal scrollbars (HARD RULE — same everywhere)
- **Updated 2026-10-04 (user):** all scrollbars come from ONE generator, `scrollbar_css.js` (`.h(selector)` horizontal, `.v(selector)` vertical). Default colour for the thumb AND both arrows is **#2F416A** (calm); the light-blue accent appears ONLY on hover, and left arrow / thumb / right arrow each highlight separately. Track `var(--surface)`, bar 16px, thumb 8px visible, chevron arrows via `::-webkit-scrollbar-button` (Firefox gets `scrollbar-color:#2F416A`, no arrows). Never set `scrollbar-color`/`scrollbar-width` in Chromium-targeted rules (it disables the custom arrows). Used by `.hg-row`, `.bcard-scroll`, article table wrappers (`.prose div:has(>table)`, `.prose .scroll-x`) and `.cur-toggle .cu-list`; new scrollers must call the generator.
- **Blog hub swipe rows (`.hs` > `.bcard-scroll` + `.hs-bar`, blog_sections.js):** custom bar, native scrollbar hidden. Prev/next buttons jump exactly ONE card (card width + gap), thumb draggable, track click jumps, arrows disabled at the ends, bar spans the card column (same left/right edge as the featured card), hidden on touch (`hover:none`) and when nothing overflows. Colours #2F416A default, accent on hover per part. `.hg-row` (home) keeps its floating arrows and uses the thumb-only native bar (`SBCSS.h(sel,true)`).
- **Progress/validity bars in articles must not use the light-blue accent** (they read as scrollbars): fill `var(--muted)`, 10px track.
- In articles this is automatic: `guideShell` CSS applies it to any `.prose div:has(>table)` (table wrappers) and to `.prose .scroll-x`. Wrap every new table in a `<div>` directly around the `<table>`, or add class `scroll-x` to any other scroller. Never leave the browser-default white scrollbar.
- Never ship a new scroller (table, carousel, code block, chart) without checking its scrollbar against the home page.

### 8.11 Tables: sticky header + scroll arrows (HARD RULE, 2026-01-01, approved on the power-bank table)
- One shared script, `tablenav.js`, loaded on every generated page next to `track.js`. It attaches by itself to every `<table>` that has a `<thead>`. No per-page markup, no per-article copy. Never write a second copy of this behaviour in an article or template.
- **Sticky header:** while the table is on screen and its own header has scrolled off the top, a copy of the header stays pinned at the top of the screen (rounded bottom corners, soft shadow) and slides sideways with the table. Pages keep the normal long table (filter, typeahead and page scroll unchanged). Never put a table in a fixed-height box to get a sticky header.
- **Arrows:** same chevron and fade as the tab row (`.tabs-arrow`), placed on the header (in its normal place and when pinned), 3px shorter than the header so they never cover the divider below it. Left arrow only after scrolling right, right arrow only while there is more to the right, each jumps 70% of the visible width. Desktop: shown on hover over the table. Touch (`hover:none`): always visible. Shown only when the table really overflows sideways.
- **Swipe anywhere:** the pinned header and the arrow layer ignore touches (`pointer-events:none`, only the arrow buttons are clickable), so the table swipes sideways from any cell, not just from the header.
- **Scrollbar:** unchanged, section 8.10 (DS bar under the table). No extra scrollbar above the table, ever.
- Phone layouts that turn the table into stacked cards (header hidden) get no pinned header and no arrows: the script skips tables whose header has no height.
- Classes `.tn-fh` (pinned header), `.tn-al` (arrow layer), `.tn-ar` (arrow); CSS is injected by `tablenav.js` itself.

## Header back button (`.back-btn`)
- Left of the logo in every page header (all pages except the home page/app). Markup lives in a
  `.topbar-left` wrapper with `.brand`; on the older `<header>` pages it replaces the `‹` link.
- 34×34, radius 10px, `--surface` bg, 1px `--line` border, icon `--text` (arrow-left, 18px).
  Hover: icon + border → `--accent`. Active: bg `--surface-2`. Focus-visible: 2px `--accent` outline.
- Behavior (inline `onclick`): same-origin referrer + history → `history.back()` (browser restores
  the previous page's scroll position); otherwise follows `href` (`/`, or `/blog/` on articles).
- Phone header sizing (wordmark hidden ≤640px, theme button icon only ≤420px) is now owned by `units.js` — see "Unit switch" below. This older ≤420px/≤370px note is superseded.
- New blog articles must copy the topbar from an existing article so they inherit it.

## Unit switch (`units.js`) — HARD RULE, every page, every template

Site-wide length/weight switch. One shared file, `/units.js`, loaded with `<script src="/units.js" defer></script>` right after `/feedback.js` in **every** page template (home/app, airShell, countryShell, airPlaneShell, guideShell, blog hub). A new template without that line is a bug.

- **Control:** a dropdown pill "in · lb ▾" injected into `.topbar-right`, just before the theme button (a template must keep a `.topbar-right` with `#themeToggle`). Menu rows: "Inches · pounds", "Centimetres · kilograms". Inch first (US audience first). Not a two-segment toggle — it was too wide on phones.
- **Phones, header (HARD RULE, set by the user 2026-10-04):** the header must fit the back button, logo mark, Blog pill, unit dropdown and theme button at 360-412px wide (Galaxy S22 is the reference device) with no overlap and no horizontal scroll.
  - **<=640px:** the wordmark (`.brand h1`, "can i take this?") is hidden on every phone; the logo mark stays. Tablet and desktop show it.
  - **<=420px:** the unit trigger gets tighter padding and the Light/Dark button is icon only (sun in dark theme, moon in light theme, inline SVG written in each template's `__lbl` and initial markup). The label is hidden by `units.js` CSS.
  - Both rules live in the CSS string inside `units.js` (not in the templates). A new template must still have `.brand h1` for the wordmark, `.topbar-right` and `#themeToggle`, and must be checked at 360px, 412px and 640px before deploy.
- **Regression check:** `node audit_units.js` converts every built page in both modes and lists leftovers, stat strips with the unit in the label, and false positives. Run it after changing `units.js` or adding a new page type. Known false positives in its output: the word "in" in the imperial-left-in-metric list ("17 in the UK"), and dual forms that intentionally keep both units.
- **Choice:** saved in `localStorage['citt-units']` ('imp' | 'met'). First visit: browser language region (US, LR, MM = imperial), else timezone, else imperial. No IP lookup. `<html data-units>` mirrors it.
- **Scope:** length (cm/in) and weight (kg/lb) only. NOT volume (ml/oz), grams or currency.
- **How content converts:** at runtime `units.js` rewrites visible text nodes (and anything the app draws later, via MutationObserver). Authored HTML is never changed, so search engines see the original. Write content normally in the airline's own unit; do not pre-convert.
- **Dual forms** "22 × 14 × 9 in (56 × 36 × 23 cm)" and "22 in / 56 cm" are recognised and reordered so the chosen unit comes first. Different quantities in brackets (e.g. "10 kg (55 × 40 × 24 cm)") both convert.
- **Stat strips:** put the number in `.stat-num` and the unit word first in `.stat-label` ("inches, carry-on bag"); `units.js` converts the pair.
- **Opt-out:** `data-units="keep"` on an element, and any table whose header row names both inches and centimetres (explicit two-column tables stay as written).
- **Bare "in"** is only treated as inches after a dimension (`9 in` after `x`) or before punctuation/total/max/etc. Amounts after `$ £ € ¥` are ignored. Thousands (10,000) are not touched.
- **Checks before deploy:** `node -c units.js`; load one airline page, one article and the app; switch both ways. Audit scripts compare converted text in both modes.

## Currency switch (`currency.js`) — HARD RULE, every page, every template
- Header: a currency dropdown ("USD ▾", code only) in `.topbar-right`, LEFT of the unit switch, loaded right after `units.js` (`<script src="/currency.js" defer>`; it needs `window.cittUnits.addTransform`, so it must load after `units.js`). Menu: search box, "Popular" (USD, EUR, GBP, CAD, AUD + the visitor's regional currency from browser language, then timezone; no IP lookup), then "All currencies" A-Z (the 30 ECB currencies + EUR). Phones (≤640px): menu is fixed, 12px from each edge. Header verified at 360px (no overflow).
- Default is ALWAYS USD (authored text). Choice saved in `localStorage['citt-currency']`. The regional currency is only offered in the quick list, never auto-selected.
- Converted amounts REPLACE the published ones (user decision 2026-10-04): "₹7,680" (no ~ prefix, removed 2026-10-04 at user request). Source currencies converted: `$`, `US$`, `USD n`, `€`, `EUR n`, `£`, `GBP n` (ranges "$40–$45" and "$40–45" included). Prefixed dollars (A$, C$, NZ$, S$, HK$, R$ ...) and "AUD $" are NOT converted (phase 2).
- Never converted: amounts of 3,000 or more (legal limits such as cash declarations), anything on pages whose path matches `/country/`, `customs`, `duty-free`, `declaration`, `-by-country`, and any element inside `data-currency="keep"`. Titles/meta stay in USD (static).
- Hover (desktop) or tap on a converted amount shows a tooltip: "Published price: $79.75 · Converted at the ECB rate of <date>. Approximate." (caret hit-test on the text node; `.cur-tip` has `data-currency="keep"`).
- Rounding: ≥1000 → 3 significant figures; ≥10 → whole number; <10 → the currency's decimals. Formatting via `Intl.NumberFormat('en-US', symbol)` so CAD = CA$, AUD = A$ (never a bare `$` for non-USD).
- Rates: `rates.json` (ECB euro reference rates, EUR base, date inside). **Run `node update_rates.js` before every `node build.js` deploy** (keeps the old file if the ECB is unreachable). ECB has no CORS, so rates are a same-origin snapshot; the date shown is the ECB publication date.
- Shared pipeline: `units.js` `processText` applies unit conversion, then every transform registered with `cittUnits.addTransform`. Never touch text nodes from another script. Regression: `node audit_currency.js [CUR]`.

### Header pill height and currency flags (added 2026-10-04, HARD RULE)
- **Every pill in `.topbar-right` is exactly 34px tall** (blog link, currency, units, theme button), the same as the 34×34 back button. The rule lives in the `CSS` string of `units.js` (`box-sizing:border-box;height:34px;display:inline-flex;align-items:center`) and overrides each template's own padding. Any new header control must use the same 34px; verified at 360px, desktop, home, app and article templates (all 34.0px).
- **Currency flags:** menu rows are `[24px round flag] [currency name] ... [CODE muted]`; the trigger is `[18px flag] USD ▾`. Flags come from `https://flagcdn.com/<cc>.svg` (same source as articles, never emoji), EUR uses the EU flag; the `FLAG` map is in `currency.js` (add a flag whenever a currency is added). At ≤420px the trigger shows the flag only (the code is hidden, the `aria-label` carries "Currency: USD (US dollar)") so the four pills fit a 360px header.

## Text on light-blue fills, check icon and step numbers (added 2026-10-04, HARD RULE)
- **Dark text on every light-blue fill.** Any element whose background is the light blue (`--accent` in the dark theme = `#4CC2FF`, a selected chip, selected menu row, primary button, number badge) MUST use dark text `#08111f` in the dark theme. In the light theme the accent is the darker `#1E86D6`, where white text stays. Pattern: `color:#08111f` in the base rule plus `[data-theme="light"] <selector>{color:#fff}`. Reference implementation: the carry-on class chips ("Economy (Classic & Flex)"), `.units-toggle` / `.cu-item` selected rows. Fixed 2026-10-04: `.cta`, `.lqx-chip[aria-pressed=true]`, `.cbx-chip[aria-pressed=true]`. Never ship white text on `#4CC2FF`. Audit in the browser: loop all elements, bg `rgb(76,194,255)` with a light text colour must return nothing.
- **Never use the ✅ or keycap (1️⃣) emoji in articles' visible text.** The OS draws them with a white check/digit on a coloured box that cannot be recoloured. `build.js` `decorateIcons()` (run on every guide/blog body inside `guideShell`) swaps them automatically: `✅` → `<span class="ico-ok">` (light-green box `#6FD08C` with a DARK check, both themes) and `1️⃣`…`9️⃣` → `<span class="num-ic">` (light-blue badge, dark digit in the dark theme, white digit on `#1E86D6` in the light theme). Tags/attributes are never touched. Other emoji (❌, ⚠️, 🪪 …) stay as emoji.
- **Wordmark hides when the header is narrow.** `units.js` makes `.topbar` an inline-size container and hides `.brand h1` ("can i take this?") when the topbar is narrower than 540px (home and app column is ~404px wide even on desktop, articles ~724px keep the wordmark), in addition to the ≤640px viewport rule.

- **USD also converts € and £ (2026-10-04, user request):** currency.js no longer skips conversion in USD mode; € / £ / EUR / GBP amounts become "$" with the published-price tooltip. Rates load async, then `cittUnits.refresh()`. Same exemptions apply (>=3,000, /country/, data-currency="keep").

### 8.15 Space below the verdict card (HARD RULE, 2026-10-08)
The verdict card (`.pass`, "Check first" etc.) must always have 24px of space below it before the next text. Implemented in build.js as `#taOriginal>.pass{margin-bottom:24px}` in `countryShell` and `airPlaneShell`; any new page template with a verdict card must keep at least 15-20px.

### 8.16 One block for article links: "Read the full guide" (HARD RULE, 2026-10-08)
Links to blog articles and guides appear ONLY in the "Read the full guide" block (`.readmore`). **Airline page tabs (Baggage, Liquids, Power bank, Vape...) are airline pages only; never a tab that leads to a blog article (removed 2026-10-11: the 'Carry-on' tab on 7 airlines). An airline's own article goes into this block via `seo_post.js`.** There is no separate "Guides" chip group in the related-links block. `seo_post.js` merges any 'Guides' group into the readmore block (creating it if the page has none) using the article's full title from ARTICLES_LIST.md. Titles are never double-escaped (no literal &amp; on screen).

**Blog articles (added 2026-10-09, user furious: the 52 articles still showed the old chip block "Related rules and guides"):** the other articles of the same section appear in the SAME card, titled "More in <section>" (same `.readmore` card as "Read the full guide"), each link showing the article's FULL title from ARTICLES_LIST.md (never a slug or a short label). `seo_post.js` (`_blogMore`) builds it; the `.relnav` chip block no longer exists on any blog article. `audit_article_qa.js` fails an article that has `relnav` or more than one `.readmore`. Every new ARTICLES_LIST row must carry the full page title.

Hover on card links = ONE underline (the border-bottom). `.readmore ul li a` must set `text-decoration:none`, otherwise `.prose a:hover` adds a second one (fixed 2026-10-09; QA gate checks it).

### 8.17 Header wordmark hides in the narrow topbar (HARD RULE, regression fixed 2026-10-08)
The wordmark ("can i take this?") is hidden when the topbar is narrower than 540px (home and app column is ~404px) so the logo, Blog, currency, units and theme buttons fit. Since the SEO overhaul `seo_post.js` renders the wordmark as `<span class="bn">`, not `<h1>`, so every hide rule in `units.js` must target BOTH `.brand h1` and `.brand .bn`. Any new selector for the wordmark must cover both.

## AIRLINE NAMES ALWAYS GET THE AIRLINE LOGO (HARD, user order 2026-10-10)
Whenever an airline name starts a list item, checklist line or table row in an article, the marker next to it is that airline's real logo (gstatic flights logo by IATA code), never a generic emoji or coloured dot. Implemented once in build.js (`airLogoIcons` inside `decorateIcons`, name-to-IATA map `LOGO_AIR`), so every article gets it automatically; add a new airline to `LOGO_AIR` when an article names one that is not listed. Tables use the `logo()` helper. Check the preview: no emoji next to an airline name.

## AIRLINE LOGO LAYOUT IN TABLES (HARD, user order 2026-10-10)
Every airline cell in a table or list is built the same way: the logo in a fixed 32 x 32 px box (object-fit: contain, so wide logos and square logos take the same space), then the airline name to its right on the same line, never the name stacked under the logo. Done once in build.js (`TBL_LOGO_RE` inside `airLogoIcons`), which rewrites the `logo(code, name)` helper output on every page. Keep using `logo(code, name)` in new article files; never hand-build a different layout.

## NO DASHED LINES IN ILLUSTRATIONS (HARD, user order 2026-10-10)
Size illustrations (`bagSvg`) never draw a dashed reference outline. To compare two sizes, draw two solid bags side by side with `second: { h, w, d, label }`. The helper ignores `refH`/`refW` and the `.ref` dashed style is not used. When a new illustration helper is written, no dashed or dotted guide lines either.

## LOGO ROWS ARE VERTICALLY CENTRED (HARD, user order 2026-10-10)
In lists, the airline logo and its text are centred on the same horizontal axis (the logo list item uses align-items:center and the marker has no top padding). Implemented once in build.js `airLogoIcons` (it rewrites the whole `cl-item` opening). Never put a hand-made `<img>` into a `cl()` marker: use any short placeholder (a bullet) and let `airLogoIcons` swap it by the airline name that starts the item. After a build, measure in the browser: logo centre minus text centre must be within 1 px.

## TO-DO LISTS (HARD, user order 2026-10-10)
A "Before you fly" style step list is a to-do list: the heading has NO checkbox icon (never a big green check before a title) and every step starts with a small CHECKED checkbox (18 px, green #2FCF9B fill, dark #08111f checkmark, `todo-box`), not a number. Done once in build.js `todoLists` (it strips the heading check mark and swaps numeric `cl()` markers that follow a check-mark heading). In article files write the heading as `<h2>✅ Title</h2>` and the steps as `cl([['1', ...], ...])`; the generator does the rest. Heading check marks on any other heading are stripped too.

- **No "More rules for <airline>" block (user order 2026-10-12):** the Related-links group "More rules for <airline>" (All X rules / X power bank rules / X liquids rules) was removed from every airline page in `seo_post.js` `related()`. Airline pages keep "Compare ... on other airlines" and the single "Read the full guide" block. Do not re-add.

- **Airline overview page removed (user order 2026-10-12):** `/airline/<slug>/` was an orphan page (nothing linked to it, no tab matched it). It is now a redirect (meta refresh + JS + canonical) to `/airline/<slug>/baggage-allowance/` and is not in the sitemap. Every airline URL a user can reach must open a page whose tab is selected. Do not rebuild an overview page.

- **Stat cards are one component everywhere (user order 2026-10-12):** the airline baggage page stat strip (`.bd-stat` in `baggage_detail.js`) now uses exactly the article `.stat-box` look: left-aligned, padding .9em, number in Space Grotesk 700 1.25rem in the accent colour (`var(--accent)`), label 1rem in `var(--muted)`. Never style a stat card differently on airline pages and article pages.

- **Stat number size (user order 2026-10-12):** the accent-blue number in stat cards is 1.25rem on BOTH article pages (`.stat-num` in build.js) and airline pages (`.bd-stat b` in baggage_detail.js).

### 8.18 The Carry-on / Checked selector: ONE component everywhere (HARD RULE, 2026-10-12)
Whenever a page asks the visitor to choose between a carry-on and a checked bag, it uses the SAME component, in the SAME place, with the SAME texts. No other style (no chips, no tabs, no variants). User order after the baggage pages used chips instead (consistency violation).
- **Markup:** `<div class="slab">Where in your bags?</div><div class="bag2">` with two buttons, first `Carry-on <small>Goes on the plane with you</small>` (default selected, class `on`), second `Checked <small>Suitcases and bags you check in</small>`. CSS `.bag2` (two equal columns, 13px radius, selected = accent outline) lives in every shell that uses it (guideShell and airShell in build.js).
- **Used on:** airline Liquids, Power bank, Vape, Perfume, Alcohol pages, the app step flow (canitakethis.html and app.html), and the airline Baggage page (the selected button swaps the verdict card: Carry-on / Checked bag, with one block per fare and a tag Included / Paid / Not included / Personal item only).
- **Texts are final:** never write "Trolley, backpack, under-seat" or "Goes in the hold" again (they describe where the bag goes, not what the option means).
- **Gate:** `node audit_bag_selector.js` (DEPLOY_FLOW.md step 3b) fails the build if any page uses another component or other texts.
- **Words on the baggage verdict cards (user, 2026-10-12: "Included" means nothing to a visitor):** plain and self-explanatory only. Carry-on tags: `Free`, `Personal item only`, `Costs extra`, `Not allowed`, `See details`. Checked tags: `Free bag`, `Costs extra`, `No free bag`, `See details`. Strip titles: `Free on every fare`, `Free bag on every fare`, `No free bag on any fare`, `Depends on your fare`. Never use "Included", "Not included" or "Paid" as a visitor-facing label.

### 8.19 Plain, self-explanatory texts (HARD RULE, 2026-10-12)
Everything WE write (titles, subtitles, chip and tag labels, verdict strips, card headlines, explanations, FAQ questions) is short AND immediately understandable by an ordinary traveller on a phone: no jargon, no vague words when a concrete one exists (use "Free", "Costs extra", "Not allowed", not "Included", "Limited", "Depends"). Test: would a first-time visitor know what it means without thinking? Text taken from an official source that needs no change stays as the source says it; only unclear official text is rewritten. Vocabulary lives in the component sections (for example 8.18 for baggage).

### 8.20 Coloured capsules (tags, badges, verdict chips) = 8px (HARD, user 2026-10-12)
Every coloured status capsule on the site (Free, Costs extra, Personal item only, Allowed, Not allowed, Yes/No/Partial, ETIAS-style pills, level tags) has border-radius **8px**, never 999px, never 14px or other values. Reason: a full pill only fits one or two words; longer text wraps and breaks the shape. Applies to every template, article and component, present and future. Exceptions (stay round): neutral selectable filter chips and header/tab pills, scrollbars, flags, round number markers. Implemented in .fsc-b (baggage_detail.js, food_detail.js), .pp-y/.pp-n/.pp-p, .et-pill, .lw-pill, .l4-det li, .tc-pill, .badge, .tag, .ar-pill. Guard: node audit_capsules.js (deploy step, fails on any tag/badge/pill/verdict class above 8px).

### 8.21 Source block label on ALL pages: Official vs Unofficial (HARD, GLOBAL, user 2026-10-14)
Every source block on EVERY page of the site (Compensation, Customer Service, Baggage, Liquids, Power bank, Vape, Perfume, Alcohol, Wi-Fi, countries, food, medication, articles: classes `.help`, `.bd-src .h`, `.art-sources-head`) names where the facts come from by the colour of its HEADING ONLY: `✓ Official source` (green, class `help src-ok`) or `⚠ Unofficial source` (amber, class `help src-un`). No frame, tint or extra chip: the block looks exactly as before, only the heading carries colour (tokens `--tg-green`, `--tg-amber`). Unofficial blocks also carry one bold explanation line (`.src-warn`) saying why the airline's own site was not used, then the named, dated source link and the note "Please confirm with the airline before you fly." The page footer line says "This page uses an unofficial source, named above." An unofficial source is only a news/trade report or partner release of the airline's own announcement, read in full, never a blog, aggregator or AI summary. Code: `airline_compensation.js` render options `srcKind:'ok'` / `unofficial:'<reason>'`, set in `airline_wifi.js add()`; CSS next to `.hnote` in `build.js`. Guard: `node audit_source_label.js` (deploy flow).

Exception: a block headed "Helpful sources" (general links, not the authority for the rule) keeps its neutral heading and look. Any heading that says "Official source(s)" must be "✓ Official source(s)" in green; never the old "🔗 Official source(s)" or a plain grey "Official source". New templates must use the shared render or these classes.

**8.21 caption rule (user order, 2026-11-26, HARD; supersedes "every link labelled Official guidance" in 8.30, 8.31 and 8.61):** the small caption under each source link says what that source is: "Official guidance" for an authority, airport or airline page; "Unofficial guidance" for a link whose name says Unofficial, for a named third party (list in `source_kind.js`, e.g. IATA, charities, NGOs, news sites, Travel Doc, private law copies) and for one government's travel advice about another country. A card whose links are all unofficial never carries `✓ OFFICIAL SOURCE`. Rule and list live only in `source_kind.js` (server pages relabelled in `write()`, browser cards via `srcUn`). A new third-party site is added to that list. Guard: `audit_source_label.js`.

### 8.22 Global UI rules live in ONE file: `global_ui.css` (HARD RULE, 2026-10-15)
`build.js` `write()` injects `global_ui.css` into EVERY generated `index.html` (after the page CSS, selectors start with `html body` so template CSS cannot override them). A UI order that applies "everywhere" is written there once and nowhere else; never fix it per template. Current rules: (1) every source heading (`.help-h`, `.bd-src .h`, `.art-sources-head`) = capital Space Mono 14px like the ticket's "OFFICIAL SOURCE"; (2) the Carry-on / Checked choice buttons (`.bag2 button`, `.bagsolo`) = title 16px, grey line 14px, same as the homepage; (3) every ticket card `.pass` = 24px space below before the next text (8.15 made global). Guard: `audit_global_ui.js` (injection present on every page, no template CSS beats it). No text smaller than 14px on the homepage (units, currency, feedback scripts included).

## 8.23 Country tab row starts with Overview (2026-10-15, user order)
Every country-section page (hub, Duty-free, Vapes, Tobacco, Medication, Pets, Food, Cash, Plants) shows the tab row `Overview | Food | Plants | Duty-free | Tobacco | Medication | Cash | Vapes | Pets` (order by Search Console impressions of the country tab pages, 90 days to 2026-10-15, clicks as a check; re-measure before changing). Overview = the country hub (`/country/<slug>/`, the "at a glance" cards) and is the active tab there, so a visitor who lands on the hub from the homepage can always return to it. The European Union master pages have no hub and therefore no Overview tab. Generated in `countryShell` (build.js). Guard: `audit_country_tabs.js`.

## 8.22b Heading flag/logo aligned to the top (2026-10-15)
`.airhead` uses `align-items:flex-start` (global_ui.css rule 4): the flag or logo stays level with the first line of the title on every tab, even when one tab's title wraps to two lines.

## 8.24 Verdict badge labels (2026-10-15, user order)
Amber = "Some rules apply" on every page type (country, food, pets, medication, homepage answer); other labels: **Allowed**, **Not allowed**, **Check the source**, **No matches found**. Airline cards keep their own specific verdict headlines. The amber label never names one kind of condition (not "allowance", not "check first"): yes, but a limit, declaration, permit, document or restriction applies, and the card headline says which.

### 8.23b Which tab is selected (2026-10-15)
A country tab is selected ONLY on its own landing page (page URL == tab URL). Item pages (one medicine, the EU-to-UK page, ...) select no tab, and never two. The Medication tab goes to `/medication/into/<country>/`, which selects Medication (not Overview). Guard: `audit_country_tabs.js` (landing pages must select their tab, item pages none, hub exists).

### 8.25 Global UI rules, session 31 (HARD, 2026-10-16; all live in `global_ui.css` rules 5-9, `font_floor.js`, guard `audit_font_floor.js`)
- **Font floor 14px:** NO text on the site is smaller than 14px (footer, tabs, badges, tables, articles, header, everything). `font_floor.js` raises every smaller `font-size` in `<style>` blocks and `style=""` attributes of every generated page (build.js `write()`, app.html, app/index.html); runtime-injected CSS (currency.js) must also stay at 14px or more. `audit_font_floor.js` fails on any smaller value.
- **Inline text links** (`a` without class inside p/li/dd/td, not in a nav) use `var(--accent)`, visited too; never the browser blue/purple.
- **No divider under the "Helpful sources" box** (`.help + .src`), **no divider below a ticket card** (`.relnav` on pages with a `.pass`), and 3em above `.relnav`, 1.8em above its h3, 2.4em above "Read the full guide".
- **Country links: one cloud everywhere** (see 8.14).

### 8.26 Section titles (HARD, 2026-10-16, global_ui.css rule 10)
Every section title (h2 in `.bd-sec`, `.bd-faq`, `.relnav`, article `.prose`) is **20px**, line-height 1.3, 0 above inside its section, .6em below. Every section (`.bd-sec`, `.bd-faq`, `.relnav`, `.readmore`) has **40px** above it; article h2 has 40px above. Never set a size or top margin on a section title in a template. The "Read the full guide" box label and the source labels are small capital labels (14px mono), not section titles. No emoji flags in titles (Windows shows them as the letters "EU"); the title of the EU-to-UK link block is plain text: "Travelling to the UK from the EU?".
The first sub-heading under a section title sits at the same distance as a paragraph would (`.relnav h2 + h3` has 0 above); later sub-headings keep 1.8em.

### 8.27 Ticket card inner spacing (HARD, 2026-10-16, global_ui.css rule 11)
Inside every verdict/ticket card (`.pass`): **26px** between the perforation line and the first row ("ENTERING ..."), **23px** between the bullet list and the "Helpful sources" box, **28px** between the last line (source text) and the card's bottom edge. Set only in `global_ui.css`; templates never set padding on `.pass .body` or margin on `.pass .help`. `audit_global_ui.js` fails if a page lacks these values.

### 8.28 Source status on country cards: three states, and a named source ALWAYS has its link (HARD, 2026-10-16)
The footer line of every country customs card (alcohol, tobacco, cash, plants, vape; `srcFoot()` in build.js) shows exactly one of:
1. **✓ OFFICIAL SOURCE** (green): the facts come from the authority (customs, government, EU, WHO). The EU country pages inherit the EU "Your Europe" source of the EU master page.
2. **⚠ UNOFFICIAL SOURCE** (amber; the third party is named in the links box, with a date, see 8.21): facts come from a third party.
3. **BASED ON GLOBAL RULES** (amber) + "We did not find a source specific to <country>..." : no source at all. Never shown as a source label.
**HARD RULE: whenever the footer says OFFICIAL or UNOFFICIAL SOURCE, the same card must show the link(s) in its "Helpful sources" box** (sources that live only lower in the page body are lifted into the box by `bodySources()`). The amber badge sub-line is "Read the rule below." (not "At the border"). Guard: `audit_source_links.js` (negative test done: fails when the links are removed). Food, pets and medication cards keep their own footer for now.
The footer never repeats the source name: the name lives only in the "Helpful sources" box (user, 2026-10-16).
**Medication state rule (HARD, 2026-10-16, user order: global rules ONLY when there is no source link):** the state follows the link like every other card: official link = ✓ OFFICIAL SOURCE, none = BASED ON GLOBAL RULES. Verified row (`MED_VER`, today Japan): "These rules come from the official health authority, linked above." Unverified rule with a link: the body text is worded as the GENERAL rule (never "controlled in <country>") and the footer says "The rule above is the general rule most countries follow. Confirm the rule for <country> at the official source linked above." Guard `audit_source_state.js` (fails on a country-specific claim on an unverified card, a missing confirm sentence, and the wording "not checked").
**Footer = state label + a dedicated sentence per category and state + the category's own base text (HARD, user 2026-10-16: the original medication text must stay).** Table lives in `srcFoot()` (build.js) and the TA_LIB card footer. Categories: medication, alcohol, tobacco, cash, plants, vape; food and pets are not on it yet (no verified flag). Medication: OFFICIAL only when the verdict is a verified `MED_VER` row, else BASED ON GLOBAL RULES + "We did not find an official source specific to <country> for this medicine..." (NEVER write "we have not checked": it means we did not find a good source, and a missing source for a western country means we did not search well enough, so go find it) Any new category needs its three sentences added here, in the DS and in the guard.

**8.28 addendum (session 33):** the verdict header and the source footer must never contradict each other. A country with an official note (MED_NOTE) shows that note on EVERY controlled card, including ingredients with no per-country rule (CBD): header "Some rules apply", never "Check the source". "Check the source" is only for a card with no rule and no note. Shared function: `medCountryVerdict` in canitakethis.html (medication pages and home app card). Guard: `audit_source_state.js` fails on a note country showing "We don’t have verified info".

**8.28 addendum 2 (session 33):** a non-controlled medicine card in a country with official medicine lines (MED_NOTE `o`) must not show the generic "Allowed" / "No prescription needed" header: it shows "Some rules apply", the tag "See the official rule" and the head "The official rule for medicines is below." (function `medNoteApply`). Guard: `audit_source_state.js` (note country with official lines showing the generic header). Countries whose note has no `o` lines still show the general-rule card, with the "general rule most countries follow" footer.

### 8.29 Tag colours (session 33)
Five tag colours: neutral (grey, item/category), green (good), amber (rule applies / check), stop (red, not allowed), **purple** (animal: `Animal · Dog/Cat`, `--tg-purple`, dark #D1A4EA, light #6D3FB5, AA contrast). Defined in `global_ui.css`.


## 8.30 Airline Medication tab (pilot, 2026-10-17)
Tab `Medication` sits after Alcohol and before Wi-Fi, only on airlines listed in `airline_medication.js` (pilot: Delta, American, United, Southwest; Alaska excluded because alaskaair.com was unreadable). Same chip + verdict card component as Wi-Fi/Compensation (`COMP.__render`, tag MEDICATION, legend green = allowed / yellow = allowed with a step / red = not allowed), an at-a-glance table, a packing-steps list and the green Official source block (DS 8.21). Facts only from the airline's own pages that were READ plus tsa.gov; anything the airline does not publish says "Not published on the pages we read". Source-label guard: `audit_source_label.js` covers both Wi-Fi and Medication pages. Pilot test: compare Search Console impressions/clicks for the 4 pages on 2026-11-14 (4 weeks) before adding more airlines.

**8.30 correction (user, 2026-10-17, HARD):** the airline Medication tab must be built EXACTLY like the country medication cards (DS 8.28): heading "Helpful sources" (plain `.help`, not the Wi-Fi green heading), every source link labelled "Official guidance", footer = green `✓ OFFICIAL SOURCE` + one sentence + the medication original text ("Medication rules vary by country and can change. This is guidance, not legal advice - in case of a prescribed medicine, carry your prescription and confirm with the official authority before you fly."). Never the Wi-Fi/Compensation footer "From X's own page, last checked...". Implemented as `O.medStyle` in `airline_compensation.js render()`; guard in `audit_source_label.js` (medication block). Before building ANY new tab/page type: open the closest existing country page of the same topic, compare every element (heading, labels, footer, tags, spacing), and write the match into the guard.

**8.31 One source style for ALL airline pages (user, 2026-10-17, HARD; supersedes the heading-colour model of 8.21 on airline pages):** every airline and plane card (Baggage, Liquids, Power bank, Vape, Perfume, Alcohol, Wi-Fi, Compensation, Customer Service, Medication) uses the same source block and footer as the country pages: `.help` heading "Helpful sources", every link labelled "Official guidance", then the footer `✓ OFFICIAL SOURCE` / `⚠ UNOFFICIAL SOURCE` (with the reason) / `BASED ON GLOBAL RULES` + sentence + the category's original text. Generators: `build.js` (airPlaneShell help()/airState()), `baggage_detail.js` (srcBlock), `airline_compensation.js` (render, `medCard`). Guard: `audit_source_label.js` (all 681 airline/plane pages, fails on the old style) and `audit_airline_state.js` (state read from the footer label).

**8.28 addendum (2026-11-28):** a medication card says OFFICIAL SOURCE only when its rule comes from a linked page. A card whose linked pages state no rule for that medicine says BASED ON GLOBAL RULES, keeps the links and says so (source flag `nr`). A card resting only on named unofficial sources says UNOFFICIAL SOURCE and starts its rule with "Unofficial". Per-country rules live in `MED_GEN`.

### 8.32 Source footer wording: the label must be true (user order, 2026-10-18, HARD; supersedes the footer sentences of 8.28/8.30/8.31)
The footer of EVERY verdict card (countries, food, medication, pets, airlines, planes) uses exactly three states and exactly these sentences:
1. **✓ OFFICIAL SOURCE**: only when the rule on the card was read from that official page. Sentence: "The rule above is from the official rules. To be more sure and learn further, please check the links placed here above." (airline pages: "...official airline rules...").
2. **⚠ UNOFFICIAL SOURCE**: sentence: "The rules above are taken from unofficial sources. It doesn’t mean that they are not correct, just not officially from {Name}. To be more sure and learn further, please check the links placed here above. (airline cards then continue: "Based on standard IATA & aviation-security rules. Always confirm the exact limit with {Airline} before you fly."; other page types continue with their own confirm line. {Name} = airline or country. Changed 2026-10-18, user order; code: `UN_CORE` in build.js, TA_LIB v24, appSrcFoot in canitakethis.html.)" (the third party is named in the links box, 8.21).
3. **BASED ON GLOBAL RULES**: no source link on the card; it shows the general rule most airlines/countries follow (airlines: "...We did not read X's own page for this yet..." or, when the page below carries a section read from the airline's own page: "X's own rules, read from its own page, are in the section below."). **HARD (user, 2026-10-18): BASED ON GLOBAL RULES appears ONLY when the card has no source link at all (not official, not unofficial). Any card that shows a source link is OFFICIAL or UNOFFICIAL (state follows the link, 8.28). A generic airline card therefore shows no airline-homepage link; it gets the link of the page we actually read when a section exists below.**
Each category keeps its original text after the sentence (8.28). The old wording ("The rule above is the general rule most airlines follow. Confirm the rule for X at the official source linked above." under a green OFFICIAL label, "These rules come from the official ... authority, linked above") is forbidden. Guards: `audit_source_label.js` (approved sentences, airline/plane), `audit_source_state.js` (old wording anywhere, OFFICIAL only on read rules), `audit_airline_state.js`. Code: `build.js` (airState, srcFoot, TA_LIB v21), `canitakethis.html` (appSrcFoot), `baggage_detail.js`, `airline_compensation.js`, `food_detail.js`.

### 8.33 Tab-row scroll arrows = full tab height (user order, 2026-10-18)
The left/right scroll arrows of the tab row (`.tabs-arrow`, created by `/airtabs.js`) cover the full height of the tab buttons on every page type (country, food, medication, pets, airline). Rule lives in `global_ui.css` (`html body .tabs-wrap .tabs-arrow{top:0;bottom:0;height:100%}`); the old per-page `bottom:22px` offset assumed a 22px row margin and made the arrows half height.

### 8.34 Phones: scrolling rows run edge to edge (user order, 2026-10-18)
Only the horizontally scrolling rows (tab row `.tabs-wrap .tabs` on every page type, home "Popular Travel Guides" `.hg-row`; the blog `.bcard-scroll` already did it) bleed to the screen edges on phones (max-width 640px): `margin:0 -18px` on the row, `padding:0 18px` inside, `scroll-padding` 18px, so the first item still starts at the page gutter. Nothing else on the page changes. No arrow buttons on touch (swipe). Rule lives in `global_ui.css`; guard `audit_tabs_arrow.js`.

### 8.35 Home page: show only the 10 most popular, "Show more" for the rest (user order, 2026-10-18)
The home page shows the first 10 airlines (popularity order `AIR_ORDER`) and the first 10 countries of "Country customs rules" (`CO_ORDER`), with a plain text button under each ("Show more airlines" / "Show more countries", turns into "Show fewer ..."). All links stay in the HTML (only hidden by CSS). Typing in the search box ignores the collapse and searches all airlines and countries; clearing it returns to the 10. Code: `build.js` home template (`.collapsed`, `.morebtn`), same on desktop and phone.

### 8.36 The app never shows an empty state after a category tap (user order, 2026-10-18)
Tapping a main option in the "What are you bringing?" app selects the FIRST of its inner options at once (`ensureDefaults()` in `canitakethis.html`): the first capacity / size chip, the first quick item chip (medication, food, sharp objects, sports gear, own-item list), Dog and its first size for animals. The verdict card shows immediately; the "Pick the battery capacity above" style empty state must not appear after a tap. Typeaheads and quick chips stay together (never remove a typeahead). Quick chips: food Cheese, Beef jerky, Chocolate, Apple, Eggs, Honey, Baby formula, Milk; sports gear adds Snowboard, Fishing rod, Yoga mat, Baseball bat; medication Advil, Tylenol, Sudafed, Benadryl, Melatonin, Adderall, Insulin.

**8.36 addendum (user order, 2026-10-18, HARD):** a selected quick chip or an auto-selected first option NEVER writes its name into the typeahead input: the input stays empty and shows its hint (placeholder, e.g. "Type a food name (e.g. beef jerky)"). Every typeahead in the app has the clear (x) inside the field (`wireClear`, `.tclear`, same look as the home search) and it shows only when the field has text.

**8.32 addendum (app, 2026-10-18):** the interactive app's airline (plane) cards keep their airline-website link in "Helpful sources" and, because the state follows the link, the footer says ✓ OFFICIAL SOURCE with the approved airline sentence. (The built airline pages under /airline/ are stricter: they show the link and OFFICIAL only where a page was read.)

### 8.37 Source ladder (user order, 2026-10-18, HARD)
Every page is built in this order and FINISHED at the first step that works: (1) official source read in full; (2) if the official page cannot be read for any reason (blocked, Cloudflare, 404, redirect, PDF, no entry), a reliable named third-party/unofficial source read in full, shown with the amber UNOFFICIAL footer ("The rule above is from an unofficial source, not the official rules...") and the "Unofficial sources" heading (`unofficial:true` in the `airline_topic_add.js` spec -> `TOPICS[..].unofficial`); (3) only when both fail, the global rules (BASED ON GLOBAL RULES, no link). A batch never ends with an "unreadable, skipped" list.

### 8.38 Airline Medication pages have the "Which medicine?" typeahead (user order, 2026-10-20, HARD)
Every airline Medication page carries the same typeahead as the country medication pages and the app: label "Which medicine?", hint "Type a medicine or ingredient name (e.g. Sudafed)", the clear (x) inside the field (8.36), suggestions from the app's medicine list (`MED_DB`), and "Check “x” anyway" for anything not in the list. A listed medicine shows THAT AIRLINE'S OWN card for its form (needles and syringes, liquid medicine, or pills), with the "Active ingredient" tag; an unlisted one shows the "No matches found" card with the airline's helpful sources. The chips and cards below stay as they are and are hidden while an answer is shown. While an answer for one medicine is shown, NO tab is selected (the Medication tab is only selected on the landing page, as on country pages); clearing the field selects it again. Code: `airline_med_typeahead.js` (called from `airline_compensation.js` render when `medStyle`). Guard: `audit_airline_typeahead.js`. Any new airline page type that has a typeahead in the app gets the same typeahead (Medication is the only one today).

**8.38 addendum (user order, 2026-10-20, HARD):** the SAME tab rule applies to the country medication and food typeaheads (`TA_LIB` in `build.js`, `_tabs(false)` on an answer): while the answer for one medicine/food shows, no page tab is selected; clearing the field selects the tab again. Verified-rule tags on medication answers (`MED_VER` in `canitakethis.html`) are ANSWER-FIRST and never ambiguous: "Allowed · up to 1 month, no permit" (not "Up to 1 month: no permit"), "Approval needed before you travel", "Certificate needed · small amount only". Guard: `audit_airline_typeahead.js` (second part).

**8.39 Tags and wording must match the verdict, everywhere (user order, 2026-10-20, HARD):** `audit_med_tags.js` runs the real answer code for every country x medicine and every country x food (about 10,000 answers) and fails on: an "Allowed ·" or green tag on a card that is not green; a red tag on a card that is not red; one medicine's answer naming another ("CBD oil contains ..." on the gummies); a "no prescription needed" card that tells the traveller to carry a prescription; and ANY difference between the app's answer and the country-page typeahead's answer for the same medicine and country. Prescription wording is always conditional ("if it is prescribed to you") unless the rule itself is "prescription needed". Add the guard to the deploy list.

**8.38 addendum 2 (user order, 2026-10-20, HARD):** ALL 85 food country pages have the "Which food?" typeahead, also the 32 verified pages (chips + cards). On a verified page a food is answered by the country's OWN topic card for that kind of food (strict mapping in `food_detail.js` `topicFor`: the card's label must name the kind of food, else a broad "any food" card of that country, else the "No matches found" card with the country's official links; never a neighbouring category, never the generic rule). Shared code: `page_typeahead.js` (used by the airline Medication pages and the verified food pages). Guard: `audit_airline_typeahead.js`.

### 8.40 The tag system (user order, 2026-10-20, HARD)
A tag exists ONLY to tell the eye which TYPE / CATEGORY / CLASS / SECTION / STATUS / GUIDANCE something belongs to, and it must be consistent: the same label always has the same colour, everywhere on the site (pages, typeahead answers, the app). A sentence, an instruction ("See the official rule", "Check ...") or an invented one-off label is not a tag: the detail belongs in the headline and the lines.
**Type tags** are written "Type · Name" and the colour belongs to the TYPE: Animal · Dog = purple; Ingredient · Ibuprofen and Medicine · x = blue; Food · Dairy = teal; Item · Knife = grey. Plain grey is also used for blog topic tags and the scope label "PER PASSENGER".
**Status / guidance tags** are a fixed vocabulary (the colour belongs to the label):
- green = allowed / success: Allowed, Cabin OK, Checked OK
- amber = a condition applies, depends on the context: Limit applies, Prescription needed, Documents needed, Approval needed, Declaration needed, Controlled medicine, Depends, Cabin only, Cabin possible, Checked only, Cargo only
- red = not allowed / prohibited: Not allowed, Not in cabin
A card may carry several condition tags (e.g. Prescription needed + Limit applies); the amount, period and exact paper are written in the lines below. Single source of truth: `TAG_TYPE` / `TAG_STATUS` and the helpers `tgT(type,name)` / `tgS(label)` / `tgM('A|B')` in `canitakethis.html`; the country-page typeahead gets them through `D.tagReg`; `page_typeahead.js` through `tagT`. Verified-rule data (`MED_VER` `tag:`, `MED_NOTE_TAG`) uses only vocabulary labels separated by |. Adding a label means adding it to `TAG_STATUS` (one colour) AND to this list. CSS: `.tag-purple/.tag-blue/.tag-teal/.tag-amber/.tag-green/.tag-stop/.tag-neutral` in `global_ui.css`. Guard: `audit_tags.js` (every tag on every built page, every country x medicine and country x food answer, no literal tag objects in the code).

### 8.41 One chip name per kind of card on the airline Medication pages (user order, 2026-10-20, HARD)
The chips under "What are you bringing?" use ONE name per kind of card on every airline: Pills & tablets, Liquid medication, Insulin & syringes, Cold medication, Medical devices, Allergy medication, Controlled medication, Flying abroad. EVERY airline page shows the same four base chips first (Pills & tablets, Liquid medication, Insulin & syringes, Cold medication): when the airline's pages say nothing about one, that chip's card is the site-wide unknown state (status "Check the source") naming the airline and the kind, never "Not published" and never a merged "other" card; the page opens on the first card that has a real answer. The names are enforced in `airline_medication.js` (`CHIP`) and by `audit_airline_typeahead.js`. A genuinely airline-specific scenario (Medical cannabis, Dutch opiate law, Flying to the UAE ...) keeps its own chip.

### 8.42 Verdict words: five plain answers, everywhere (user order, 2026-10-20, HARD)
The big title of every verdict card is ONE of these, the same on every page type (airline, country, food, pets, app, typeahead): **Allowed** (green), **Some rules apply** (amber), **Not allowed** (red), **No clear answer** (blue-grey: the source says nothing, so ask the airline or the official authority), **No matches found** (grey: the item is not in our list); plus **Depends on the destination** on an airline's "Flying abroad" card. Never "Check the source", "Check first", "Check the destination", "Not published". The specific condition ("Carry-on + prescription", "Show your certification") is the small line under the title, and the full answer is the headline. Single definitions: `VLABEL` in `canitakethis.html` and `build.js`, the copy inside `TA_LIB`, and `VERD` in `airline_medication.js`. Guard: `audit_tags.js` (verdict words).

### 8.43 "Official source" does not mean "has the answer": the source ladder applies PER CARD (user order, 2026-10-20, HARD)
A card never links to a page that says nothing about its question, and never claims "official" for an answer the airline did not give. For every airline Medication card the airline's own pages (any page of its site, not only the first one read) are searched first; if none answers, the card is filled in this order: (1) the airline's OWN other page (OFFICIAL footer, data in `air_med_own.js`); (2) the regulator or airport authority of the airline's home regime that really answers it (amber UNOFFICIAL footer + link, data in `air_med_fill.js` REG, e.g. TSA, GOV.UK, CATSA, EU Commission, Incheon, Hong Kong CAD, Changi, Dubai/Abu Dhabi airports, Suvarnabhumi, AICM); (3) only then "BASED ON GLOBAL RULES" (no link; one short card in plain words, three wordings picked by the airline's name so empty pages are not copies of each other; `GLOBAL` in `air_med_fill.js`). The "Flying abroad" card is always "BASED ON GLOBAL RULES" (the airline's page does not give it). Every added source is read in full on the day (the line in the card is a line of that page). The list of cards still on global rules is the research backlog: each new page read moves a card up the ladder.

### 8.44 Popular suggestions in every typeahead (user order, 2026-10-21, HARD)
Clicking (or tabbing into) an EMPTY typeahead field opens its suggestion list with the 5-6 most searched items under a small "POPULAR" heading (`.sughead`, in `global_ui.css`); the hint (placeholder) stays until the user types. Typing replaces the list with the normal matches; clearing (x) shows the popular list again; a click outside or Escape closes it while the field is empty. Picking one behaves exactly like picking a typed match. Code paths (all four carry it): the app (`renderItemSuggest/renderSoloSuggest/renderAniSuggest(pop)` in `canitakethis.html`; medicines use `ITEMCFG.med.pop`, other categories use their `quick` list; animals Rabbit, Parrot, Hamster, Guinea pig, Ferret, Turtle), `page_typeahead.js` (airline Medication pages, verified food pages), `TA_LIB` in `build.js` (country medication and food pages).
Lists: medicines Tylenol, Ibuprofen, Melatonin, Benadryl, Adderall, Sudafed (demand research 2026-10-20, MEDICATION_DEMAND_RESEARCH.md); food Cheese, Beef jerky, Chocolate, Eggs, Honey, Milk. NEVER list an item the page cannot answer: on `page_typeahead` pages only items that have a card are shown, and when fewer than 3 popular ones are answerable the list is titled "Suggested" and filled with the page's own answerable items. Opening the list from code (e.g. `focusPicker()` after choosing a category) is forbidden: only a user click or focus opens it (`window._progFocus`). Guard `audit_typeahead_popular.js`.

### 8.45 Ticket label = the page's own category (HARD, 2026-10-21)
The grey label on the right of a ticket's route line must name the page's own category (COMPENSATION, WI-FI, CUSTOMER SERVICE, MEDICATION; country pages: ENTERING + country + flag). The shared renderer in airline_compensation.js must never default to another category's label. Guards: `audit_ticket_labels.js` (airline pages), `audit_country_tickets.js` (country pages).

### 8.46 "Probably worth knowing..." under an app card (HARD, 2026-10-21)
No button inside a verdict card that sends the reader elsewhere. Under the Medication/Food card of the home app, a `.worth` section (20px title "Probably worth knowing...", about 46px below the card, 16px above the page footer block) lists question links (`.qlink`: accent colour, no box, underline on hover): 1) "Can I bring <item> into <country>?" (switches to Into the country), 2) a relevant article when we have one (`WORTH_ART` in canitakethis.html; medication: pill organizers vs original bottles; food: food at security vs customs). Applies to every app card that had the old button (Medication and Food, live and fallback render paths); no other page type had it.

### 8.47 Home app spacing (HARD, 2026-10-21)
Gap from the last element under a verdict card (card or the "Probably worth knowing..." section) to "Can I take this? Know before you pack." is 68px for every category and mode. Section labels (`.slab`) have 32px above them (16px for the first one, "Where in your bags?"); the chip row above an input (`#itemQuick`, `#dogSize`) has 18px below it.

### 8.48 One section = one look on every page (HARD, 2026-10-21)
The "Can I take this? Know before you pack..." SEO section (search box, popular airlines, countries, On the plane, footer links) is generated ONCE (home page, build.js) and the app page (/app/) takes that exact block from the built home page. Never keep a second hand-written copy of a section. Guard: `audit_home_app_seo_block.js`.

### 8.49 Preset chips go BELOW the typeahead; generic hints; one name "Pets" (HARD, 2026-10-21)
- On every typeahead the preset/quick chips sit BELOW the input, never above it (home app: `#itemQuick`, `#animalChips`, `#dogSize`; static pages show popular items inside the dropdown). Gap input-to-chips 18px, size chips 9px under Dog/Cat.
- Placeholder hints are general, not an extra ("Other animal"): the animal input says "Which animal do you want to travel with?".
- The animals category is called **Pets** everywhere (country pages tab, home app tab). Reason (Google autocomplete 2026-10-21): "bring pets into the uk" and "traveling with pets airline" are predicted, "animals into the uk" returns nothing and "animals on a plane" returns movies/games; earlier demand check: pet 56 vs animal 1. Labels inside the Pets view may still say "animal" where it means a non-dog/cat species.

### 8.50 Home app: no empty states, no barcode button, "name" in hints (HARD, 2026-10-21)
- A verdict card is never replaced by an empty state ("How big is your dog?", "Pick or type..."): every tab in both modes opens with a default (first quick item; Dog = Small, Cat) via `ensureDefaults()`, also when switching mode.
- The "scan barcode" button and note are removed until scanning really exists.
- Item typeahead hints end the noun with "name": "Type a food name (e.g. beef jerky)", "Type a medicine or ingredient name (e.g. Sudafed)", "Type your gear name (e.g. fishing rod)", "Type a sharp object name (...)", "Type any large item name (...)". Same text on the app, airline Medication pages and country Food pages.

### 8.51 "Read the full guide" offers only articles about the SAME topic (HARD, 2026-10-22)
- RULE (user, 2026-10-22): an offered article must have CONTEXT to the page (e.g. a carry-on/baggage page may offer an article on liquids in carry-on). Same topic is not required, context is.
- Plants & seeds pages showed a FOOD article (no context). A category page may only offer articles about its own category; no article for the topic = no block (BLOG_LINKS in build.js, plants = []).
- Guard `audit_readmore_topic.js` holds the allowed articles per country category page (plants, food, alcohol, tobacco, cash, vaping, medication). A new article for a category: add it to BLOG_LINKS AND the guard. Never fill a block with a "close enough" article.

### 8.52 Trip header: Airline | Leaving from | Destination (HARD, 2026-10-24, Trip check phase 1)
- The home app and /app/ trip header has THREE pickers in this order: Airline, Leaving from, Destination (one row). Phone (up to 640px): Airline and Leaving from share the first row, Destination is a full-width row below.
- `S.from` is an ISO country code (all 247 countries of the IANA zone.tab are selectable, the 85 destination countries listed first). Default = country of the device timezone (embedded `TZC`), then browser language region, then US. The user's choice lasts only while the tab is open (`citt_from` in sessionStorage, always in try/catch; user order 2026-11-29); a new visit starts from the current location again. It is never derived from the airline.
- Same picker as Airline/Destination (panel + search), plus clear (x), hint "Type a country name", Enter picks the first option. Domestic (From = Destination): the "Can I bring X into <country>?" link is hidden.
- Static country/airline/blog pages are not touched. Guard: `audit_trip_from.js`.

### 8.53 [SUPERSEDED by 8.58/8.59: no cards under the answer, data only in the Trip check sheet] "Leaving from" screening rules in the app (HARD, 2026-10-24, Trip check phase 2)
- Plane mode, Medication, a listed medicine: under the verdict card a block "Leaving from <flag> <country>" shows the airport-security rule of the DEPARTURE country (rows: Pills & tablets / Liquid medication / Insulin & syringes, Cold medication only when we have it). The airline's home country is never used for this block.
- Data = `DEPMED` between markers in canitakethis.html, written by `gen_depmed.js` from the regimes read in full on the official regulator/airport page (`air_med_fill.js` REG, 40 countries: EU members, SE, FR, NO, GB, CA, US, KR, HK, SG, AE, TH, MX, OM, JP, BR). Each row = verdict word (Allowed / Some rules apply / Not allowed), the rule in our words, the official link, the approved OFFICIAL SOURCE sentence.
- No data for the country or the kind: row "No clear answer for <country> yet" (never hidden, never green by guess). Do not add a country without an official page that was read; Israel: the IAA pages have no medication rule (2026-10-24), stays "No clear answer".
- Guard: `audit_depmed.js` (run `node gen_depmed.js` before `node build.js`).

### 8.54 [SUPERSEDED by 8.58/8.59 for the card; the picker and CONN data stay] Optional connection ("Connecting in") (HARD, 2026-10-24, Trip check)
- Under the trip header: link "+ Add a connection" opens a row "Connecting in" (picker: hub airports with an official transfer page first, then every country as "other airports"); "Remove connection" clears it. Not remembered between visits (trip-specific).
- A connecting passenger is screened again at many hubs, and the hub's rule can differ from the departure and the airline (Heathrow 2 L, Frankfurt transfer checkpoints 100 ml, Istanbul/Changi screened again). Block "Connecting in <hub>" appears in plane mode, carry-on only, on Liquids, Perfume & aerosols and Medication (a listed medicine). Same row design as 8.53.
- Data `CONN` between markers, from `gen_depmed.js`; a hub is added ONLY from its own official page that was read and says what happens to a connecting passenger (IST, LHR, FRA, SIN on 2026-10-24). A hub or country without data: "No clear answer for connecting in X yet", never hidden, never green by guess. Doha, Dubai, Abu Dhabi, Schiphol: pages did not state the transfer rule (Schiphol 403), not added.
- Guard: `audit_depmed.js`.

### 8.55 [SUPERSEDED by 8.58/8.59: block removed, data feeds the sheet] "Leaving from" block also on Liquids and Perfume & aerosols (HARD, 2026-10-24)
- Plane mode, carry-on only: Liquids and Perfume & aerosols tabs show the same "Leaving from" block with the departure country's carry-on liquids rule (`LIQDEP`, from `gen_depmed.js`): US (TSA), GB (GOV.UK), CA (CATSA), JP (MLIT 2008 Q&A), MX (Mexico City airport), HK, SG, KR, TH, AE (Dubai airports), EU members (European Commission page; DE adds Frankfurt CT-scanner 2 L rule). Every other country: "No clear answer for <country> yet". Not on Checked, Alcohol, Power bank.
- New country = read its own official page first (BR, IL pending: ANAC page blocked by a human check, IAA pages state no liquids rule, 2026-10-24).

### 8.56 [SUPERSEDED by 8.58/8.59: block removed, data feeds the sheet] "Leaving from" block on Power bank (HARD, 2026-10-24)
- Plane mode, carry-on only: the Power bank tab shows the same "Leaving from" block with the departure rule (`PBDEP`, from `gen_depmed.js`): SG (Changi, two per person from 15 April 2026), HK (CAD packing tips, rev 28 March 2026), KR (Korea.net, two from 20 April), JP (MLIT list updated 24 April 2026, total 2), GB (UK CAA, from 27 March 2026), US (FAA PackSafe). Every other country: "No clear answer for <country> yet". China (CAAC) is not added: its page covers domestic flights only.
- These rules change fast: every row names its date, and a country is added only from its own authority's page. Guard `audit_depmed.js`.

### 8.57 [OLDER LAYOUT, see 8.59 for the final one] Trip check sheet (HARD, 2026-10-24, redesigned after his mockup)
- Entry = a "Trip check" icon button inside the colored strip of the answer card (top right), never a separate bar. Shown only for item answers: plane Medication, Food, Vape, Power bank, Liquids, Perfume; country Medication, Food, Vape, Plants. Never on Bag info, Alcohol, Sharp, Sports, Lighter, Pets, Cash, Tobacco.
- Overlay sheet "<Item> trip check": close X always visible (also Esc and scrim), focus trapped and returned. NO warning/overall banner. Under the title one trip line: [From] -> [Airline] -> ([Connection] ->) [Destination] + "Change trip details", which opens the pickers INSIDE the sheet; nothing in the sheet closes it or throws the user back to the app.
- Sections as in his mockup: plane icon + "Leaving <country>" (rows per kind), airline logo + "<Airline> check in" (Carry-on, Checked suitcase), "Connecting in <hub>", plane + flag + "<Country> country entry" (customs row). Row = icon, label, verdict word with icon (green Allowed, amber Some rules apply, red Not allowed, grey No clear answer), arrow; tapping a row expands the details and the official link inline.
- Rows reuse the same data and verdict functions as the cards (tripVerdict, DEPMED/LIQDEP/PBDEP/CONN). Taps = gtag trip_check_open / trip_check_row. Guard audit_tripcheck.js.

### 8.58 One card, one answer; Trip check links (HARD, 2026-10-24, supersedes the "Leaving from" cards of 8.53-8.56 and the connection card of 8.54)
- Under the answer card there are NO extra cards ("Leaving from", "Connecting in", worth-knowing excluded). Departure and connection rules (DEPMED, LIQDEP, PBDEP, CONN) appear ONLY as rows in the Trip check sheet. Guard `audit_depmed.js` fails if depBlock/connBlock return.
- Trip check sheet: header = title + X close (NOT a back button); every arrow in the sheet (row arrows, trip-line arrows) is the DS arrow VECTOR (arrow-left mirrored), never a text arrow; three stages always: "Leaving {Country}", "{Airline} check in" (+ Connecting), "{Country} customs" with a customs-officer icon (row = item name; "No clear answer" and not clickable when we have no customs rule). Carry-on trolley and suitcase icons have small wheels.
- Links: "Change trip details" closes the sheet and scrolls to the trip pickers; every row arrow closes the sheet and goes to the relevant page (airline topic page, country entry page, the official source for leaving/connecting rows in a new tab, else the card in the app). Nothing is re-created inside the sheet.

- **Trip check never says "No clear answer" (HARD, 2026-10-24, capitals).** Every row has one of three answers: Allowed / Some rules apply / Not allowed. Ladder: official source of that country/airport -> unofficial -> BASED ON GLOBAL RULES (the general answer of the card). A leaving or connecting row without country data takes the status of the general card; a customs row for a tab without customs rules (Liquids, Perfume, Power bank) is Allowed by the global rules; an unknown status is shown as Some rules apply. Guard audit_tripcheck.js fails if the sheet can render 'info'.

- **Trip check layout = his mockup 7.webp, exactly (HARD, 2026-10-24).** No trip line on top. Title (Space Mono, muted) + X, divider; then sections: small uppercase label (LEAVING FROM / FLYING WITH / CONNECTING IN / ARRIVING IN), flag or airline logo + bold name, rows `icon  label | verdict word + check-circle ........ arrow` (arrow right-aligned, DS vector); rows Carry-on and Checked suitcase (trolley and suitcase icons with wheels); ARRIVING IN has one Customs row with the officer icon. Footer after a divider: yellow Space Mono note + blue "Change trip details" link (closes the sheet, scrolls to the pickers). Do not add or move anything.

- **Trip check order and wording (HARD, 2026-10-24, supersedes the order above):** FLYING WITH (airline logo + name; Carry-on, Checked suitcase) -> LEAVING FROM (flag + country; ONE row "Carry-on & security check": the suitcase is already checked) -> CONNECTING IN (optional, same row) -> ARRIVING IN (flag + country; ONE row "{Country} customs" with the officer icon). Every row has an arrow; a customs row without a specific page opens the country page /country/<slug>/. Footer note: "Make sure trip is defined properly." + "Change trip details". Icons: one clean 24px line set (trolley and suitcase with wheels, security shield, officer), no section icons.

- **QA 2026-10-24 findings fixed:** (1) AICM "special medical needs" page cited by the Aeromexico/Volaris medication pages and the MX departure rule returned 404 and the current official AICM passenger guide (2023) is stricter: syringes with needles only with a prescription for diabetes or allergies. Pages and regime rewritten from that guide; unreadable claims (bag exemption, oxygen) removed. (2) Trip check sheet rows wrap on phones; feedback button hidden while the sheet is open; the Trip check button is not shown when the sheet would be empty (domestic plants).

- **Trip check customs row targets (HARD, 2026-10-24):** Medication -> the exact medicine page `/medication/<brand>/<country>/` when it exists (MEDPAGES, generated from disk by gen_depmed.js), else `/medication/into/<country>/`; Food `/food/<country>/`; Vape `/country/<country>/vaping/`; Plants `/country/<country>/plants-seeds/`; Liquids and Perfume `/country/<country>/alcohol/` (duty-free liquids allowance); Power bank `/country/<country>/`. Airline rows -> `/airline/<airline>/<topic>/`. QA must check that the target is the RELEVANT page, not only that it returns 200.

- **Trip check links are ALWAYS our own pages (HARD, 2026-10-24, capitals):** never an external source. Flying with, Leaving from and Connecting rows -> our airline topic page `/airline/<airline>/<topic>/` (carry-on and security rules), else the answer card in the app; Arriving in -> our country/medicine page. Never fake or create a page or a rule to fill a gap. Guard audit_tripcheck.js fails on any external target.

- **Trip check overlay motion and scrolling (HARD, 2026-10-24):** opens with a 300 ms animation (phone: slides up from the bottom and fades; desktop: fades and rises slightly; scrim fades; none with prefers-reduced-motion). No scrollbar is ever visible at rest: the native bar is hidden and, only if the content needs scrolling, a thin 4px thumb (#2F416A, DS default colour) fades in while the user scrolls and fades out ~0.9 s after. No layout shift.

### 8.59 TRIP CHECK: CURRENT TRUTH (session 41 end, 2026-10-24; if anything above contradicts this, THIS wins)
- **Where:** main app only (home and /app/, built from canitakethis.html). Header pickers Airline | Leaving from | Destination (+ optional "Add a connection"). Never touch static pages for this feature.
- **Button:** icon "Trip check" inside the colored strip of the answer card (top right); item answers only (plane Medication, Food, Vape, Power bank, Liquids, Perfume; country Medication, Food, Vape, Plants); hidden when the sheet would be empty.
- **Sheet (his mockup 7.webp):** overlay, title "<Item> trip check" + X (no back button), no banner, no trip line. Stages in this order: FLYING WITH (airline logo + name; Carry-on, Checked suitcase) -> LEAVING FROM (flag + country; one row "Carry-on & security check") -> CONNECTING IN (optional, same row) -> ARRIVING IN (flag + country; one row "<Country> customs", officer icon; hidden only for domestic). Row = icon, label, thin divider, verdict word + check circle, DS arrow at the far right. Footer: yellow Space Mono "Make sure trip is defined properly." + blue "Change trip details" (closes the sheet, scrolls to the pickers). 300 ms open animation, hidden native scrollbar with a thin thumb only while scrolling.
- **Answers:** three words only (Allowed / Some rules apply / Not allowed), never "No clear answer". Gaps follow the ladder OFFICIAL -> UNOFFICIAL -> BASED ON GLOBAL RULES: a row without data takes the general card status.
- **Links:** ONLY our own pages (airline topic page, medicine/country page, or the answer card in the app). Never external, never a new page, never a new rule. Targets are checked for relevance AND existence.
- **Data:** `gen_depmed.js` writes DEPMED, LIQDEP, PBDEP, CONN, MEDPAGES into canitakethis.html; new data only from an official page that was read; guards `audit_trip_from.js`, `audit_depmed.js`, `audit_tripcheck.js`. The departure/connection data only sets the verdict words of the Leaving/Connecting rows (details are not displayed).
- **Icons:** clean 24px line set; carry-on trolley and suitcase have wheels; security shield; customs officer. 14px font floor everywhere.

### 8.60 Body links in light mode (session 43, 2026-10-25)
Links inside `.prose` (guides and blog articles) use `--accent`, which is #1E86D6 on the light page (#ECEAE1) = 3.2:1, below WCAG AA. `global_ui.css` sets `[data-theme="light"] .prose a{color:#0B63B0}` (5.0:1). Dark mode keeps the accent (8.6:1). Do not remove. The "Read the full guide" card (8.16) was already AA (links 15.9:1 light, 8.6:1 dark, heading 5.5:1).

### 8.61 Airline top card label must match the body (user order, 2026-10-25, HARD; extends 8.32)
When an airline page's topic section says the airline's own rule was taken from an unofficial source (TSA, IATA, other), the top card shows `⚠ UNOFFICIAL SOURCE`, links that unofficial source in "Helpful sources", and its last line says "Not taken from <airline>'s own pages." Never `✓ OFFICIAL SOURCE` / "From <airline>'s own published rules" on such a page. Generator: `card()` in `airPlaneShell` (build.js, `_UNO`). Guard: `audit_card_label_consistency.js`. The link label stays "Official guidance" (8.21 guard).

### 8.62 A card never points to "the official source below" without a source link (user order, 2026-11-08, HARD; extends 8.28 / 8.32 / 8.61)
- If a country card (food, medication, pets) has no source link (footer BASED ON GLOBAL RULES), its lines must not say "Check the rule for X at the official source below". Generator: `card()` in `build.js` and `srcPtr()` in `canitakethis.html` rewrite it to "We have no official source to link for X, so check with the authority there before you travel".
- Guard: `node audit_source_pointer.js` (fails on any card with that phrase and no `class="hitem"` link). Proven: 69 pages failed on the old build (48 food, 21 medication), 0 on the new one. Run before every deploy.

### 8.63 Home page first-visit screen (user mock-up, 2026-11-29)
First visit to `/` only: headline, one sentence, 4 step boxes in one row with arrows between them (under 640px the row scrolls sideways to the screen edge, 116px boxes; scrollbar hidden on touch; 40px above and 36px below the divider), "Start here" with "Show everything", then Airline / Leaving from / Destination ("Country name..." field) and "+ Add a connection". Picking the destination opens the full page in place (same URL, no redirect, no Next button); with no airline selected the airline list opens first. Guides and the text and link blocks are hidden until the full page opens; only the footer stays, below the first screen (user order 2026-11-29). Returning visitors get the full page with a "How it works" link, on the same line as "+ Add a connection", vertically centred. `?intro=1` forces the screen, `?intro=0` skips it. Default airline = the leading airline of the "Leaving from" country (`AIR_HOME`), otherwise (unlisted country, or location not certain) "Select airline". Code: `canitakethis.html`.

### 8.32 Airline "Baggage fees" tab (user-approved mockup 2026-12-27)
- Second tab after Baggage, only for airlines in `airline_baggage_fees.js` (`PAGES[slug]`); URL `/airline/<slug>/baggage-fees/`. Tab key `fees` in `airTabs`; page built by `airShell({fee})` in build.js.
- Order: verdict card (amber, plain label such as "Cabin bag free, checked bag paid", with the 8.31 Helpful sources block inside the card) -> main fee table with filter chips (`.chips`, All fees / Cabin bag / Checked bag / Extras, only when the table has 2+ groups) -> extra tables -> 8.2 callout "How to pay less" (💡) -> open Quick answers (h3 + p, NEVER collapsible) -> "Checked <date>" line.
- Table = `.bd-t` (left-aligned, bold row labels, light 300 cells). First column header is "Bag or item", second "Booked in advance" (or the airline's own split: fare, Ben Gurion, abroad).
- Numbers are copied from the airline's verified `baggage_detail*.js` entry only. A price the airline does not list is shown as "Not listed", never guessed.
- Spacing between list items in callouts and fee-page lists is .75em (the baggage pages' .4em was judged too tight by the user; global roll-out of .75em and a site-wide body-text weight of 300 is still open, not applied).
- No emoji flags in headings (use 🏠 for domestic).
