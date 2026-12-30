# Quality Assurance Report

**Build:** HRB Auto Shipping static website  
**QA date:** 2026-12-30  
**Scope:** Final build — all pages, responsive layouts, interactive components, forms and asset integrity.

---

## 1. Test environment and method

- **Server:** Local static server (`python -m http.server 4173 --bind 127.0.0.1`) serving the project root over HTTP.
- **Browser:** Headless Chrome 159 driven via the `agent-browser` CLI (CDP). The CLI was installed locally into the session scratchpad only — nothing was added to the project or global npm.
- **Viewports tested:**
  - Desktop: **1440 × 900**
  - Mobile: **390 × 844**
  - Extra spot checks: **768 × 1024** (tablet) and **1081 × 820** (just above the desktop-nav breakpoint).
- **Pages covered (12):** `index.html`, `about.html`, `services.html`, `services/roro-shipping.html`, `services/container-shipping.html`, `services/other-services.html`, `process.html`, `destinations.html`, `faq.html`, `quote.html`, `contact.html`, `404.html`.

Each page was checked in the browser for:

1. Horizontal overflow (`document.documentElement.scrollWidth` vs `window.innerWidth`), including elements that might cause it.
2. Broken images (`!img.complete || img.naturalWidth === 0`), missing `alt` text.
3. Remaining `data-lucide` placeholders (0 expected — every icon replaced by an SVG).
4. Uncaught page errors (`errors`) and console errors (`console`), cleared per page.
5. Structural sanity: exactly one `<h1>`, meta description present, no duplicate IDs, no empty accessible links.
6. AOS behaviour, verified in both motion modes (see §4 #7–#8): with normal motion (`prefers-reduced-motion: no-preference` emulated), below-fold elements start at `opacity: 0` with a translate transform and animate to `opacity: 1` / identity; with reduced motion (the system default on this machine, and also emulated explicitly), they start at `opacity: 0` with `transform: none` and fade to `1` over 280 ms. `.aos-animate` is added in both cases.
7. Full-page screenshot saved to `research/screenshots/` (`<page>-desktop.png`, `<page>-mobile.png`).

In addition, a static source audit verified that every relative `href`/`src` resolves to a local file, there are no external runtime dependencies, no duplicate IDs within a page, and all 39 unique `data-lucide` icon names exist in Lucide v0.460.0.

---

## 2. Results summary

| Check | Result |
|---|---|
| Page sweep — 12 pages × 2 viewports (24 runs) | **PASS** — 0 horizontal overflow, 0 broken images, 0 unrevealed AOS elements, 0 icon placeholders, 0 console/page errors on every run |
| AOS — normal motion (12 pages) | **PASS** — below-fold elements start `opacity: 0` + translate, animate to `opacity: 1` / identity over 650 ms; 0 console errors; see §4 #7–#8 |
| AOS — reduced motion (12 pages) | **PASS** — below-fold elements start `opacity: 0` with no transform, fade in over 280 ms; 0 console errors; all 12 pages initialise their `[data-aos]` elements (`aos-init` counts match) |
| CTA backgrounds — 10 CTA bands × 2 viewports | **PASS** — each band's local free-source background photo loads, covers the section (`object-fit: cover`), and keeps text/buttons legible under the gradient overlay; 0 console errors |
| Page-hero backgrounds — 11 inner-page heroes × 2 viewports | **PASS** — every hero's local free-source photo loads, covers the section (`object-fit: cover`), carries descriptive alt text, and keeps text legible under the gradient overlay; the 4 previously plain heroes (404, Contact, FAQ, Quote) verified on desktop and mobile; 0 console errors |
| Destination country dropdown | **PASS** — `#qDestination` is a native `<select>` populated from local `js/countries.js` with 249 ISO 3166-1 country/territory names in alphabetical order plus a placeholder; empty submit shows "Please select the destination country.", selection appears in the success summary, reset returns to the placeholder; no overflow at desktop or mobile; 0 console errors |
| Static link & asset integrity | **PASS** — all local links/images/scripts/fonts resolve; no external URLs at runtime |
| Icon name validation (39 unique icons) | **PASS** — all present in bundled Lucide v0.460.0 |
| Meta / SEO basics | **PASS** — unique `<title>`, meta description and a single `<h1>` per page |
| Tablet 768 px (6 representative pages) | **PASS** — no overflow; nav collapses to hamburger |
| Desktop nav at 1081 px | **PASS** — 7 nav items stay on one row, no wrap or overflow, hamburger hidden |
| Interaction suite | **PASS** — 31 / 31 checks |
| Forms (validation, success, reset) | **PASS** — see below |
| Console cleanliness across interactions | **PASS** — no uncaught exceptions |

---

## 3. Interaction checks (31 / 31 passed)

**Header / services dropdown (desktop)**
- Initially closed (`aria-expanded="false"`, hidden).
- Pointer click opens: `aria-expanded="true"`, menu visible, 4 links present.
- `Escape` closes the menu and returns focus to the toggle button.
- Click outside closes the menu.

**Destinations region filter**
- 6 region panels shown by default.
- Selecting "Africa" leaves only the Africa panel visible and sets `aria-pressed="true"` on that button.
- Selecting "All regions" restores all 6 panels.
- Filter also verified on mobile.

**FAQ accordion (native `<details>`)**
- Clicking a question expands the answer (body height > 0), clicking again collapses it.

**Quote page & prefill**
- `quote.html?method=container` preselects **Container**.
- `quote.html?method=roro` preselects **RO-RO**.
- Destination country is a native dropdown populated with 249 ISO 3166-1 countries and territories plus a placeholder, from the local `js/countries.js` data file (no external requests).
- Empty submit: 6 required fields flagged (destination, make, model, condition, name, email), inline error messages displayed (destination reads "Please select the destination country."), first invalid field focused (`qDestination`), no success panel shown.
- Invalid email triggers the format message while other fields remain valid.
- Valid submit: form hides, success panel is revealed and focused; summary shows destination `Kenya — Mombasa`, vehicle `Toyota Land Cruiser Prado 2018 × 2`, method `Container`, name and email.
- "Send another request" restores the form, clears invalid states and focuses the first field (`qDestination` returns to the placeholder).

**Contact form**
- Empty submit: 3 errors (name, email, message), focus moves to `cName`.
- Short message (< 10 chars) triggers the minlength error message.
- Valid submit: success panel revealed and focused with name, topic and email summary.

**Mobile navigation (390 × 844)**
- Toggle opens panel: `hidden=false`, `is-open`, `aria-expanded="true"`, `body.no-scroll` applied, first link ("Home") focused, panel fills the viewport under the header.
- `Escape` closes the panel, removes scroll lock, sets `aria-expanded="false"`, and returns focus to the toggle.
- Header (logo + close button) remains visible above the open panel.

**Mobile comparison table**
- `.table-scroll` is scrollable (660 px table inside a 350 px wrapper) while the page itself has no horizontal overflow.
- Mobile-only scroll hint is displayed above the table.

**Mobile quote error state**
- Empty submit shows 6 field errors, is readable, and causes no overflow.

---

## 4. Issues found during QA and resolved

| # | Issue | Fix | Verification |
|---|---|---|---|
| 1 | **Services dropdown closed immediately on click after hover.** On hover-capable desktop, moving onto the menu opened it via `mouseenter`; the click that followed toggled it closed. | Added a hover-open timestamp guard in `js/main.js`: a click within 400 ms of a hover-open keeps the menu open; later clicks toggle normally. | Pointer-click open, `Escape`, and outside-click tests pass. |
| 2 | **Mobile menu overlay covered the header.** The overlay is nested inside `<header>` with `z-index: 150`, painting over the `.navbar` (no z-index), hiding the logo and close button. | `.navbar { position: relative; z-index: 210; }` in `css/styles.css` so brand/toggle stay above the overlay. | Re-shot `qa-mobile-nav-mobile.png` — header, CTA and close icon are visible. |
| 3 | **Mobile comparison table lacked a scroll cue** (third column clipped at 390 px). | Added `.table-hint` paragraph above the table, shown at ≤ 760 px. | `qa-methods-hint-mobile.png` + computed display check. |
| 4 | **Unbalanced 6-card grids** (4 + 2 cards on desktop) on home, services, RO-RO and container pages. | Changed `.steps` to `minmax(320px, 1fr)` (3 × 2 at desktop) and added `.features-grid--3` for the services building-block grid. | Visual re-review of refreshed screenshots. |
| 5 | **About page had no photography; `vehicle-inspection.jpg` was unused.** | About page hero now uses `assets/img/vehicle-inspection.jpg`. | Refreshed `about-desktop.png` / `about-mobile.png`. |
| 6 | **Image intrinsic `width`/`height` hints did not always match the files** (e.g., portrait truck marked landscape). | Corrected attributes: `inland-truck` 1200×1640, `container-ship` 1400×840, `open-sea` 1400×881, hero 1920×1279. | Full sweep + interaction suite re-run on the final files after this change (results above). |
| 7 | **AOS animations were suppressed site-wide.** `<html class="no-js">` was never removed, and the fallback rule `.no-js [data-aos] { opacity: 1 !important; transform: none !important; }` overrode AOS's hidden start state and transforms — elements appeared with no motion even though AOS initialised and added `.aos-animate`. | `document.documentElement.classList.remove("no-js")` is now the first step in `js/main.js`. The fallback still applies if JavaScript never runs; if the AOS library is missing, `data-aos` is stripped so content stays visible. | With `set media light no-preference` emulated: home has 33 `[data-aos]` elements; above-fold are at opacity 1; below-fold start at `opacity: 0` with translate (`matrix(...,-100/100)`); sampled mid-transition at `opacity: 0.54`; settled at `opacity: 1` / identity with `aos-animate`. 0 console errors across all 12 pages. |
| 8 | **On systems with reduced motion enabled, AOS was stripped entirely — no animation at all.** This machine reports `prefers-reduced-motion: reduce` because Windows "Animation effects" is off, so the initial QA never exercised the animated path and the site showed no motion. | AOS now initialises in both modes. Under reduced motion, `js/main.js` uses a 300 ms duration and `css/styles.css` removes transforms and restricts the transition to `opacity`, giving a 280 ms fade-in with no translation or scale; normal motion keeps the 650 ms fade-up/slide. | Measured on `index.html`: system default/reduced → `transform: none`, opacity 0 → 0.78 mid → 1, transition `opacity 0.28s`; normal motion → translate matrix → identity, opacity 0 → 0.29 mid → 1, `0.65s`. All 12 pages: `aos-init` counts match `data-aos` counts, 0 console errors; 24/24 sweep and 31/31 interactions re-run under reduced motion. Screenshots `qa-aos-reveal-reduced-desktop.png`, `qa-aos-reveal-motion-desktop.png`. |
| 9 | **Select chevrons vanished when invalid or focused.** `.input:focus` and `.field.is-invalid .input` used the `background` shorthand, which wiped the arrow image on `select.input`. | Switched both rules to `background-color` so the dropdown arrow persists in default, hover, focus and invalid states (applies to all selects, including the new destination country dropdown). | Screenshots `qa-destination-dropdown-desktop.png` / mobile show the arrow in the invalid state; selected/focused state and the full 24/24 sweep + 31/31 interactions re-verified. |
| — | Browser cached an older `main.js` during regression, causing a false failure. | Re-ran in a fresh browser session after closing the old one. | Clean 24/24 and 31/31 on the fresh run. |

---

## 5. Screenshot evidence

All files are in `research/screenshots/`. Screenshots were captured **after** progressive scrolling so AOS reveals are visible.

**Full pages (12 × desktop/mobile):**
`home`, `about`, `services`, `roro-shipping`, `container-shipping`, `other-services`, `process`, `destinations`, `faq`, `quote`, `contact`, `404` — each as `<page>-desktop.png` (1440 px) and `<page>-mobile.png` (390 px).

**Interaction / state captures:**

| File | Shows |
|---|---|
| `qa-dropdown-open-desktop.png` | Services dropdown open on desktop |
| `qa-destinations-filter-desktop.png` | Region filter set to Africa |
| `qa-destinations-mobile.png` | Mobile filter pills + filtered region card |
| `qa-faq-open-desktop.png` | FAQ answer expanded |
| `qa-aos-reveal-motion-desktop.png` | AOS fade-up mid-reveal on desktop with normal motion |
| `qa-aos-reveal-reduced-desktop.png` | AOS opacity-only fade mid-reveal on desktop with reduced motion |
| `qa-cta-desktop.png` | Home page CTA band with its background photo, desktop |
| `qa-cta-mobile.png` | Same CTA band on mobile (stacked layout, stronger overlay) |
| `qa-page-hero-desktop.png` | Quote page hero (previously plain) with its new port-cranes background, desktop |
| `qa-page-hero-mobile.png` | Same hero on mobile |
| `qa-destination-dropdown-desktop.png` | Quote form destination-country dropdown after an empty submit (custom error + arrow), desktop |
| `qa-destination-dropdown-mobile.png` | Same field on mobile |
| `qa-quote-errors-desktop.png` | Quote form required-field error state |
| `qa-quote-errors-mobile.png` | Same error state on mobile |
| `qa-quote-success-desktop.png` | Quote request success summary |
| `qa-contact-success-desktop.png` | Contact message success summary |
| `qa-mobile-nav-mobile.png` | Mobile menu open, header + close button visible |
| `qa-methods-mobile.png` | Mobile comparison table (scrollable within wrapper) |
| `qa-methods-hint-mobile.png` | Mobile scroll hint above the comparison table |
| `qa-nav-1081.png` | Header/nav at 1081 px breakpoint width |

---

## 6. Known limitations and pre-launch checklist

1. **Placeholder contact details.** `hello@hrbautoshipping.example` and `+81 00 0000 0000` are intentional placeholders (reserved `.example` TLD). They are labelled as placeholders on the Contact page and in the footer. Replace with verified details before launch. No business address, registration number, team size, shipment volume or testimonials were invented.
2. **Forms are front-end only.** There is no backend in scope. Both forms validate client-side, show inline errors, and then show a success summary; the success panel explicitly states that the request has **not** been transmitted. Before launch, connect a real email/CRM endpoint (plus spam protection) while keeping the existing validation and success handling.
3. **Carrier-specific rules.** Fuel level, state of charge (EV/hybrid), dimensions, acceptance of non-running units and documentation requirements vary by carrier, vessel and lane. Copy deliberately hedges ("typically", "confirmed in writing before hand-in"); the quote/booking process must confirm these per shipment.
4. **Stock photography.** Several photos show real carrier liveries incidentally (e.g., Wallenius Wilhelmsen, Hapag-Lloyd, ONE). They are illustrative stock imagery under the Pexels/Unsplash licences; no affiliation is implied. Consider replacing with owned or licensed shoot photography at launch. Sources and authors are listed in `research/assets-sources.md`.
5. **Research access limitation.** JAAF Logi (`jaaflogi.com`) service sub-pages timed out (HTTP 504) during Phase 1. Only its accessible homepage, company profile, sitemap and footer content were used; this is recorded in `research/reference-audit.md`. No content was fabricated from inaccessible pages.
6. **Out of scope by brief:** backend/CMS, server-side form submission, site search, analytics, and additional languages (site is English only).
7. **Reduced motion.** When `prefers-reduced-motion: reduce` is active (on this machine, Windows "Animation effects" is off), AOS still runs, but CSS removes all translate/scale transforms and keeps only a 280 ms opacity fade; the no-JS guard keeps content visible without JavaScript. With normal motion the full 650 ms fade-up/slide plays. Both paths were verified (see §4 #7–#8).

---

## 7. How to re-run the checks

1. From the project root: `python -m http.server 4173 --bind 127.0.0.1`
2. Open `http://127.0.0.1:4173/index.html` in a browser for manual comparison with the screenshots.
3. For automation, open each page at 1440×900 and 390×844 and confirm: no horizontal scrollbar, no broken images, no console errors; then exercise the services dropdown, mobile menu, destinations filter, FAQ items, and both forms (empty submit → error state; valid submit → success summary → reset). To check AOS, test both media modes (e.g. CDP `Emulation.setEmulatedMedia`): with `prefers-reduced-motion: no-preference`, below-fold elements start at opacity 0 + translate and animate in on scroll; with `reduce`, they start hidden with `transform: none` and fade in over ~280 ms. Headless browsers inherit the OS reduced-motion setting (off on this machine), so default runs exercise the fade path.

QA automation scripts used for this report are session-scoped (in the temporary scratchpad) and are not part of the deliverable.
