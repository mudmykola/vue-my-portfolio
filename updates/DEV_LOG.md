# Dev Log

## 2026-12-28 14:26 EET — Refresh Home page positioning and copy

- Type: Improvement
- Title: Update product engineering and AI-native messaging across Home
- Summary: Refreshed the Home hero, About preview, expertise groups, workflow, selected work intro, CTA and footer identity. Kept About page content unchanged and aligned Home runtime fallbacks.
- Module/routes: Home page, `/`
- Issue reference: GitHub #304
- Validation: `npm run verify` passed (76 unit tests, typecheck and build); `npm run test:e2e` passed (26 Chromium/Firefox tests); browser content verification, Prettier and `git diff --check` passed.

## 2026-12-28 13:35 EET — Update the desktop Home hero kicker

- Type: Improvement
- Title: Clarify the Home hero technology line
- Summary: Updated the desktop kicker to “01 ——— VUE / NUXT • SHOPIFY PLUS • AI-NATIVE” and lengthened its decorative signal line. Mobile kicker remains unchanged.
- Module/routes: Home hero, `/`
- Issue reference: GitHub #303
- Validation: Changed-file formatting and diff checks passed; no automated tests run for this content and styling adjustment.

## 2026-12-27 17:55 EET — Cache the Shopify blog catalog in Cloudflare KV

- Type: Improvement
- Title: Share one bounded blog catalog snapshot across routes
- Summary: Created the dedicated `BLOG_CATALOG_CACHE` namespace and wired `/blog` plus direct article loads to one complete catalog snapshot. A Cloudflare Cron refreshes it hourly; only complete non-empty catalogs replace the current value, and the single stable KV key expires after seven days without a successful refresh.
- Module/routes: Blog API, `/blog`, `/blog/:handle`, Cloudflare Worker
- Issue reference: GitHub #301
- Validation: `pnpm typecheck`, `pnpm build`, changed-file Prettier, `node --check`, `git diff --check`, and Wrangler `--dry-run` passed. Automated tests and production deployment were not run. The GitHub issue remains In Progress pending runtime verification of cold/warm KV behavior and the scheduled refresh.

## 2026-12-26 17:57 EET — Add JobFeed to the portfolio

- Type: Feature
- Title: Add the JobFeed project to the Portfolio fallback
- Summary: Added the JobFeed project with its public URL, project image, description and technology stack. Updated the portfolio pagination E2E check to derive the second-page count from the current dataset rather than a fixed count.
- Module/routes: Portfolio, `/portfolio`
- Issue reference: GitHub #297
- Validation: Portfolio fallback tests passed (7/7); portfolio browser tests passed in Chromium and Firefox (4/4). GitHub verify, Worker packaging, production deployment and production route smoke tests passed.

## 2026-12-16 15:06 EET — Align and animate the Resume experience timeline

- Type: Improvement
- Title: Align the timeline rail and smooth experience collapse
- Summary: Centered the timeline rail through its markers in mobile and desktop grids. Expanding/collapsing now gives the rail and markers a restrained state transition; role rows fade and shift by 8px, and their detail lists fade and shift by 6px. Collapsing scrolls the Experience section heading below the sticky header. The toggle has a visible keyboard focus outline. Reduced-motion preference disables the transitions and makes the requested scroll immediate.
- Module/routes: Resume Experience, `/resume`
- Issue reference: GitHub #291
- Validation: Browser geometry at 320, 390, 768 and 1440px confirmed rail-to-marker alignment within 0.5px. At 390px, collapse returned the heading to 24px below the sticky header; expand restored all four entries. Tab showed the toggle's accent outline and Enter activated it. Reduced-motion emulation confirmed transitions are effectively disabled and the heading remains below the header. `pnpm test` passed all 72 tests; `pnpm typecheck`, `pnpm build`, changed-file Prettier and `git diff --check` passed. Build retains the existing mixed JSON import-attributes warning in `server/utils/shopifyPortfolio.js`.

## 2026-12-16 14:44 EET — Compact the mobile Resume experience timeline

- Type: Improvement
- Title: Fit the mobile experience summary within Education
- Summary: On stacked layouts, compare the full Experience section to Education. If it does not fit, show the newest complete role headers without bullets and reserve space for an accessible expand control; “Show all” restores every role and description. Add a compact SSR fallback for tablet/mobile widths so a hard reload does not briefly show the long detail list. Preserve the full desktop timeline and sidebar comparison.
- Module/routes: Resume Experience, `/resume` (mobile/tablet)
- Issue reference: GitHub #290
- Validation: `pnpm typecheck`, `pnpm build`, changed-file Prettier and `git diff --check` passed. Browser checks at 320px (2 roles; Experience 438px vs Education 545px), 390px (3; 465px vs 526px), 641/700/760/768/900px (4 compact role headers; ~416px vs 526px), and 1440px (all 4 roles and 14 bullets; no toggle) showed no horizontal overflow. SSR fallback counts match measured counts at 320/361/363/365/370/375/390px. Expand/collapse restored all 14 description bullets and updated `aria-expanded`; console errors: 0. Independent QA browser session was unavailable because the shared Playwright browser was busy; measurements were performed in the active browser session. Automated tests were not run. Build completed with the existing mixed JSON import-attributes warning in `server/utils/shopifyPortfolio.js`.

## 2026-12-16 14:22 EET — Present Resume mobile stats as a metrics strip

- Type: Improvement
- Title: Align the Resume career stats into three mobile metrics
- Summary: Rendered years of experience, experience entries and education entries as one three-column mobile strip with accent values, compact labels and subtle separators, without separate cards. The hero reads heading → metrics → actions; the resume selector stays full width, and its two actions sit side by side on standard phones and stack below 360px. Desktop keeps its existing stats column and action placement. Fixed the controls' focus outline to use the accent color.
- Module/routes: Resume overview, `/resume` (mobile)
- Issue reference: GitHub #289
- Validation: `npm run typecheck`, `npm run build`, changed-file Prettier and `git diff --check` passed. Browser geometry and screenshots at 320, 390, 768, 1024 and 1440px showed no horizontal overflow; the three metrics align without clipping at 320/390px; 390px actions are 166×44px and 320px actions are 273×44px. Keyboard focus moved from the native selector to both actions in order with visible accent outlines. Build retains the pre-existing mixed JSON import-attributes warning in `server/utils/shopifyPortfolio.js`. Automated tests were not run.

## 2026-12-14 23:26 EET — Add a searchable mobile topic sheet to Blog

- Type: Improvement
- Title: Make Blog filters compact and usable on mobile
- Summary: On mobile, the search uses the first full-width row and topic selection shares the next row with sorting. All topics open in a searchable bottom sheet with per-topic post counts, an All topics count, active-filter clearing, Escape/backdrop dismissal, focus trapping/restoration and page scroll locking. Desktop chips and the existing topic popover remain in place.
- Module/routes: Blog toolbar and topic filters, `/blog` (mobile)
- Issue reference: GitHub #275
- Validation: `npm run verify` passed (72 tests, Nuxt typecheck and Cloudflare production build); `npx playwright test e2e/blog.spec.js` passed 14/14 in Chromium and Firefox, including 320/390px layouts, search-only reset, focus wrapping, Escape/backdrop, and reduced motion. Changed-file Prettier and `git diff --check` passed. Build retains the existing mixed JSON import-attributes warning in `server/utils/shopifyPortfolio.js`.

## 2026-12-15 00:20 EET — Compact the Blog mobile toolbar

- Type: Improvement
- Title: Use a two-row mobile toolbar and a searchable topics sheet
- Summary: Give search a full-width row, place topic and native sort controls side by side, and open all topics in a searchable bottom sheet above the fixed mobile tab bar. Add an All topics option with the total post count, keep per-topic post counts, lock background scrolling, trap and restore focus, and support Escape/backdrop dismissal. Add a mobile Clear filters action that keeps the selected sort. Desktop chips and the anchored topic menu remain unchanged.
- Module/routes: Blog filters and topic menu, `/blog` (mobile)
- Issue reference: GitHub #278
- Validation: `pnpm typecheck`, `pnpm build`, Prettier and `git diff --check` passed. Browser inspection at 320, 390, 768, 1024 and 1440px found no horizontal overflow. Verified the mobile sheet sits above the tab bar, searches topics, filters Cloudflare to its single post, closes by Escape/backdrop with focus restoration, and Clear filters preserves Title sorting. Desktop topic chips and anchored popover remain visible. Automated tests were not run.

## 2026-12-14 23:56 EET — Integrate Blog stats and featured index on mobile

- Type: Improvement
- Title: Move Blog counts beside the eyebrow and compact the featured index
- Summary: Align post/topic counts with the Insights eyebrow on mobile and render the featured article number as a small metadata marker. Keep the desktop statistics rail and large featured index unchanged; match the mobile loading skeleton to the compact metadata layout.
- Module/routes: Blog intro and featured article, `/blog` (mobile)
- Issue reference: GitHub #277
- Validation: `pnpm typecheck`, `pnpm build`, Prettier, and `git diff --check` passed. Browser layout inspection at 320, 390, 768, 1024, and 1440px showed no horizontal overflow; desktop statistics and index remain in their existing layout. Automated tests were not run. The build reports the existing inconsistent JSON import-attributes warning in `server/utils/shopifyPortfolio.js`.

## 2026-12-14 16:13 EET — Group About social links on mobile

- Type: Improvement
- Title: Separate About contact details from social links on mobile
- Summary: Keep contacts in a single column through 519px; from 520px to 640px, show location across both columns and place email and phone side by side. Give the separate social row a small label and subtle ghost buttons with 44px targets. Desktop styles remain unchanged.
- Module/routes: About profile, `/about` (mobile)
- Issue reference: GitHub #256
- Validation: `npm run verify` passed (72 tests, Nuxt typecheck and Cloudflare production build); Prettier and `git diff --check` passed. Browser checks at 320, 390, 519, 520, 560, 640, 641, 768 and 1440px confirmed the one-to-two-column transition, full-width location, labeled social row, 44px mobile targets, unchanged desktop layout and no horizontal overflow. Reduced-motion CSS remains active. Independent UI/UX review passed.

## 2026-12-12 21:39 EET — Reduce the hero-copy minimum on short phones

- Type: Improvement
- Title: Compact Home hero copy on short mobile viewports
- Summary: Lowered the short-viewport `.hero-copy` minimum height from 25rem to 20rem while retaining the 25rem cap. This lets the copy column size to shorter screens without affecting regular mobile or desktop layouts.
- Module/routes: Home hero, `/`
- Issue reference: GitHub `#236`
- Validation: Browser checks at 320×568, 320×640, 390×640 and 640×640 showed the scroll cue aligned with the tab bar and no horizontal overflow. CTA-to-cue spacing ranged from 8px at 320×568 to 70px at 390×700. At 390×844 it remains 34px. Changed-file Prettier and `git diff --check` pass; full tests not run for the CSS-only change.

## 2026-12-12 21:36 EET — Balance mobile Home hero spacing

- Type: Improvement
- Title: Distribute Home hero copy and tighten the scroll-cue gap
- Summary: Let the mobile hero copy use a capped, vertically centered column and distribute its kicker, headline, description and CTAs through that space. The CTA-to-cue gap is now 34px at 390×844 and 62px at 640×900; short-phone layouts retain an 8px CTA-to-cue gap. The cue still ends flush with the fixed tab bar.
- Module/routes: Home hero, `/`
- Issue reference: GitHub `#236`
- Validation: Browser geometry checks at 320×568, 320×640, 320×720, 390×844, 640×900, 641×900 and 1440×900. Mobile cue-to-tab-bar gap is 0px and no horizontal overflow was found. Changed-file Prettier check and `git diff --check` passed. Full test suite not run for this CSS-only adjustment.

## 2026-12-12 20:45 EET — Let the Home hero headline use the mobile content width

- Type: Improvement
- Title: Expand and rebalance the Home hero headline on mobile
- Summary: Removed the narrow character-based width on small screens and let the white and accent text flow naturally across the shared content column. The desktop two-column headline remains unchanged.
- Module/routes: Home hero `/`
- Issue reference: GitHub #236
- Validation: Browser inspection at 320, 390, 640, 641, 768, 1024 and 1440px. No horizontal overflow; at 390px the headline uses three lines and fills the content column. `git diff --check` passed. No new browser console errors observed.

## 2026-12-12 20:36 EET — Replace Font Awesome with Lucide and local brand assets

- Type: Refactor
- Title: Remove Font Awesome from the portfolio icon system
- Summary: Replaced the global Font Awesome plugin and components with a shared `AppIcon` renderer backed by Lucide. Brand and technology marks now load from local SVG assets, including LinkedIn; migrated icon data used by navigation, Home, About, Resume, Blog, Contact, pagination, the design system and the legacy clock widget. Removed Font Awesome styles, packages and unused SVGs; updated dependency and design-system documentation. Mobile Home hero spacing now keeps the scroll cue flush to the tab bar and balances copy spacing.
- Module/routes: Shared icon system and all routes
- Issue reference: GitHub #243
- Validation: `pnpm verify` passed all 67 tests, Nuxt typecheck and the Cloudflare production build. Browser smoke at 390×844 covered `/`, `/about`, `/resume`, `/blog`, `/contact` and `/design-system`; no runtime errors, warnings, missing brand masks or horizontal overflow. LinkedIn SVG returned HTTP 200. Full E2E suite not run. GitNexus reports 42 changed files, 36 symbols, low risk and 0 affected processes.

## 2026-12-12 19:04 EET — Unify Home mobile spacing with shared tokens

- Type: Improvement
- Title: Apply the shared spacing scale to Home on mobile
- Summary: Reused `--space-*` tokens for the 48px section rhythm, 24px content groups, 16px project gaps, card padding, and nested section spacing. Aligned the mobile Home and shared header gutters to the same fluid rule. Desktop spacing remains unchanged.
- Module/routes: Home page `/` and shared mobile header
- Issue reference: GitHub #239
- Validation: Browser inspection at 320, 390, 640, 641, 768 and 1440px. No horizontal overflow; header and Home gutters match at mobile widths, section rhythm computes to 48px, content gap to 24px, and project gap to 16px. Contact target remains 44px high. `npm run verify` passed (67 tests, typecheck and production build).

## 2026-12-12 18:22 EET — Compact the Home About section on smaller screens

- Type: Improvement
- Title: Make the Home About preview easier to scan on mobile and tablet
- Summary: On tablet, the three principles now use compact icon-and-copy columns with subtle dividers below the intro and portrait. On mobile, the portrait is smaller and the principles list uses tighter spacing. Technologies render as compact dark chips with subtle green borders and wrap naturally; desktop layout is unchanged.
- Module/routes: Home About section `/`
- Issue reference: GitHub #238
- Validation: Browser inspection at 320, 390, 640, 768, 1024 and 1440px. No horizontal overflow; tablet uses two intro columns plus three principle columns; desktop grid stays three columns. Technology chips wrap naturally at 320px and fit on one line at 390px and wider. `npm run verify` passed (67 tests, typecheck and production build).

## 2026-12-12 17:56 EET — Add app-style mobile navigation

- Type: Improvement
- Title: Keep primary routes one tap away on mobile
- Summary: Replaced the full-width mobile menu trigger with a five-item bottom navigation bar, added a compact header Contact action, and moved Resume/social links into an accessible More sheet. The layout reserves matching safe-area space; nested blog articles retain the Blog active state.
- Module/routes: Shared navigation and layout, mobile routes
- Issue reference: GitHub #237
- Validation: Local browser smoke at 320, 390, 640, 641 and 1440px. Tabs fit with 52px hit areas and no horizontal overflow; the More sheet locks scroll, traps keyboard focus, closes on Escape/backdrop/route selection, restores focus and exposes route state. Footer remains above the fixed bar. Prettier, `git diff --check`, and `npm run verify` passed (67 tests, typecheck and production build).

## 2026-12-12 13:15 EET — Refine the Home hero for mobile and tablet

- Type: Improvement
- Title: Compact the stacked Home hero and clarify its mobile actions
- Summary: Hid `.hero-visual` while the hero uses a single-column layout (up to 1120px), removed its desktop-oriented minimum height, softened the technical background, tuned the heading wrap and aligned the mobile CTAs into two equal columns. The mobile scroll-cue node is reduced to 56px with matching rails and glow; the desktop hero and cue remain unchanged.
- Module/routes: Home hero `/`
- Issue reference: GitHub #236
- Validation: Local browser smoke at 320, 390, 640, 641, 768, 769, 1024, 1120, 1121 and 1440px. The visual is hidden through 1120px and visible from 1121px; mobile cue node is 56×56px through 640px and returns to 76×76px at 641px. Mobile heading and CTA bounds fit without horizontal overflow; desktop hero and cue remain unchanged. `npm run verify` passed (67 tests, typecheck and production build).

## 2026-12-11 12:01 EET — Align the lockfile with CI npm

- Type: Fix
- Title: Restore clean installs in the GitHub Actions runner
- Summary: Regenerated `package-lock.json` with npm 10.9.4 after the first hosted run exposed missing optional dependency and nested peer entries; the workflow uses Node 22's npm 10 and `npm ci` now completes locally with the same npm version.
- Module/routes: Dependency lockfile, E2E CI
- Issue reference: GitHub #231
- Validation: `npx --yes npm@10.9.4 ci` and `npm run verify` passed; `npm run test:e2e` passed 18/18 in Chromium and Firefox. GitHub Actions run 96 passed `verify`, browser E2E and packaging; deploy was skipped (`deploy=false`).

## 2026-12-11 11:50 EET — Add browser coverage for critical journeys

- Type: Improvement
- Title: Add cross-browser regression coverage for critical user flows
- Summary: Added Playwright browser tests for Portfolio filtering/pagination/gallery modal, Blog page-two reload and article return with topic/search/sort context, Contact validation and mocked success/error states, and mobile menu Escape/focus behavior. CI runs the suite against the verified Nuxt preview with no production credentials and keeps failure traces/screenshots for seven days.
- Module/routes: Portfolio /portfolio; Blog /blog and /blog/:handle; Contact /contact; mobile navigation; CI
- Issue reference: GitHub #231
- Validation: `npm run verify` passed (67 unit tests, Nuxt typecheck and Cloudflare Worker production build); `npm run test:e2e` passed 18/18 in Chromium and Firefox across the critical Portfolio, Blog, Contact and mobile menu journeys. Changed-file Prettier and `git diff --check` passed. Browser tests used local fallback fixtures, blocked external origins and mocked contact submissions; no live Shopify or contact services were called. The build retains the existing mixed JSON import-attributes warning in `server/utils/shopifyPortfolio.js`.

## 2026-12-08 19:51 EET — Close mobile navigation with Escape

- Type: Fix
- Title: Close the mobile navigation with Escape and restore focus
- Summary: Added Escape-key dismissal for the mobile navigation while it is open, with focus returned to the menu trigger. Escape leaves the closed menu unchanged.
- Module/route: Shared mobile navigation, all routes at mobile widths
- Issue reference: GitHub `#222`
- Validation: `npm run verify` passed (67 tests, Nuxt typecheck and Cloudflare Worker production build). Playwright at 500px verified Escape closes the menu, removes its panel, sets `aria-expanded="false"` and restores focus to the trigger; repeated Escape while closed leaves it closed. Independent QA also verified the trigger and menu-link focus paths at 500px and 390px.

## 2026-12-08 19:19 EET — Prioritize and resize Portfolio card images

- Type: Improvement
- Title: Load the first Portfolio preview at the right priority and size
- Summary: Made the first visible portfolio card image eager/high priority and added responsive Shopify CDN image candidates. On a local production-like Worker preview at 390 × 844, DPR 3, 4× CPU slowdown and Slow 4G, median LCP improved from 6.138 s to 2.201 s across three cold runs; CLS remained 0.04. Full measurements and limits are in `docs/performance/issue-72-mobile.md`.
- Module/route: Portfolio cards, `/portfolio`
- Issue reference: GitHub `#72`
- Validation: `npm run verify` passed (67 tests, typecheck and production build); scoped Prettier check passed. Responsive widths 1440/1024/768/390/320 showed no horizontal overflow; filter, pagination and project modal interactions were smoke-checked. CrUX/field INP and Firefox were not verified.

## 2026-12-08 13:48 EET — Reuse cached Blog articles during navigation

- Type: Fix
- Title: Reuse the loaded Shopify catalog on article routes
- Summary: Unified the Nuxt async-data key used by the Blog index and article route. Article navigation now reads the requested post from the already-loaded catalog and calls the per-article API only when that post is not present. Added regression coverage for cached navigation while the remote article endpoint is unavailable.
- Module/route: Blog catalog and article route, `/blog` and `/blog/:handle`
- Issue reference: GitHub `#228` (follow-up to `#221`)
- Validation: `npm run verify` passed (67 tests, Nuxt typecheck and Cloudflare Worker production build); the final focused Blog API, pagination and article-data suite passed (18/18). Prettier and `git diff --check` passed. Independent QA and code review passed. Full Nuxt router/SSR browser navigation was not run.

## 2026-12-08 13:09 EET — Load the full Shopify Blog catalog

- Type: Fix
- Title: Paginate Shopify Blog data for global search and filters
- Summary: Added a cached catalog endpoint that follows Shopify cursors sequentially, deduplicates article IDs, validates cursor progress and stops at 25 pages (2,500 articles). `/blog` now receives the complete catalog for search, topic counts, filters and six-article UI pagination. The existing one-page cursor endpoint remains available; invalid cursors and incomplete later pages return explicit errors instead of mixed fallback data. The catalog uses a fixed Nitro cache key with 5-minute freshness and a 1-hour stale window; the local fallback is returned as a complete catalog when Shopify is unavailable before the first page.
- Module/route: Blog data, `/blog`, `/api/blog/catalog`, `/api/blog?after=…`
- Issue reference: GitHub `#221`
- Validation: `npm run verify` passed (63 tests, Nuxt typecheck and Cloudflare Worker production build); targeted pagination/API tests and `git diff --check` passed. Independent QA, security and code reviews passed. Live Shopify latency, payload size, catalog count beyond the 2,500-article bound, and production cache behavior were not measured. Build reports the existing inconsistent JSON import-attributes warning in `server/utils/shopifyPortfolio.js`; no live store or production requests were made.

## 2026-12-08 12:10 EET — Render Shopify portfolio data during SSR

- Type: Fix
- Title: Load portfolio data before rendering Home and Portfolio
- Summary: Home and `/portfolio` now fetch the normalized portfolio endpoint through a shared Nuxt `useAsyncData` key, so Shopify projects are present in server-rendered HTML and reused during hydration. The local JSON fallback remains available for API failures or invalid responses. Removed the module-scoped client fetch state and duplicate post-mount requests. Added stale-while-revalidate response caching to the public portfolio API (5-minute max age, 1-hour stale window).
- Module/route: Portfolio data loading, Home `/`, Portfolio `/portfolio`, `/api/portfolio`
- Issue reference: GitHub `#220`
- Validation: `npm run verify` passed (52 tests, Nuxt typecheck and Cloudflare Worker production build); scoped Prettier, `git diff --check`, and targeted SSR/fallback tests passed. GitNexus change analysis reports 7 files, 14 symbols, 2 affected flows, medium risk. Live Shopify credentials, cold/warm production latency, browser hydration and cross-isolate cache behavior were not verified. Build retains the existing mixed JSON import-attributes warning in `server/utils/shopifyPortfolio.js`; no production requests or deployment were made.

## 2026-12-08 00:57 EET — Bound public contact submissions

- Type: Fix
- Title: Limit contact request size and rate
- Summary: Added a 16 KiB streamed request-body cap with early `Content-Length` rejection, cancellation/connection shutdown on overflow, and a shared Cloudflare Rate Limiting binding for both contact routes (5 requests per IP per 60 seconds). The handler fails closed if the production binding or trusted client IP is unavailable; Telegram is called only after the request passes both guards. Rate counters are Cloudflare-location scoped and approximate, not a strict global quota. Account-level uniqueness of the configured namespace and live dashboard edge rules remain unverified.
- Module/route: Contact API, `/api/contact`, `/contact`, Cloudflare Worker
- Issue reference: GitHub `#219`
- Validation: `npm run verify` passed (51 tests, Nuxt typecheck and production build); Wrangler deploy dry-run passed and confirmed `CONTACT_RATE_LIMITER` (5 requests/60s); changed-file Prettier and `git diff --check` passed. GitNexus change analysis: 3 files, 18 symbols, 2 affected contact flows, medium risk. Build retains the pre-existing mixed JSON import-attributes warning in `server/utils/shopifyPortfolio.js`. No production requests or deployment were made.

## 2026-12-08 00:20 EET — Preserve Blog page on article return

- Type: Fix
- Title: Keep the requested Blog page while lazy articles load
- Summary: Prevented an empty pending post list from clamping `?page=2` to page one. The page query now remains intact during loading or an API error and is clamped only after article data is available. Added focused page-resolution tests.
- Module/route: Blog pagination, `/blog?page=N`, article breadcrumbs
- Issue reference: GitHub `#169`
- Validation: `npm run verify` passed (44 tests, Nuxt typecheck and production build). Isolated Wrangler preview using local fallback data passed cold article load, delayed page-two return, page-one and invalid-query normalization, out-of-range clamping, filter reset, and browser Back/Forward. No browser JavaScript errors. Shopify-backed timing was not exercised. Existing JSON import-attributes warning remains unchanged.

## 2026-12-07 23:29 EET — Retire the standalone contact Worker

- Type: Refactor
- Title: Keep contact and health handling in the Nuxt Worker
- Summary: Replaced tests of the obsolete standalone Worker with tests against the Nitro contact API, `/contact` compatibility alias, and `/health` route. Removed the legacy Worker entry point, standalone Wrangler config and unused wildcard `ALLOWED_ORIGIN` variable; updated runtime, release, dependency-audit and project documentation. The production worker name and existing contact paths remain unchanged.
- Module/route: Nitro contact API, `/api/contact`, `/contact`, `/health`, Cloudflare Worker
- Issue reference: GitHub `#186`
- Validation: `npm run verify` passed all 40 tests, Nuxt typecheck and production build. Wrangler deploy dry-run passed using `.output/server/wrangler.json`; changed-file Prettier and `git diff --check` passed. GitNexus impact of the active submission handler is LOW; final change analysis reports 9 files, 11 symbols, 0 affected processes and LOW risk. Read-only Wrangler deployment history shows the named production Worker has a latest version receiving 100% traffic; the repo's deployment workflow targets the Nuxt build with this same Worker name. No contact requests or production changes were made. External third-party consumers cannot be established from repository references alone. Build retains the pre-existing mixed JSON import-attributes warning in `server/utils/shopifyPortfolio.js`.

## 2026-12-07 10:36 EET — Move shared application code into Nuxt app

- Type: Refactor
- Title: Complete the shared-code migration to Nuxt directories
- Summary: Moved active Vue components, composables, layout presentation, configuration, services, stores, utilities and app-owned assets from `src/` into `app/`; updated routes, tests, stylesheet entry points and the weather widget's retained config import. Removed the custom `@` alias to `src` and documented Nuxt's canonical structure. `src/layouts/`, `src/pages/` and `src/plugins/` are empty untracked local directories; only dormant clock and weather widgets remain in tracked `src/` under their separate follow-up issues.
- Module/route: Nuxt app structure, all routes
- Issue reference: GitHub `#199`
- Validation: `pnpm test` (40/40), `pnpm build`, Wrangler `deploy --dry-run` and `git diff --check` passed. Nuxt build reports an existing non-blocking mixed JSON import-attributes warning for the Shopify portfolio fallback.

## 2026-11-30 19:03 EET — Split Portfolio project modal presentation

- Type: Refactor
- Title: Separate the project gallery from modal details
- Summary: Extracted image normalization, selection, thumbnails, and previous/next navigation into `PortfolioProjectGallery.vue`; project category, description, technology tags, and links now live in `PortfolioProjectDetails.vue`. The modal shell retains project selection, focus management, Escape/backdrop close, and body scroll locking. Existing class names and styles are unchanged.
- Module/route: Portfolio project modal, Home Selected Work and `/portfolio`
- Issue reference: GitHub `#198`
- Validation: Root `pnpm build`, targeted Prettier and `git diff --check` passed. The dev server answered HTTP 200 on `/portfolio`. Browser checks covered four-image navigation, thumbnail selection, focus restoration and trapping, Escape/backdrop close, reduced motion, and 390/320px layouts with no horizontal overflow. GitNexus direct impact and change analysis: LOW. No test suite run.

## 2026-11-30 18:25 EET — Extract Resume experience measurement logic

- Type: Refactor
- Title: Move experience fit measurement into a composable
- Summary: Extracted Resume experience sidebar-fit measurement, resize observation, expansion state and cleanup from the presentation component into `useResumeExperienceMeasurement`. Preserved automatic compact/expanded behavior and the manual toggle.
- Module/route: Resume experience, `/resume`
- Issue reference: GitHub `#197`
- Validation: `pnpm build`, Prettier formatting and `git diff --check` passed. Browser checks at 1440, 1024, 768, 390 and 320px confirmed the fit behavior, manual expansion and no horizontal overflow. GitNexus impact is LOW; changed tracked symbols show LOW risk. No tests, commit, push or deployment.

## 2026-11-30 — Fix Home hero technology network styling

- Type: Fix
- Title: Keep Home hero network nodes compact and consistent
- Summary: Added deep scoped selectors for the technology network rendered by `HomeHeroTechnologyNetwork`. All nine nodes now use the intended icon-only 48px desktop / 36px mobile layout, with icons scaled consistently and the SVG network layers styled through the child component boundary.
- Module/route: Home hero, `/`
- Issue reference: GitHub `#207`
- Validation: Browser inspection at 1440×900 confirmed all 9 nodes at 48×48px with 36px icons; mobile at 390×844 confirmed 36×36px nodes and no horizontal overflow. Local `pnpm build`, targeted Prettier check, and `git diff --check` passed; GitHub `npm run verify` passed. PR deployment was skipped; production deploy and route smoke checks passed after merge.

## 2026-11-30 — Move Vue component styles into adjacent SCSS files

- Type: Refactor
- Date/time: 2026-11-30 15:19 Europe/Kyiv
- Title: Give Vue component styles named colocated files
- Summary: Extracted all 27 embedded Vue style blocks into adjacent kebab-case SCSS files and converted 13 import-only style blocks to Vue `src` references. Kept each block's existing `scoped` behavior and made no class, selector, declaration or template changes. Added explicit `lang="scss"` to external SCSS sources whose Vue style tags omitted it; browser inspection showed Vite had been treating HomeHero's stylesheet as plain CSS. Feature-level stylesheets remain owned by their route composition components where they coordinate layout across child components.
- Affected module/route: Shared components and Home, About, Blog, Contact, Design System, Game, Portfolio, Resume, and not-found routes
- Issue reference: #196
- Validation: Sass output from all 27 extracted style blocks matches the original blocks. Targeted Prettier, `git diff --check`, and Nuxt production build passed. Browser checks covered `/`, `/about`, `/resume`, `/portfolio`, `/blog` and `/contact` at 1440, 1024, 768, 390 and 320px with no horizontal overflow; mobile menu, portfolio modal close/Escape, route navigation and reduced-motion preference were also checked. HomeHero's formerly inline scoped styles now compile from its adjacent SCSS file. Repository-wide Prettier reports two pre-existing files outside this change (`.github/PULL_REQUEST_TEMPLATE.md`, `public/data/blog-posts.json`). No tests, commit, push or deployment.

## 2026-11-29 — Fix Blog article contents responsive styles

- Type: Fix
- Date/time: 2026-11-29 17:45 Europe/Kyiv
- Title: Keep the article contents panel in its responsive layout
- Summary: Moved table-of-contents styles into `BlogArticleContents.vue`'s scoped stylesheet. The component has multiple root elements, so the parent page's scoped styles had not reached them: desktop showed the mobile disclosure and placed the desktop contents panel after the article. Desktop now shows the sticky side panel; tablet and mobile show only the collapsible contents control.
- Affected module/route: Blog article contents, `/blog/:handle`
- Issue reference: #193
- Validation: Browser checks at 1440, 1024, 768, 390 and 320px confirmed the correct desktop/mobile contents variant and no horizontal overflow. At 320px, opening the contents, jumping to a section, closing the disclosure and updating the active section all worked. Browser console had no errors or warnings. Prettier and `git diff --check` passed. No push or deployment.

## 2026-11-29 — Split Blog article routing from the root catch-all

- Type: Refactor
- Date/time: 2026-11-29 17:35 Europe/Kyiv
- Title: Give Blog articles a dedicated Nuxt route
- Summary: Added the `/blog/:handle` route with cached article lookup, API fallback, return-page breadcrumbs and article SEO. Extracted article HTML processing, the article page shell and table of contents into focused modules with colocated styles. Reduced the root catch-all to not-found handling.
- Affected module/route: Blog article routing, `/blog/:handle`, not-found routes
- Issue reference: #193
- Validation: `npm run verify` passed (34 tests and Nuxt Cloudflare production build). Wrangler preview returned 200 for a real article with canonical, Article JSON-LD, contents and the `blog / page 2` breadcrumb; unknown article and unknown route returned 404, with noindex on the missing article. Build retains the existing JSON import-attributes warning in `shopifyPortfolio.js`. No push or deployment.

## 2026-11-29 — Align route files with Nuxt conventions

- Type: Refactor
- Date/time: 2026-11-29 13:43 Europe/Kyiv
- Title: Move route pages into Nuxt directory routes
- Summary: Moved About, Contact, Portfolio, Resume, Game and Design System pages into their Nuxt route directories. Route pages now render feature components directly; removed thin forwarding wrappers for Home, Blog and those pages while retaining the real 404 page. Preserved route URLs, page data, SEO metadata and Home's full-width layout.
- Affected module/route: Nuxt routing, `/`, `/about`, `/contact`, `/portfolio`, `/resume`, `/game`, `/design-system`, `/blog`
- Issue reference: #192
- Validation: `npm run verify` passed (30 tests and Nuxt Cloudflare build). Direct route loads passed for Home, About, Contact, Portfolio, Resume, Game, Design System and Blog. Client navigation `/blog` → `/about` → `/portfolio` and browser Back returned to `/about`. Wrangler preview logged an existing JSON import-attributes warning in `shopifyPortfolio.js`; not introduced by this refactor. No commit, push or deployment.

## 2026-11-29 — Deduplicate Nuxt static images

- Type: Improvement
- Date/time: 2026-11-29 00:48 Europe/Kyiv
- Title: Remove duplicate image payloads while preserving legacy URLs
- Summary: Removed 79 unreferenced `src/assets/images/` copies (58.9 MiB) that were byte-identical to public assets and were not emitted by Nuxt. Removed 24 duplicate public image paths and added permanent redirects to canonical files, preserving old URLs. Updated the local service 4 fallback image to the identical canonical service 3 image. Documented source/output mappings and retained references.
- Affected module/route: Nuxt public assets, `site-content.json`, Home/About/Portfolio/Blog
- Issue reference: #87
- Validation: Nuxt Cloudflare production build and scoped Prettier check passed. Output has 98 image files and zero duplicate-content groups (2,504,135 fewer image bytes). Local SSR returned 200 with H1 and green-range title/description lengths on `/`, `/about`, `/resume`, `/portfolio`, `/blog`, `/blog?page=2` and `/contact`. All 64 data image URLs loaded; all 24 legacy URLs returned 301 and their canonical images returned 200. About screenshot showed all local images loaded. Wrangler is not installed, so no Cloudflare Worker preview or deployment was performed. Build retains an unrelated warning about inconsistent JSON import attributes in `shopifyPortfolio.js`.

## 2026-11-29 — Shorten Shopify article titles

- Type: Improvement
- Date/time: 2026-11-29 00:09 Europe/Kyiv
- Title: Bring all Blog H1 titles within the agreed limit
- Summary: Updated four live Shopify article titles to 60, 59, 60 and 56 characters. Article handles, body copy, tags and publication status were preserved. The changed articles had no custom SEO title metafields, so their rendered meta titles now use the new titles. The other existing custom SEO title remains within range.
- Affected module/route: Shopify Blog content and `/blog/:handle`
- Issue reference: #178
- Validation: Shopify Admin GraphQL API 2026-10 returned no user errors. All 13 published article routes passed local SSR checks for H1/title match, 30–70 character meta title, 150–250 character description, canonical, Open Graph, Twitter and Article JSON-LD. Actual descriptions were 150–168 characters; all titles are at most 70 characters. No production deployment.

## 2026-11-28 — Render route content in the initial SSR response

- Type: Fix
- Date/time: 2026-11-28 23:52 Europe/Kyiv
- Title: Keep About, Resume and Portfolio content stable on reload
- Summary: Use SSR-safe application config state for public content and resume data instead of waiting for client mounting. Add page-scoped site-content providers for About and Contact after the actual Cloudflare preview exposed empty SSR sections. Render portfolio fallback cards in the server response, then keep Shopify as the live client source. Set the document language, restore the Resume tools icon, and keep Blog search `aria-controls` aligned with the suggestions popup's actual DOM state.
- Affected module/route: Shared Nuxt layout, About, Contact, Resume, Portfolio, Blog search, `/`, `/about`, `/resume`, `/portfolio`, `/blog`, `/contact`
- Issue reference: #139; follow-up #179
- Validation: `npm test` 30/30; Cloudflare Module `pnpm build`; Wrangler local preview with temporary local Shopify bindings; scoped Prettier and `git diff --check`. SSR route matrix passed, including About/Resume/Contact content, page two, a live Shopify article and 404/noindex. Shopify APIs returned 13 posts and live portfolio data; sitemap/robots returned 200, invalid contact returned 400, and the token was absent from checked SSR HTML/client bundles. Chromium confirmed reloads, page-two breadcrumb/back behavior, zero confirmed axe A/AA violations on five routes, and no horizontal overflow for About at 1440/1024/768/390/320px. Firefox reload and manual contrast review are tracked in #179; no deployment.

## 2026-11-28 — Stabilize Blog heading layout on reload

- Type: Fix
- Date/time: 2026-11-28 18:39 Europe/Kyiv
- Title: Keep Blog headings consistent during first paint
- Summary: Added the article kicker, title and metadata typography to the first-paint stylesheet, matching the route styles. Made the display font explicit for Blog page and featured headings so critical and component CSS use the same typography before and after hydration.
- Affected module/route: Blog listing and article heading styles, `/blog` and `/blog/:handle`
- Issue reference: #139
- Validation: Nuxt production build, scoped Prettier and `git diff --check` passed. Firefox hard reload retained the styled article kicker and title. Three hard reloads in Playwright at 1728px kept the Blog intro and featured title at one line; responsive checks at 1440/1024/768/390/320px found no horizontal overflow on `/blog` or an article route. Line counts adapt to viewport width as expected. No commit, push or deploy.

## 2026-11-28 — Improve SEO fallbacks across Shopify articles

- Type: Fix
- Date/time: 2026-11-28 18:17 Europe/Kyiv
- Title: Generate concise metadata when Shopify SEO fields are missing
- Summary: Audited all 13 published articles in the paginated Shopify feed. One article has custom SEO title and description; the other 12 rely on fallback metadata. When no custom description or excerpt exists, the server now builds a plain-text description from the first meaningful paragraph and caps it at 160 characters. Explicit Shopify descriptions remain intact. Article JSON-LD no longer treats the generic site image as an article image, and Open Graph alt text uses the configured site-image description when the article has no image. All 13 posts currently lack excerpts, featured images, and image alt text; social cards therefore continue using the configured generic image until article images are added in Shopify.
- Affected module/route: Shopify article normalization and SEO, `/blog/:handle`
- Issue reference: #139
- Validation: Read-only Storefront audit covered all 13 published posts and confirmed generated descriptions are non-empty and 130–159 characters. Nuxt Cloudflare Worker production build passed. Production route preview was not available: the public domain serves the legacy HTML shell, and Wrangler is not installed for local Cloudflare preview. No production deployment.

## 2026-11-28

- Type: Improvement
- Date/time: 2026-11-28
- Title: Apply topic colors to Blog row title keywords
- Summary: Blog list titles now keep matching topic words highlighted in the same color as their topic badge. The row underline still appears only on hover or keyboard focus and follows the topic color.
- Affected module/route: Blog article rows, `/blog`
- Issue reference: #177
- Validation: Nuxt production build, scoped Prettier and `git diff --check` passed. Playwright confirmed topic-colored matching words in all 5 visible rows, the topic-colored underline appearing on hover only, and no horizontal overflow at 320px or 1440px. No commit, push or deploy.

- Type: Improvement
- Date/time: 2026-11-28
- Title: Keep the featured Blog title visibly topic-accented
- Summary: The featured title now always highlights words matching its topic family and displays a short static underline in that topic color. Unmatched title text stays light, the highlight does not depend on hover, and keyboard focus retains a visible ring.
- Affected module/route: Blog featured article, `/blog`
- Issue reference: #177
- Validation: Nuxt production build, scoped Prettier and `git diff --check` passed. Playwright confirmed the CSS keyword and underline stay turquoise while hovered and the remaining title text stays light; no horizontal overflow at 320px or 1440px. No commit, push or deploy.

- Type: Improvement
- Date/time: 2026-11-28
- Title: Add topic-family color accents to Blog badges
- Summary: Introduced a restrained topic palette for Shopify, AI, Vue/Nuxt and web topics. Applied matching tints to topic filters, the all-topics list and article category badges, with the existing green as the fallback.
- Affected module/route: Blog topic filters and article list, `/blog`
- Issue reference: #177
- Validation: Nuxt production build, scoped Prettier and `git diff --check` passed. Playwright confirmed distinct, matching topic colors in badges and the 21-item menu at 1440px; at 320px there was no horizontal overflow. No browser console errors. No commit, push or deploy.

- Type: Improvement
- Date/time: 2026-11-28
- Title: Replace Blog row arrows with title emphasis
- Summary: Removed trailing arrows from Blog article rows and the matching loading skeleton space. Blog titles now receive the shared accent color and reveal a short turquoise underline on hover or keyboard focus.
- Affected module/route: Blog list, `/blog`
- Issue reference: #177
- Validation: Nuxt production build, scoped Prettier and `git diff --check` passed. Playwright confirmed five rendered rows with no arrow elements, the two-column row layout at 1440px, and accent title/underline on hover; at 320px the title and content grid stayed intact. No horizontal overflow at 1440px. Reduced-motion styling disables underline scaling. No commit, push or deploy.

## 2026-11-27

- Type: Improvement
- Date/time: 2026-11-27 14:12 Europe/Kyiv
- Title: Condense Resume into an experience overview and sidebar
- Summary: Reorganized `/resume` into a compact career header and two-column content area. The main column shows the two latest roles first with an accessible expand/collapse control; the sidebar groups technology tags and a compact education list. Removed scroll-gated reveals from experience and education so those sections never appear as empty gaps. Kept JSON-backed entries, dynamic years, CV downloads and the shared header width.
- Affected module/route: Resume page, `/resume`
- Issue reference: #171
- Validation: Nuxt production build, scoped Prettier and `git diff --check` passed. Cloudflare/Nitro production preview verified the role toggle by pointer and Enter, all 4 roles and 6 education entries, and no horizontal overflow at 1440, 1024, 768, 390 and 320px. Reduced-motion emulation kept content visible. PDF download was not triggered.

## 2026-11-27

- Type: Improvement
- Date/time: 2026-11-27 13:45 Europe/Kyiv
- Title: Rebuild Resume page around experience and skills timelines
- Summary: Reworked `/resume` to follow the supplied reference: full shared-header width, career intro with experience and entry counts, resume download/contact actions, experience and education timelines, grouped core-stack lists, and a contact CTA. Existing JSON-backed resume content, PDF choices, and dynamic experience years remain in use.
- Affected module/route: Resume page, `/resume`
- Issue reference: #171
- Validation: Nuxt production build, scoped Prettier and `git diff --check` passed. Browser inspection confirmed 4 experience entries, 6 education entries, 33 technology/tool items, and education content appears when scrolled into view. Earlier responsive checks at 1440, 1024, 768, 390 and 320px found no horizontal overflow. Resume file download was not triggered.

## 2026-11-27

- Type: Improvement
- Date/time: 2026-11-27 13:19 Europe/Kyiv
- Title: Match Contact eyebrow and tighten direct contact spacing
- Summary: Restyled the Contact `page-badge` to match the flat green section eyebrow used on Portfolio, removed the top and bottom borders from `contact-layout__direct`, and reduced the surrounding vertical spacing.
- Affected module/route: Contact page, `/contact`
- Issue reference: #170
- Validation: Nuxt production build, scoped Prettier and `git diff --check` passed. Browser inspection confirmed the shared eyebrow styling, no direct-contact borders, and no horizontal overflow at desktop width.

## 2026-11-27

- Type: Improvement
- Date/time: 2026-11-27 13:14 Europe/Kyiv
- Title: Rebuild Contact page around the project request form
- Summary: Matched `/contact` to the supplied reference with a full-width shared-header container, project intro, split contact/social details and request form, direct email/phone strip, and accessible success/error dialogs with focus trapping and restoration. Contact details stay sourced from `site-content.json`; the existing message delivery path is unchanged.
- Affected module/route: Contact page and shared route container, `/contact`
- Issue reference: #170
- Validation: Nuxt production build, scoped Prettier and `git diff --check` passed. Browser layout checks at 1440, 1024, 768, 390 and 320px found no horizontal overflow and confirmed the form stacks below the contact details on narrower screens. The message submission and resulting dialog were not triggered to avoid sending a test message.

## 2026-11-27

- Type: Improvement
- Date/time: 2026-11-27 12:28 Europe/Kyiv
- Title: Show three Blog topic filters inline
- Summary: Increased the stable inline topic limit from two to three, keeping `All` as its own control and leaving the remaining topics in the searchable `+N` menu. The menu count updates to the remaining topics; existing wrapping keeps the toolbar usable on mobile.
- Affected module/route: Blog topic filters, `/blog`
- Issue reference: #67
- Validation: Nuxt production build, scoped Prettier and `git diff --check` passed. Production preview showed All plus three tags and `+14`; at 320px the topic controls wrap without horizontal overflow. Selecting `AI Coding` returned 2 posts and displayed the reset control. At 390px and 1440px the toolbar stayed within the viewport.

## 2026-11-27

- Type: Fix
- Date/time: 2026-11-27 12:17 Europe/Kyiv
- Title: Keep the Blog topic menu aligned on mobile
- Summary: Constrain the searchable topic popover to the width of its `blog-categories` container instead of calculating against `100vw`, which includes the Firefox scrollbar and pushed the menu to the viewport edge. The menu now keeps the same horizontal gutters as the toolbar at narrow widths.
- Affected module/route: Blog topic filters, `/blog`
- Issue reference: #67
- Validation: Nuxt production build, scoped Prettier and `git diff --check` passed. Cloudflare/Nitro preview confirmed the 17-topic menu aligns to the 16px content gutters at 320px and 390px with no horizontal overflow. Selecting a topic closed the menu, updated the chip/filter result, and preserved the reset control. The server-rendered and hydrated `blog-categories` markup matched.

## 2026-11-27

- Type: Fix
- Date/time: 2026-11-27 12:05 Europe/Kyiv
- Title: Cache Shopify Blog data and stabilize toolbar first paint
- Summary: Cache `/api/blog` responses for five minutes with stale-while-revalidate up to one hour, avoiding a Shopify Storefront request on every hard reload while refreshing content in the background. Render a stable maximum of two topic chips in SSR and hydration instead of inserting them after a font/width measurement; the overflow menu retains all topics. Match critical and component CSS, including wrapping on narrow screens, and keep the custom sort control arrow consistent before hydration.
- Affected module/route: `server/api/blog/index.get.js`, Blog toolbar styles and `BlogItemComponent.vue`, `/blog`
- Issue reference: #67
- Validation: `npm run build`, scoped Prettier and `git diff --check` passed. Cloudflare/Nitro preview returned `/api/blog` twice with HTTP 200 and `Cache-Control: s-maxage=300, stale-while-revalidate=3600`; direct `/blog?page=2` reload restored page 2 and its final article. Browser checks at 1440, 1024, 768, 390 and 320px found no horizontal overflow; the toolbar retained the same four controls (All, two topic chips, overflow) across reload. Console errors/warnings: 0. Firefox-specific verification and production deployment not performed.

## 2026-11-27

- Type: Fix
- Date/time: 2026-11-27 11:37 Europe/Kyiv
- Title: Preserve Blog pagination and show the last article
- Summary: Synced the selected Blog page with the `page` query parameter, passed the initial page through Nuxt SSR to prevent mismatched first paint, restored it on reload and browser history navigation, and clamped invalid page numbers. Later pages render all articles as rows with correct numbering, so a one-article final page stays visibly populated. Filter and search changes return to page one and clear the page query.
- Affected module/route: Nuxt Blog route, Blog page components, `/blog`
- Issue reference: #169
- Validation: Nuxt production build, scoped Prettier and `git diff --check` passed. Production-like Wrangler preview verified direct page 2 and reload (article 7 rendered as row 07), invalid page clamping, and filter/search reset. Browser console had 0 errors and 0 warnings. No deployment performed.

## 2026-11-27

- Type: Fix
- Date/time: 2026-11-27 11:17 Europe/Kyiv
- Title: Stabilize Blog layout on Firefox reload
- Summary: Added blocking first-paint CSS for the SSR Blog route so content is styled before Nuxt client hydration; reserved the header social column before site content loads; pinned the topic overflow control while measured tags fill available space; waited for font metrics before measuring; changed webfont loading to `optional`; and included critical SVG atmosphere styles to prevent a first-frame artifact.
- Affected module/route: Shared header, Blog toolbar and featured content, critical CSS, `/blog`
- Issue reference: #67
- Validation: Nuxt and Vite production builds passed. Scoped Prettier and `git diff --check` passed. Firefox forced reload verified at 1440, 1024, 768, 390 and 320px; header, toolbar, icons and Blog content remained styled and within the viewport. No deployment performed.

## 2026-11-27

- Type: Fix
- Date/time: 2026-11-27 11:02 Europe/Kyiv
- Title: Prevent Font Awesome icon shifts during reload
- Summary: Load Font Awesome SVG layout styles statically in both Vite and Nuxt and disable runtime style injection. This prevents icons in `blog-read-link` and `blog-toolbar` from changing dimensions after first render, which caused visible layout jumps on Firefox reload.
- Affected module/route: Font Awesome setup, `/blog`, shared icon rendering
- Issue reference: #67
- Validation: Nuxt production build and Vite production build passed; scoped Prettier and `git diff --check` passed. Firefox hard reload at 402px showed the styled Blog page and toolbar/icons stable. No deployment performed.

## 2026-11-27

- Type: Fix
- Date/time: 2026-11-27 08:46 Europe/Kyiv
- Title: Keep the Vite app stable during hard reload
- Summary: Added a pre-styled boot skeleton to the Vite HTML shell and delayed app mounting until Vue Router's initial lazy route is ready. On Blog reload, the header-only/empty content interval is now replaced by the loader; the route mounts after its styles are available. Nuxt SSR behavior is unchanged.
- Affected module/route: `index.html`, `src/main.js`, `public/styles/critical-navigation.css`, `/blog`, `/portfolio`
- Issue reference: #67
- Validation: `npm run build:vite`, `npm run build`, scoped Prettier and `git diff --check` passed. Browser reproduced the pre-fix delay, then verified the loader-to-route transition on Vite `/blog` and `/portfolio`; the 320px boot state initially exposed 32px overflow, which was fixed. Checked boot-shell widths 1440/1024/768/390/320 with no overflow, plus the fully rendered Vite and Nuxt Blog routes at 320px. Browser console had no errors. No deployment performed.

- Type: Improvement
- Date/time: 2026-11-27 08:27 Europe/Kyiv
- Title: Unify pagination across routes
- Summary: Added the shared `AppPagination` component with compact and numbered modes, moved Blog and Portfolio pagination onto it, replaced the design-system mock with the real component, and documented the shared pagination rule.
- Affected module/route: `src/components/shared/AppPagination.vue`, Blog, Portfolio, Design System, `/blog`, `/portfolio`, `/design-system`
- Issue reference: #168
- Validation: Nuxt production build, scoped Prettier and `git diff --check` passed. Browser verified both shared modes and paging interactions; Portfolio changed to page 2 and showed the correct active/disabled states. Checked 1440, 1024, 768, 390 and 320px with no horizontal overflow; Blog currently has six posts, so its single page correctly hides pagination. Design System previews compact and numbered modes; reduced-motion preference and browser console were clear. No deployment performed.

## 2026-11-26

- Type: Improvement
- Date/time: 2026-11-26 23:04 Europe/Kyiv
- Title: Use Shopify blog tags and author across Blog
- Summary: Scoped the list query to the configured Shopify blog (`blog-post` by default), requested `authorV2.name`, and normalized author plus trimmed tags. Blog topics now include all unique tags with case-insensitive de-duplication; filters match any tag and search includes tags and author. Added author bylines to featured/list metadata, preview modal, and article detail page while retaining legacy category fallback.
- Affected module/route: `server/utils/shopifyBlog.js`, `server/api/blog/index.get.js`, `nuxt.config.ts`, `src/components/blog/usePosts.js`, `BlogItemComponent.vue`, `BlogPostModal.vue`, `app/pages/[...slug].vue`, `/blog`
- Issue reference: #165
- Validation: `npm run build` and scoped Prettier/`git diff --check` passed; Shopify Storefront GraphQL validator accepted the query for API `2026-10`. Cloudflare preview fetched the `blog-post` handle and returned a Shopify article with 7 tags and author `Mykola Mud'`. Browser confirmed topic filtering, author search, byline in the preview and article page, and no horizontal overflow at 1440, 1024, 768, 390, and 320px; console errors: 0. Production deployment not performed.

- Type: Improvement
- Date/time: 2026-11-26 22:45 Europe/Kyiv
- Title: Customize the Blog page to match the editorial reference
- Summary: Reworked `/blog` into an editorial layout with an Insights intro and counts, a featured article index, compact filters, numbered article rows, pagination, and a Home-styled contact CTA. Added a page-local loading skeleton while preserving filters, article routes, and modal previews.
- Affected module/route: `src/components/blog/BlogComponent.vue`, `BlogItemComponent.vue`, `style.scss`, `usePosts.js`, `/blog`
- Issue reference: #164
- Validation: Cloudflare/Nitro `npm run build` passed; scoped Prettier and `git diff --check` passed. The built Wrangler preview rendered matching SSR and client markup without browser errors. Checked filter, search, pagination, modal/Escape behavior, and responsive widths 1440, 1024, 768, 390, and 320px. The already-running Nuxt dev server on port 3000 continued serving stale SSR markup; built preview was clean. No deployment performed.

- Type: Fix
- Date/time: 2026-11-26 22:02 Europe/Kyiv
- Title: Keep header navigation styled on reload
- Summary: Nuxt dev initially rendered the header before component CSS was injected, briefly showing both navigation modes in the default left-aligned flow. Added a small render-blocking public stylesheet for the shared header structure and connected it to Nuxt and Vite.
- Affected module/route/tool: `public/styles/critical-navigation.css`, `nuxt.config.ts`, `index.html`, all routes
- Issue reference: #163
- Validation: Nuxt and Vite production builds passed. Direct Nuxt reload checks at 1440, 1024, 390, and 320px and Vite reload checks at the same widths confirm the desktop links and mobile menu switch at the intended breakpoint with no horizontal overflow. Critical stylesheet returned HTTP 200 in both dev servers. Prettier and `git diff --check` passed. Production deployment not performed.

- Type: Improvement
- Date/time: 2026-11-26 21:43 Europe/Kyiv
- Title: Refresh the site favicon
- Summary: Replaced the plain M tile with a compact angular M monogram in the site’s emerald palette. Added SVG, multi-size ICO, and Apple touch icon assets, with explicit references for both Nuxt and Vite.
- Affected module/route/tool: `public/favicon.svg`, `public/favicon.ico`, `public/apple-touch-icon.png`, `index.html`, `nuxt.config.ts`, all routes
- Issue reference: #162
- Validation: `npm run build:vite` and `npm run build` passed. Confirmed ICO includes 16, 32, 48, and 64px sizes and the Apple icon is 180px. Visual asset preview inspected; production deployment not performed.

## 2026-11-26

- Type: Improvement
- Date/time: 2026-11-26 21:30 Europe/Kyiv
- Title: Add a layout-matched Portfolio loading state
- Summary: Added an immediate Portfolio-page skeleton for filters and six project previews, reserving the responsive card layout while Shopify data loads. The initial state is page-local, so Home behavior is unchanged; reduced-motion support remains in place.
- Affected module/route/tool: `src/components/portfolio/PortfolioComponent.vue`, `src/components/portfolio/PortfolioItemComponent.vue`, `src/components/portfolio/style.scss`, `/portfolio`
- Issue reference: #67
- Validation: `npm run verify` passed (29 tests and Nuxt Cloudflare Worker build); `npm run build:vite`, scoped Prettier, and `git diff --check` passed. Browser confirmed the populated Portfolio page after data load. A delayed API visual check was not performed; production deployment was not performed.

## 2026-11-26

- Type: Improvement
- Date/time: 2026-11-26 21:09 Europe/Kyiv
- Title: Cut Nuxt over to Cloudflare runtime bindings
- Summary: Made Nuxt/Nitro `cloudflare_module` the default build and preview target. Shopify credentials are now runtime-only Cloudflare bindings and are not compiled into client or server build defaults; the portfolio API serves 10 Shopify products in local Cloudflare preview. Preserved Telegram contact endpoints and added health handling. Nuxt output now includes sitemap/robots. If Shopify returns an empty blog, existing local articles remain available, including article routes. Push CI verifies; production deploy requires a manual workflow dispatch.
- Affected module/route/tool: `nuxt.config.ts`, `wrangler.jsonc`, `server/api/portfolio.get.js`, `server/api/blog/index.get.js`, `server/api/blog/[handle].get.js`, `server/api/contact.post.js`, `server/routes/contact.post.js`, `server/routes/health.get.js`, `server/utils/contactSubmission.js`, `package.json`, `.github/workflows/deploy-worker.yml`, `/portfolio`, `/blog`, `/api/contact`
- Issue reference: #150
- Validation: `npm run verify` passed (29 tests and Nuxt Cloudflare Worker build); scoped Prettier and `git diff --check` passed. Wrangler local preview returned 10 Shopify products (`source: shopify`), retained 15 fallback blog articles when Shopify's blog was empty, returned 200 for public routes, health, sitemap, robots and fallback article; malformed contact payload returned 400. Secret token was absent from generated client assets and SSR HTML. Production deployment and production response remain unverified; `.env` remains local-only and ignored by Git.

## 2026-11-26

- Type: Improvement
- Date/time: 2026-11-26 16:07 Europe/Kyiv
- Title: Load Portfolio projects from Shopify collection
- Summary: Added a shared Shopify collection loader for Nuxt and Vite development. Product type drives category filters, tags become technology labels, vendor appears in project details, featured/additional product images populate cards and the gallery, and `custom.project_url` supplies project links. Public and private Storefront token headers are configurable. Nuxt is the default `npm run dev` frontend; Vite dev now serves the same server-side `/api/portfolio` middleware, while static Vite builds keep the local JSON fallback.
- Affected module/route/tool: `package.json`, `README.md`, `vite.config.js`, `src/main.js`, `server/api/portfolio.get.js`, `server/utils/shopifyPortfolio.js`, `server/utils/shopifyBlog.js`, `app/plugins/portfolio-source.js`, `src/components/portfolio/usePortfolioPage.js`, `src/components/portfolio/PortfolioItemComponent.vue`, `/` and `/portfolio`
- Issue reference: #160
- Validation: All 29 tests passed; Storefront GraphQL query validated against the 2026-10 schema; Nuxt production build and Vite static build passed; `git diff --check` and Prettier passed. Browser verified `/portfolio` on both Nuxt (`localhost:3000`) and the requested Vite URL (`localhost:5173`): each renders 10 Shopify products, and Mud Tech Blog opens its `custom.project_url`. Direct read-only query confirmed the metafield is publicly readable on 2 products. The token and URL values were not printed.

## 2026-11-26

- Type: Improvement
- Date/time: 2026-11-26 15:16 Europe/Kyiv
- Title: Make Home the shared Portfolio design reference
- Summary: Extracted Home typography and selected-work spacing/radius into shared tokens, applied the same typography, project media, button and CTA styles to `/portfolio`, and reused Home's circuit-and-meteor field behind the Portfolio content. Home keeps its existing responsive type scale.
- Affected module/route/tool: shared design tokens, Home styles, Portfolio listing/dialog/CTA, `/` and `/portfolio`
- Issue reference: #159
- Validation: Production build passed. Browser verified matching Home/Portfolio semantic type sizes and card radius at 1440, 1024, 768, 390 and 320px; no horizontal overflow; shared CTA atmosphere is present; reduced-motion hides meteors; project dialog opens and closes with Escape and restores focus. No tests were run. Existing VITE_SITE_URL and contact API fallback warnings remain. No commit, push or deploy.

- Type: Fix
- Date/time: 2026-11-26 14:54 Europe/Kyiv
- Title: Align Portfolio gutters with the shared header
- Summary: Removed the viewport breakout from the Portfolio content and let its app-content wrapper span the viewport; matched the page’s horizontal gutters to the shared header navigation at every breakpoint.
- Affected module/route/tool: `src/layout/style.scss`, `src/components/portfolio/style.scss`, `/portfolio`
- Issue reference: #159
- Validation: Browser geometry confirms the Portfolio heading and header brand share the same left coordinate at 1440, 1024, 768, 390 and 320px; no horizontal overflow at any tested width. Production build, scoped Prettier and `git diff --check` passed. Existing VITE_SITE_URL and contact API fallback warnings remain. No tests were run. No commit, push or deploy.

- Type: Improvement
- Date/time: 2026-11-26 14:48 Europe/Kyiv
- Title: Rebuild the Portfolio case-study layout
- Summary: Replaced the uniform project grid with a wide first case, a two-column case grid and a full-row final case when needed. Added the Selected work header, responsive filter toolbar and contact CTA. Refined project details into a gallery-first dialog with thumbnail navigation, focus containment/restoration, Escape/backdrop close and scroll locking.
- Affected module/route/tool: `src/components/portfolio/PortfolioComponent.vue`, `src/components/portfolio/PortfolioItemComponent.vue`, `src/components/portfolio/style.scss`, `/portfolio`
- Issue reference: #159
- Validation: Production build, scoped Prettier, `git diff --check` and browser verification passed. Confirmed six projects, working category filters, image selection, focus loop/restoration, Escape close and no horizontal overflow at 1440, 1024, 768, 390 and 320px; mobile dialog remains scrollable and reduced motion removes transitions. No tests were run. Build retains existing `VITE_SITE_URL` and contact URL fallback warnings. No commit, push or deploy.

- Type: Improvement
- Date/time: 2026-11-26 14:16 Europe/Kyiv
- Title: Move Back to top into a floating control
- Summary: Removed the persistent Back to top link from the footer row. Added a fixed arrow that appears after 400px of scrolling, leaves the fixed mobile navigation clear, and is removed from keyboard navigation while hidden.
- Affected module/route/tool: `src/components/shared/SiteFooter.vue`, all routes
- Issue reference: #158
- Validation: Production build, scoped Prettier, `git diff --check`, and browser checks passed. The control hides at 399px, appears at 401px, returns to `#page-top`, respects reduced motion, and clears mobile navigation at 390px and 320px; no horizontal overflow at 1440, 1024, 768, 390 or 320px. No tests were run. Build retains the existing `VITE_SITE_URL` and contact URL fallback warning. No commit, push or deploy.

- Type: Fix
- Date/time: 2026-11-26 14:06 Europe/Kyiv
- Title: Replace footer outlines with a fog halo
- Summary: Removed the crisp idle ring from footer social links and replaced it with a blurred radial halo that fades softly into the background; hover/focus brightens the mist while icons stay sharp.
- Affected module/route/tool: `src/components/shared/SiteFooter.vue`, all routes
- Issue reference: #158
- Validation: Production build, scoped Prettier and `git diff --check` passed. Browser confirmed a transparent border, diffuse halo, crisp icon glyphs, no horizontal overflow at 320px, and no transition or movement under reduced motion. No tests were run. Build retains the existing `VITE_SITE_URL` and contact URL fallback warning. No commit, push or deploy.

- Type: Improvement
- Date/time: 2026-11-26 14:01 Europe/Kyiv
- Title: Soften the footer social borders
- Summary: Added a restrained emerald halo around the social-link borders and a slightly brighter hover/focus glow while keeping the icon artwork crisp.
- Affected module/route/tool: `src/components/shared/SiteFooter.vue`, all routes
- Issue reference: #158
- Validation: Production build, scoped Prettier and `git diff --check` passed. Browser confirmed the border glow, sharp icon color, and reduced-motion hover state with no transition or movement. No tests were run. Build retains the existing `VITE_SITE_URL` and contact URL fallback warning. No commit, push or deploy.

- Type: Improvement
- Date/time: 2026-11-26 13:58 Europe/Kyiv
- Title: Add a subtle circuit close to the Home CTA
- Summary: Extended the existing Hero circuit into two low-opacity CTA edge traces with three junction nodes, and added a soft emerald radial glow with a restrained inset shadow. Reused the current meteor field and cadence.
- Affected module/route/tool: `src/components/home-content/HomeArtifactField.vue`, `src/components/home-content/style.scss`, `/`
- Issue reference: #158
- Validation: Production build, scoped Prettier and `git diff --check` passed. Browser confirmed two traces and three nodes, no horizontal overflow at 1440, 1024, 768, 390 and 320px, and meteor motion is hidden under reduced motion. No tests were run. Build retains the existing `VITE_SITE_URL` and contact URL fallback warning. No commit, push or deploy.

- Type: Fix
- Date/time: 2026-11-26 13:50 Europe/Kyiv
- Title: Align the footer with Home section edges
- Summary: Expanded the footer inner container and copyright row to match the exact horizontal boundaries of `section-cta` and `section-selected-work` at desktop, tablet and mobile widths.
- Affected module/route/tool: `src/components/shared/SiteFooter.vue`, all routes
- Issue reference: #158
- Validation: Browser geometry at 1440, 1024, 768, 390 and 320px confirms exact left/right alignment with Home sections and no horizontal overflow. Production build, scoped Prettier and `git diff --check` passed. Build retains the existing `VITE_SITE_URL` and contact URL fallback warning. No tests were run. No commit, push or deploy.

- Type: Improvement
- Date/time: 2026-11-26 13:45 Europe/Kyiv
- Title: Compact and redistribute the shared footer
- Summary: Removed the identity block, put all six route links in one responsive navigation, kept social links at the opposite edge and spread copyright/Back to top across the bottom row. Reduced footer height to about 119px on desktop and 208px on mobile.
- Affected module/route/tool: `src/components/shared/SiteFooter.vue`, all routes
- Issue reference: #158
- Validation: Production build, scoped Prettier and `git diff --check` passed. Browser checked 1440, 1024, 768, 390 and 320px; no horizontal overflow, identity block absent, six route links and social links visible. Verified keyboard focus and reduced-motion behavior. No tests were run. Build retains the existing `VITE_SITE_URL` and contact URL fallback warning. No commit, push or deploy.

- Type: Improvement
- Date/time: 2026-11-26 13:40 Europe/Kyiv
- Title: Redesign the shared portfolio footer
- Summary: Expanded the footer into a responsive closing block with owner identity, route links, existing social profiles, a contact link, copyright and Back to top. Kept the existing site palette and reduced-motion behavior.
- Affected module/route/tool: `src/components/shared/SiteFooter.vue`, all routes
- Issue reference: #158
- Validation: Production build, scoped Prettier and `git diff --check` passed. Browser checked 1440, 1024, 768, 390 and 320px with no horizontal overflow; verified route-current state, social links, visible keyboard focus and reduced-motion hover behavior. No tests were run. Build retains the existing `VITE_SITE_URL` and contact URL fallback warning. No commit, push or deploy.

- Type: Improvement
- Date/time: 2026-11-26 13:33 Europe/Kyiv
- Title: Accent the Get In Touch CTA heading
- Summary: Applied the shared emerald accent to the Home CTA H2 only; other section headings keep their existing color.
- Affected module/route/tool: `src/components/home-content/style.scss`, `/`
- Issue reference: #158
- Validation: Production build and `git diff --check` passed. Browser computed style confirms the CTA H2 uses `rgb(24, 214, 160)` and a non-CTA Home H2 retains `rgb(243, 247, 245)`. No tests were run. Build reports the existing `VITE_SITE_URL` / contact URL fallback warning. No commit, push or deploy.

- Type: Improvement
- Date/time: 2026-11-26 13:05 Europe/Kyiv
- Title: Give the Home CTA a circuit-led footer close
- Summary: Kept the CTA framed as the closing panel above the global footer and reused Home’s existing shared circuit-trace and meteor layer. Removed the separate CTA route so the same subtle Hero scheme carries through without duplication.
- Affected module/route/tool: `src/components/home-content/HomeCtaSection.vue`, `src/components/home-content/style.scss`, `/`
- Issue reference: #158
- Validation: Production build and `git diff --check` passed. Browser checks at 1440, 1024, 768, 390 and 320px show no horizontal overflow; the shared circuit and meteor layer remains behind CTA text and controls. Tests were not run. Build retains the existing `VITE_SITE_URL` and contact URL fallback warning. No commit, push or deploy.

- Type: Improvement
- Date/time: 2026-11-26 12:57 Europe/Kyiv
- Title: Add a shared portfolio footer
- Summary: Added a restrained site-wide footer with the current year, owner name, and an emerald Back to top link. The shared layout now lets the main content flex to fill the viewport and reserves space after the footer for the fixed mobile navigation.
- Affected module/route/tool: `src/components/shared/SiteFooter.vue`, `src/layout/MainLayoutComponent.vue`, `src/layout/style.scss`, all routes
- Issue reference: #158
- Validation: Production build and `git diff --check` passed. Browser verified the footer on Home and About, the Back to top anchor, and no horizontal overflow at 1440, 1024, 768, 390 and 320px. Tests were not run. Build retains the existing `VITE_SITE_URL` and contact URL fallback warning. No commit, push or deploy.

- Type: Fix
- Date/time: 2026-11-26 12:48 Europe/Kyiv
- Title: Restore the Selected Work eyebrow accent
- Summary: The shared intro copy rule overrode the global eyebrow color. Set the Selected Work eyebrow explicitly to the shared emerald accent token.
- Affected module/route/tool: `src/components/home-content/style.scss`, `/`
- Issue reference: #157
- Validation: Production build and `git diff --check` passed. No tests were run. No commit, push or deploy.

- Type: Improvement
- Date/time: 2026-11-26 12:44 Europe/Kyiv
- Title: Rebuild the Home Selected Work showcase
- Summary: Moved the section heading above the full-width showcase, switched previews to the supplied project screenshots when available, and styled three equal bordered cards with wide media and a right-aligned all-projects link. The grid adapts from three columns to two and then one.
- Affected module/route/tool: `src/components/home-content/HomeSelectedWorkSection.vue`, `src/components/home-content/style.scss`, `/`
- Issue reference: #157
- Validation: Production build and `git diff --check` passed. Browser checks at 1440, 1024, 768, 390 and 320px show three, three, two and one-column layouts with no horizontal overflow; the 2048px rendering matches the supplied composition. Build reports the existing `VITE_SITE_URL` and contact URL fallback. Tests were not run. No commit, push or deploy.

- Type: Improvement
- Date/time: 2026-11-26 12:34 Europe/Kyiv
- Title: Loop the Home workflow ping while visible
- Summary: Repeats the full 8-second handshake with a pause between pings while the workflow is in view. It pulses 01/02/03, routes through the fading beacon 5px before the terminal, shows `ACK`, then idles. It stops offscreen and restarts on return; mobile uses the vertical stage route and reduced-motion users get the static diagram.
- Affected module/route/tool: `src/components/home-content/HomeWorkflowSection.vue`, `src/components/home-content/style.scss`, `/`
- Issue reference: #155
- Validation: Production build, scoped Prettier and `git diff --check` passed. Browser observed two terminal ACK cycles, confirmed the signal stops offscreen, the branch junctions align with a 5px terminal gap, mobile uses the vertical loop, and reduced motion disables animation. Checked widths 1440 and 390px with no horizontal overflow. No commit, push or deploy.

- Type: Improvement
- Date/time: 2026-11-26 12:02 Europe/Kyiv
- Title: Match Home Workflow and Expertise section grids
- Summary: Matched the Workflow intro column and H2 width to Expertise, removing the narrower heading cap, and moved its divider to the exact start of the right content column. At tablet widths both sections switch to full-width intros and matching top dividers to keep workflow copy readable.
- Affected module/route/tool: `src/components/home-content/style.scss`, `/`
- Issue reference: #155
- Validation: Browser geometry confirmed both desktop vertical dividers share the same x-coordinate, Workflow and Expertise intro/H2 widths match exactly at 1440/1024/768px, and tablet layouts use matching top dividers. Checked 1440/1024/768/390px with no horizontal overflow; production build, scoped Prettier and `git diff --check` passed. No commit, push or deploy.

- Type: Improvement
- Date/time: 2026-11-26 11:57 Europe/Kyiv
- Title: Align Home workflow with the Expertise grid
- Summary: Kept the reduced terminal at the section's upper-right, aligned stage circles and headings on a shared left edge, and moved the workflow to a full-width layout at tablet widths so descriptions stay readable.
- Affected module/route/tool: `src/components/home-content/HomeWorkflowSection.vue`, `src/components/home-content/style.scss`, `/`
- Issue reference: #155
- Validation: Vite production build, scoped Prettier, `git diff --check`, and browser checks at 1440/1024/768/390/320px passed. Stage circle/title left edges align on desktop, tablet descriptions gain full-width space, and no horizontal overflow. No commit, push or deploy.

- Type: Improvement
- Date/time: 2026-11-26 11:35 Europe/Kyiv
- Title: Unify Home page typography scale
- Summary: Defined one responsive token per semantic text role and applied it across Home section headings, card and step headings, body copy, eyebrows, supporting labels and buttons. Recorded the hierarchy and decorative microtype exception in the design system.
- Affected module/route/tool: `src/components/home-content/style.scss`, `docs/design-system.md`, `/`
- Issue reference: #156
- Validation: Vite production build, scoped Prettier, `git diff --check`, and browser checks at 1440/1024/768/390/320px passed. Matching H2/H3/body/eyebrow/button roles share computed sizes across sections; no horizontal overflow. Build retains the existing `VITE_SITE_URL` and `VITE_CONTACT_API_URL` fallback warning. No commit, push or deploy.

- Type: Improvement
- Date/time: 2026-11-26 11:21 Europe/Kyiv
- Title: Restyle Home workflow as a connected timeline
- Summary: Reworked the Home workflow into a split heading and three-step timeline with connected numbered circles, short heading rules and an upper-right terminal accent. The timeline switches to a vertical connector on narrow screens; copy remains content-driven.
- Affected module/route/tool: `src/components/home-content/HomeWorkflowSection.vue`, `src/components/home-content/style.scss`, `/`
- Issue reference: #155
- Validation: `npm run build`, targeted Prettier, `git diff --check`, and browser checks at 1440, 1024, 768, 390 and 320px passed. The connector aligns with step centers in both layouts; no horizontal overflow. No commit, push or deploy.

- Type: Improvement
- Date/time: 2026-11-26 11:04 Europe/Kyiv
- Title: Pair Home expertise icons with technology names
- Summary: Paired each brand, local Nuxt or semantic icon with its readable technology name, keeping the grouped layout free of icon cards and preserving accessible labels and responsive wrapping.
- Affected module/route/tool: `src/components/home-content/HomeExpertiseSection.vue`, `src/components/home-content/style.scss`, `/`
- Issue reference: #154
- Validation: `npm run build`, targeted Prettier, `git diff --check`, and browser checks at 1440, 1024, 768, 390 and 320px passed. All 21 icon/name pairs render without horizontal overflow. No commit, push or deploy.

- Type: Fix
- Date/time: 2026-11-26 10:31 Europe/Kyiv
- Title: Keep the Home Hero scroll cue visible on short desktop viewports
- Summary: Reduced the Home hero visual area's minimum height and console stage height on wide, short viewports so the complete scroll cue remains in the first screen without overlapping the hero copy.
- Affected module/route/tool: `src/components/home-content/HomeHeroSection.vue`, `/`
- Issue reference: #152
- Validation: `npm run build` passed. Playwright confirmed the cue fits at 1440×900, 1440×768 and 1920×1080, with no horizontal overflow at 1440, 1024, 768, 390 and 320px widths. On widths at or below 1120px, the existing stacked hero keeps the cue below the hero content. No commit, push or deploy.

- Type: Improvement
- Title: Smooth the Home Hero scroll cue transition
- Summary: Added browser-native smooth scrolling while the Home Hero cue is present. The anchor still updates `#section-about` and preserves browser history; reduced-motion users keep immediate scrolling. Other routes retain their existing scroll behavior.
- Affected module/route/tool: `src/assets/style/global-style.scss`, `docs/design-system.md`, `/`
- Issue reference: #149
- Validation: Vite production build, scoped Prettier and `git diff --check` passed. Playwright confirmed smooth progress, the About target sits 96px below the sticky header, the hash and Back/Forward history work, reduced motion switches to `auto`, and 1440/390/320px have no horizontal overflow. Browser console had no errors. Build uses the existing `VITE_SITE_URL` fallback warning. No commit, push or deploy.

- Type: Improvement
- Title: Turn the Home Hero scroll cue into a circuit transition node
- Summary: Replaced the generic small scroll hint with a prominent central node, converging branching traces, a short signal stem and the “Follow the signal” label; increased the gap between the label and node for clearer hierarchy. The keyboard-accessible native anchor targets About; the arrow is static and traveling signal disabled for reduced motion.
- Affected module/route/tool: `src/components/home-content/HomeHeroSection.vue`, `src/components/home-content/HomeValuesSection.vue`, `src/components/home-content/style.scss`, `docs/design-system.md`, `/`
- Issue reference: #148
- Validation: Vite production build, scoped Prettier and `git diff --check` passed. Playwright checked 1440/1024/768/390/320px: 76px central node and converging rails stay centered, label gap is 14px, and there is no horizontal overflow; focus ring is visible; hover runs the downward signal; anchor reaches About below the sticky header; reduced motion stops animation. Browser console has no errors. Build emitted the existing `VITE_SITE_URL` fallback warning (`https://example.com`). No commit, push or deploy.

- Type: Fix
- Title: Restore the branching Hero circuit connection
- Summary: Restored the original branching SVG circuitry in Home Hero and attached the page-wide circuit spine to its terminal junction so the Hero traces continue into the remaining Home sections.
- Affected module/route/tool: `src/components/home-content/HomeHeroSection.vue`, `src/components/home-content/HomeArtifactField.vue`, `docs/design-system.md`, `/`
- Issue reference: #147
- Validation: Vite production build passed. Playwright visually confirmed the Hero traces are restored and measured the shared spine junction against the SVG terminal at 1440/1024/768/390/320px; both coordinates match exactly at each width, with no horizontal overflow or browser errors. `git diff --check` passed. The existing `VITE_SITE_URL` fallback warning remains. No commit, push or deploy.

- Type: Improvement
- Title: Unify Home atmosphere and keep meteors falling
- Summary: Replaced disconnected Home-only circuit overlays and the one-shot Hero meteor animation with one page-height SVG artifact aligned to live section positions and a sparse, continuously looping meteor field. Reduced motion hides the meteor field; circuit decoration remains static and behind content.
- Affected module/route/tool: `src/components/home-content/HomeArtifactField.vue`, Home sections, `src/components/home-content/style.scss`, `docs/design-system.md`, `/`
- Issue reference: #147
- Validation: Vite production build passed; Playwright checked 1440/1024/768/390/320px with zero horizontal overflow, six correctly positioned section anchors, pointer-free/aria-hidden decoration and fixed meteor positioning during scroll. Confirmed meteor animation repeats infinitely and is hidden for `prefers-reduced-motion`; scoped Prettier and `git diff --check` passed. Build emitted the existing `VITE_SITE_URL` fallback warning (`https://example.com`). No commit, push or deploy.

- Type: Improvement
- Title: Refine Home Expertise intro copy
- Summary: Replaced the generic Expertise headline and repetitive description with concise, search-relevant copy naming Shopify, Vue/Nuxt, custom themes, integrations, performance and maintainability.
- Affected module/route/tool: `src/components/home-content/HomeExpertiseSection.vue`, `/`
- Issue reference: #146
- Validation: Vite production build passed; agent-browser verified the rendered heading/description at 1440px with no horizontal overflow; scoped Prettier and `git diff --check` passed. No commit, push or deploy.

- Type: Improvement
- Title: Remove divider from Home About section
- Summary: Removed the standalone horizontal rule at the bottom of the Home About section and its unused desktop/mobile styles.
- Affected module/route/tool: `src/components/home-content/HomeValuesSection.vue`, `src/components/home-content/style.scss`, `/`
- Issue reference: #145
- Validation: Vite production build passed; browser confirmed `.about-preview__rule` is absent and the Home route has no horizontal overflow; scoped Prettier and `git diff --check` passed. No commit, push or deploy.

- Type: Improvement
- Title: Extend the circuit atmosphere across major sections
- Summary: Extracted the Home Hero circuit field into reusable SVG/CSS section atmosphere variants and applied sparse, static traces with occasional short meteor-like streaks to selected major sections across Home, About, Portfolio, Resume, Blog and Contact. Kept animated meteors exclusive to the Hero and reduced decoration on narrow screens.
- Affected module/route/tool: `src/components/shared/SectionAtmosphere.vue`, Home/About/Portfolio/Resume/Blog/Contact section components, `src/components/home-content/style.scss`, `docs/design-system.md`, `/`, `/about`, `/portfolio`, `/resume`, `/blog`, `/contact`
- Issue reference: #144
- Validation: `npm test` (22 passed), Vite production build and Nuxt production build passed; agent-browser/Playwright checked `/`, `/about`, `/portfolio`, `/resume`, `/blog`, and `/contact` at 1440/1024/768/390/320px with no horizontal overflow, `aria-hidden` SVG layers, and pointer events disabled; About desktop and Contact mobile reviewed visually; reduced-motion hides Home Hero meteors while atmosphere stays static; scoped Prettier and `git diff --check` passed. GitNexus CLI impact refresh was unavailable because npm registry DNS failed; prior indexed impact for the affected page components was LOW and direct usage/imports were confirmed. No commit, push or deploy.

- Type: Improvement
- Title: Redesign Home Expertise around grouped technologies
- Summary: Rebuilt the Expertise section as a two-column editorial layout with a descriptive left column and three source-backed skill groups on the right. Added responsive wrapping and dividers while preserving the existing dark/emerald visual system.
- Affected module/route/tool: `src/components/home-content/HomeExpertiseSection.vue`, `src/components/home-content/style.scss`, `/`
- Issue reference: #143
- Validation: `npm test` (22 passed), Vite and Nuxt production builds passed; agent-browser reviewed the section at 1440/1024/768/390/320px with three 7-item groups and no horizontal overflow; scoped Prettier and `git diff --check` passed. GitNexus impact for the section was LOW; its index is two commits behind and refresh failed on a registry-lock permission error. No commit, push or deploy.

## 2026-11-25

- Type: Fix
- Title: Restore sticky shared header during page scroll
- Summary: Replaced root-level horizontal overflow hiding with clipping, which had created a nested scroll context and prevented the already-sticky shared header from sticking to the document viewport. Recorded the shared header/overflow rule for future work.
- Affected module/route/tool: `src/assets/style/global-style.scss`, shared header, `/`, `/about`, `/portfolio`, `/resume`, `/blog`, `/contact`
- Issue reference: #142
- Validation: `npm test` (22 passed), Vite production build and Nuxt production build passed; agent-browser confirmed the header remains at viewport top at 400px scroll on all six routes and at 1440/1024/768/390/320px, with the mobile menu opening correctly and no horizontal overflow; scoped Prettier and `git diff --check` passed. GitNexus detect-changes reported LOW risk. No commit, push or deploy.

- Type: Improvement
- Title: Add restrained scroll motion across portfolio pages
- Summary: Added a 2px emerald page-progress line and one-time 14px section reveals on selected major content blocks. A mutation observer attaches scenes after async route content mounts; reduced motion disables reveals and hides the progress line. Native scroll and restoration remain untouched.
- Affected module/route/tool: `src/components/shared/PageScrollMotion.vue`, `src/layout/MainLayoutComponent.vue`, `src/components/home-content/HomeValuesSection.vue`, `src/components/home-content/HomeSelectedWorkSection.vue`, `src/components/about/AboutComponent.vue`, `src/components/portfolio/PortfolioItemComponent.vue`, `src/components/resume/ResumeComponent.vue`, `src/components/blog/BlogComponent.vue`, `src/components/contact/ContactComponent.vue`, `AGENTS.md`, `docs/design-system.md`, `/`, `/about`, `/portfolio`, `/resume`, `/blog`, `/contact`
- Issue reference: #141
- Validation: 22 tests passed; Vite and Nuxt production builds passed; agent-browser checked all six routes, scroll progress and reveal states, reduced motion, and 1440/1024/768/390/320px widths without horizontal overflow; no browser errors; `git diff --check` and scoped Prettier passed. No commit, push or deploy.

- Type: Improvement
- Title: Redesign the Home About preview
- Summary: Recomposed the section into a responsive portrait, About copy with a verified five-item technology line, and three principle rows with consistent emerald icons and dividers. Kept the existing content and About route link.
- Affected module/route/tool: `src/components/home-content/HomeValuesSection.vue`, `src/components/home-content/HomeComponent.vue`, `src/components/home-content/style.scss`, `/`
- Issue reference: #140
- Validation: 22 tests passed; Vite production build and Nuxt production build passed; browser layout checked at 1440, 1024, 768, 390 and 320px with no horizontal overflow; `git diff --check` and scoped Prettier check passed. No commit, push or deploy.

- Type: Improvement
- Title: Refocus the Home Hero description on commerce outcomes
- Summary: Replaced the Hero description with client-focused copy about turning complex commerce requirements into fast, reliable storefronts, naming Shopify, Vue and Nuxt.
- Affected module/route/tool: `public/data/site-content.json`, `src/components/home-content/homeFallbackContent.js`, `/`
- Issue reference: #70
- Validation: JSON parse and copy consistency check, Nuxt production build, `git diff --check`. No commit, push or deploy.

- Type: Fix
- Title: Prevent Home Hero title and architecture overlap
- Summary: Removed the desktop no-wrap collision, made the headline size and wrap within its grid column, stacked the Hero before the diagram at tablet widths, and extended/clipped the diagram background to contain its routes.
- Affected module/route/tool: `src/components/home-content/HomeHeroSection.vue`, `/`
- Issue reference: #70
- Validation: Playwright viewport checks at MacBook, tablet and mobile widths; production build; `git diff --check`. No commit, push or deploy.

- Type: Improvement
- Title: Refocus the Home Hero headline on commerce development
- Summary: Replaced the Home Hero headline with “Thoughtful development for modern commerce.” in both the primary content source and fallback copy.
- Affected module/route/tool: `public/data/site-content.json`, `src/components/home-content/homeFallbackContent.js`, `/`
- Issue reference: #70
- Validation: JSON parse and copy consistency check, `git diff --check`. No commit, push or deploy.

- Type: Fix
- Title: Rebalance Hero architecture tree geometry
- Summary: Rebuilt the visible node layout into a symmetric 14% / 50% / 86% composition and synchronized all route endpoints with the icon centres to remove edge drift and crooked connections.
- Affected module/route/tool: `src/components/home-content/HomeHeroSection.vue`, `src/components/home-content/style.scss`, `/`
- Issue reference: User-reported crooked architecture tree screenshot
- Validation: 22 tests, Nuxt production build, `git diff --check`, mobile fallback. No commit, push or deploy.

- Type: Fix
- Title: Rebuild architecture icon endpoint alignment
- Summary: Repositioned the technology icons into a symmetrical safe-area layout and rewrote the SVG route endpoints to match the actual icon centres, preventing edge clipping and side-entering connections.
- Affected module/route/tool: `src/components/home-content/HomeHeroSection.vue`, `src/components/home-content/style.scss`, `/`
- Issue reference: User-reported architecture screenshot alignment issue
- Validation: 22 tests, Nuxt production build, `git diff --check`. No commit, push or deploy.

- Type: Fix
- Title: Lock architecture icons to connection endpoints
- Summary: Mapped each icon node centre to its SVG viewBox endpoint and corrected the route coordinates so connections meet Vue, Nuxt, Figma, API, Shopify and Cloudflare precisely.
- Affected module/route/tool: `src/components/home-content/HomeHeroSection.vue`, `src/components/home-content/style.scss`, `/`
- Issue reference: User-reported gaps between architecture lines and icons
- Validation: 22 tests, Nuxt production build, `git diff --check`, mobile fallback. No commit, push or deploy.

- Type: Fix
- Title: Remove technology frames and align architecture routes
- Summary: Reduced architecture nodes to clean icon-only marks, removed card borders and text frames, and adjusted route endpoints to terminate at the centre of each icon.
- Affected module/route/tool: `src/components/home-content/HomeHeroSection.vue`, `src/components/home-content/style.scss`, `/`
- Issue reference: User-requested icon-only architecture presentation
- Validation: 22 tests, Nuxt production build, `git diff --check`, mobile fallback. No commit, push or deploy.

- Type: Fix
- Title: Align icon-only architecture nodes with SVG connections
- Summary: Removed visible technology labels from the board, standardized all node dimensions and repositioned nodes so connection endpoints target the icon centres instead of entering from the side.
- Affected module/route/tool: `src/components/home-content/HomeHeroSection.vue`, `src/components/home-content/style.scss`, `/`
- Issue reference: User-reported technology labels and misaligned Vue connector
- Validation: 22 tests, Nuxt production build, `git diff --check`, mobile fallback. No commit, push or deploy.

- Type: Fix
- Title: Separate architecture nodes from Hero console
- Summary: Repositioned the architecture board into clear top, side and bottom levels, reduced the central console footprint and kept every technology card outside the console surface.
- Affected module/route/tool: `src/components/home-content/style.scss`, `/`
- Issue reference: User-reported technology cards overlapping the console
- Validation: 22 tests, Nuxt production build, `git diff --check`, mobile layout fallback. No commit, push or deploy.

- Type: Fix
- Title: Keep architecture board fully visible in Hero
- Summary: Removed the desktop stage overhang that clipped right-side nodes and reduced the console height/width so the complete architecture board remains readable inside the Hero visual without a large empty console area.
- Affected module/route/tool: `src/components/home-content/style.scss`, `/`
- Issue reference: User-reported clipped architecture board screenshot
- Validation: 22 tests, Nuxt production build, `git diff --check`. No commit, push or deploy.

- Type: Refactor
- Title: Consolidate Hero visual into architecture board
- Summary: Wrapped the entire Hero visual in one bounded `.architecture-board`, moved backdrop, SVG connections, animated dots, equal-sized technology nodes and central code-window inside it, and removed the standalone technology rail.
- Affected module/route/tool: `src/components/home-content/HomeHeroSection.vue`, `src/components/home-content/style.scss`, `/`
- Issue reference: User-requested architecture board composition
- Validation: 22 tests, Nuxt production build, `git diff --check`, mobile safe-area and reduced-motion fallback. No commit, push or deploy.

- Type: Refactor
- Title: Replace Hero tree with technology architecture map
- Summary: Replaced the tree leaves with equal-sized architecture nodes for Figma, TypeScript, Vue, Nuxt, REST / GraphQL, Shopify and Cloudflare; connected them with animated SVG routes and moving data dots around the console core.
- Affected module/route/tool: `src/components/home-content/HomeHeroSection.vue`, `src/components/home-content/HomeComponent.vue`, `src/components/home-content/style.scss`, `/`
- Issue reference: User-requested icon-based technology architecture
- Validation: 22 tests, Nuxt production build, `git diff --check`, mobile and reduced-motion fallbacks. No commit, push or deploy.

- Type: Improvement
- Title: Render technology icons in the Hero tree
- Summary: Replaced text-only stack leaves with technology icons driven by the verified toolkit: JavaScript, GitHub, Figma, Cloudflare, Shopify, API/state icons and a TypeScript monogram; labels remain available for clarity.
- Affected module/route/tool: `src/components/home-content/HomeComponent.vue`, `src/components/home-content/HomeHeroSection.vue`, `src/components/home-content/style.scss`, `/`
- Issue reference: User-requested technology icons inside the tree
- Validation: 22 tests, Nuxt production build, `git diff --check`, reduced-motion fallback. No commit, push or deploy.

- Type: Improvement
- Title: Add verified stack leaves to the Hero tree
- Summary: Connected the Hero tree to the existing toolkit data and added confirmed leaves for TypeScript, JavaScript, REST / GraphQL, Pinia / Vuex, Shopify Liquid, Cloudflare Workers, Git / GitHub and Figma with phased loop highlighting.
- Affected module/route/tool: `src/components/home-content/HomeComponent.vue`, `src/components/home-content/HomeHeroSection.vue`, `src/components/home-content/style.scss`, `/`
- Issue reference: User-requested expanded technology tree
- Validation: 22 tests, Nuxt production build, `git diff --check`, mobile and reduced-motion fallback. No commit, push or deploy.

- Type: Improvement
- Title: Add a looping data-flow animation to the Hero tree
- Summary: Expanded the tree with multiple branch levels, component/render/storefront nodes and a continuous emerald data-flow loop that returns to the console root; reduced motion disables all loop animation.
- Affected module/route/tool: `src/components/home-content/HomeHeroSection.vue`, `src/components/home-content/style.scss`, `/`
- Issue reference: User-requested larger animated technology tree
- Validation: 22 tests, Nuxt production build, `git diff --check`, mobile and reduced-motion CSS fallback. No commit, push or deploy.

- Type: Improvement
- Title: Complete the Hero technology tree epic
- Summary: Removed the faint circuit-frame treatment and made the tree visually dominant with a strong trunk, branching paths, terminal twigs, connected technology leaves and staged entrance animation.
- Affected module/route/tool: `src/components/home-content/HomeHeroSection.vue`, `src/components/home-content/style.scss`, `/`
- Issue reference: User-requested full IT tree implementation
- Validation: 22 tests, Nuxt production build, `git diff --check`, reduced-motion fallback. No commit, push or deploy.

- Type: Improvement
- Title: Build a full Hero technology tree
- Summary: Reworked the console background into a proper trunk-and-branches composition with a CORE root, Vue/Nuxt upper branches, Shopify lower branch, terminal twigs and technology badges placed at the leaves.
- Affected module/route/tool: `src/components/home-content/HomeHeroSection.vue`, `src/components/home-content/style.scss`, `/`
- Issue reference: User-requested full IT tree concept
- Validation: 22 tests, Nuxt production build, `git diff --check`, responsive and reduced-motion CSS fallback. No commit, push or deploy.

- Type: Improvement
- Title: Add an animated IT tree around Hero console
- Summary: Added a reusable SVG circuit-tree behind the console with a root node, branching technology paths and staged node entrance, while keeping the layer decorative, non-interactive and reduced-motion safe.
- Affected module/route/tool: `src/components/home-content/HomeHeroSection.vue`, `src/components/home-content/style.scss`, `/`
- Issue reference: User-requested animated technology tree concept
- Validation: 22 tests, Nuxt production build, `git diff --check`, reduced-motion CSS fallback. No commit, push or deploy.

- Type: Improvement
- Title: Refine Home Hero technology kicker
- Summary: Turned the raw technology string into a structured stack marker with a sequence index, emerald signal, separate technology items and restrained separators while preserving the existing content source.
- Affected module/route/tool: `src/components/home-content/HomeHeroSection.vue`, `src/components/home-content/style.scss`, `/`
- Issue reference: User-requested Hero kicker refinement
- Validation: 22 tests, Nuxt production build, `git diff --check`. No commit, push or deploy.

- Type: Improvement
- Title: Recompose Hero technology rail around console
- Summary: Replaced the isolated bottom rail with an asymmetric console constellation: Shopify, Vue and Nuxt now sit in connected badge surfaces around the editor on desktop and return to a safe three-column layout on mobile.
- Affected module/route/tool: `src/components/home-content/HomeHeroSection.vue`, `src/components/home-content/style.scss`, `/`
- Issue reference: User-requested technology icon composition refinement
- Validation: 22 tests, Nuxt production build, `git diff --check`, responsive CSS review. No commit, push or deploy.

- Type: Improvement
- Title: Make Hero console read as a real editor
- Summary: Expanded the animated Vue/Nuxt snippet with line numbers, richer component code, a file/runtime label and a build command status so the console has a clear working state instead of empty space.
- Affected module/route/tool: `src/components/home-content/HomeHeroSection.vue`, `src/components/home-content/style.scss`, `/`
- Issue reference: User-requested console refinement
- Validation: 22 tests, Nuxt production build, `git diff --check`. No commit, push or deploy.

- Type: Fix
- Title: Give Hero console a visibly larger desktop footprint
- Summary: Expanded the Hero grid allocation and allowed the console stage to overhang its column into the empty center space, making the right-side visual materially larger rather than only increasing internal font sizes.
- Affected module/route/tool: `src/components/home-content/style.scss`, `/`
- Issue reference: User-reported Hero scale was still too small
- Validation: 22 tests, Nuxt production build, `git diff --check`. No commit, push or deploy.

- Type: Improvement
- Title: Scale up animated Hero console
- Summary: Increased the right-side console scene, code-window dimensions, code legibility and technology rail scale so the visual carries more weight on wide desktop screens without changing the mobile containment rules.
- Affected module/route/tool: `src/components/home-content/style.scss`, `/`
- Issue reference: User-reported Hero visual was too small
- Validation: 22 tests, Nuxt production build, `git diff --check`, responsive CSS review. No commit, push or deploy.

- Type: Refactor
- Title: Replace Home Hero portrait with animated console scene
- Summary: Removed the problematic portrait composition and rebuilt the right Hero column around a large animated code console, restrained technical grid, pipeline lines and a LIVE BUILD status marker.
- Affected module/route/tool: `src/components/home-content/HomeComponent.vue`, `src/components/home-content/HomeHeroSection.vue`, `src/components/home-content/style.scss`, `/`
- Issue reference: User-requested alternative Hero direction
- Validation: 22 tests, Nuxt production build, `git diff --check`, responsive CSS review. No commit, push or deploy.

- Type: Refactor
- Title: Reframe Home Hero portrait composition
- Summary: Replaced the composite person-with-console presentation with the real portrait asset in an editorial frame and separated the animated code window into an independent interface surface.
- Affected module/route/tool: `src/components/home-content/HomeComponent.vue`, `src/components/home-content/HomeHeroSection.vue`, `src/components/home-content/style.scss`, `/`
- Issue reference: User-requested alternative Hero portrait direction
- Validation: 22 tests, Nuxt production build, `git diff --check`, responsive CSS review. No commit, push or deploy.

- Type: Improvement
- Title: Refine Home Hero portrait presentation
- Summary: Kept the coherent composite portrait with correctly held console, then improved its stage isolation, responsive scale, emerald backlight and subtle grounding shadow without introducing a detached layered panel.
- Affected module/route/tool: `src/components/home-content/style.scss`, `/`
- Issue reference: User-requested Hero portrait refinement
- Validation: 22 tests, Nuxt production build, `git diff --check`, asset geometry review. No commit, push or deploy.

- Type: Improvement
- Title: Optimize Home Hero composition
- Summary: Refined the Hero viewport rhythm, responsive two-column proportions, headline scale, portrait stage, console legibility and technology rail spacing while preserving the approved content and visual direction.
- Affected module/route/tool: `src/components/home-content/style.scss`, `/`
- Issue reference: User-requested Home Hero optimization
- Validation: 22 tests, Nuxt production build, `git diff --check`, responsive CSS review for desktop/tablet/mobile. No commit, push or deploy.

- Type: Fix
- Title: Keep Hero code preview complete on first paint
- Summary: Initialized the SSR Hero code preview with the complete snippet and delayed the typewriter reset so the first screen never shows an empty console during hydration.
- Affected module/route/tool: `src/components/home-content/HomeHeroSection.vue`, `/`
- Issue reference: User-reported first-screen Hero review
- Validation: 22 tests, Nuxt production build, desktop/mobile checks, no page overflow, and `git diff --check` passed. No commit, push or deploy.

- Type: Fix
- Title: Restore coherent Hero composite artwork
- Summary: Reverted Home to the original composite character asset after visual review showed the generated standalone cutout made the HTML console appear detached from the hands. Preserved the new transparent person asset separately for a future layered/WebM implementation and removed the duplicate CSS panel treatment from the current composite mode.
- Affected module/route/tool: `src/components/home-content/HomeComponent.vue`, `src/components/home-content/style.scss`, `/`
- Issue reference: User-reported broken Hero visual composition
- Validation: Desktop/mobile browser review, coherent console/hand alignment, no page overflow, no browser console errors, `git diff --check` passed. No commit, push or deploy.

- Type: Fix
- Title: Restore Hero composition after character asset replacement
- Summary: Constrained the taller transparent character asset to a responsive portrait stage with contain-fit sizing, restored the Hero height rhythm and reserved bottom space for the technology rail so the new person, console and rail no longer stretch or overlap.
- Affected module/route/tool: `src/components/home-content/style.scss`, `/`
- Issue reference: User-reported broken Home Hero after asset replacement
- Validation: Desktop/mobile Playwright screenshots, controlled stage geometry, no page overflow, no browser console errors, 22 tests, Nuxt production build and `git diff --check` passed. No commit, push or deploy.

- Type: Feature
- Title: Separate Hero character from code console
- Summary: Added a new transparent `hero-mykola-person.png` cutout with the recognizable Mykola portrait, torso, arms and hands without a baked-in console. Home now renders the console as an independent HTML/CSS layer, making the character and interface separately controllable for future animation.
- Affected module/route/tool: `public/images/hero-mykola-person.png`, `src/components/home-content/HomeComponent.vue`, `src/components/home-content/style.scss`, `/`
- Issue reference: User-requested editable Hero character asset
- Validation: 22 tests, Nuxt production build, desktop/mobile Playwright checks, asset load verification, panel containment and overflow checks, no browser console errors, and `git diff --check` passed. Legacy `hero-mykola-console.webp` retained as rollback only. No commit, push or deploy.

- Type: Improvement
- Title: Add Hero character motion orchestration
- Summary: Added a Vue/Web Animations state sequence for the existing hero artwork: wave, console open, live typing, console close and idle. The sequence runs once on entry and can replay on pointer re-entry; reduced motion disables transforms while preserving the content state.
- Affected module/route/tool: `src/components/home-content/HomeHeroSection.vue`, `src/components/home-content/style.scss`, `/`
- Issue reference: User-requested animated Hero character
- Validation: 22 tests, Nuxt production build, Playwright state checks across desktop/mobile, no code/page overflow, no browser console errors, and `git diff --check` passed. Natural hand articulation remains limited by the current flattened WebP asset; no commit, push or deploy.

- Type: Improvement
- Title: Rebuild Home hero code window as live typewriter preview
- Summary: Replaced the static snippet with a continuously typed Vue/Nuxt storefront preview. The code resets and types again, the caret follows the active line, pipeline stages update from component to storefront, and the reduced-motion preference switches to a complete static state.
- Affected module/route/tool: `src/components/home-content/HomeHeroSection.vue`, `src/components/home-content/style.scss`, `/`
- Issue reference: User-requested code-window redesign and continuous typing effect
- Validation: 22 tests, Nuxt production build, desktop/tablet/mobile containment checks, reduced-motion check, no page/code overflow, no browser console errors, and `git diff --check` passed. No commit, push or deploy.

- Type: Fix / Improvement
- Title: Align and animate Home hero code window
- Summary: Anchored the code overlay to the actual composited portrait stage using the console panel proportions, added safe internal padding and kept the full process inside the panel. The progress animation now runs through two visible phases while reduced motion still renders a static completed state.
- Affected module/route/tool: `src/components/home-content/HomeHeroSection.vue`, `src/components/home-content/style.scss`, `/`
- Issue reference: User-reported code-window overflow and missing animation
- Validation: 22 tests, Nuxt production build, desktop/mobile Playwright containment checks, code-window/page overflow checks, no browser console errors, and `git diff --check` passed. No commit, push or deploy.

- Type: Improvement
- Title: Refine Home hero code window process preview
- Summary: Reworked the decorative console into a compact storefront pipeline preview with a real Vue/Nuxt snippet, LIVE/file status, three animated stages and a completed ready state. Tightened the overlay to the composited panel bounds and added reduced-motion fallbacks.
- Affected module/route/tool: `src/components/home-content/HomeHeroSection.vue`, `src/components/home-content/style.scss`, `/`
- Issue reference: User-approved Home hero code-window refinement
- Validation: 22 tests, Nuxt production build, desktop/mobile Playwright checks, code-window and page overflow checks, no browser console errors, and `git diff --check` passed. No commit, push or deploy.

- Type: Improvement
- Title: Add restrained meteor signals to Home hero
- Summary: Added a reusable, aria-hidden meteor field with seven small emerald particles, varied short diagonal trajectories and subtle tails. The effect is one-shot, pointer-free, right-weighted to keep the copy and CTAs clear, reduced on mobile and disabled for reduced-motion users.
- Affected module/route/tool: `src/components/home-content/HeroMeteorField.vue`, `src/components/home-content/HomeHeroSection.vue`, `/`
- Issue reference: User-approved Home hero particle effect
- Validation: 22 tests, Nuxt production build, desktop/mobile Playwright checks, reduced-motion check, no horizontal overflow, no browser console errors, and `git diff --check` passed. No commit, push or deploy.

- Type: Improvement
- Title: Customize hero from approved reference
- Summary: Replaced the rotating hero title with the static “From components to commerce storefronts.” hierarchy and added the existing local portrait, code-editor panel and Vue → Nuxt → Shopify technology rail.
- Affected module/route/tool: `src/components/home-content`, `/`
- Issue reference: User-provided hero reference
- Validation: 22 tests, Nuxt production build and `git diff --check` passed. Browser automation was unavailable in this environment.

- Type: Fix
- Title: Keep Home hero code inside console frame
- Summary: Constrained the decorative code overlay to the hero visual and enabled safe wrapping inside `pre/code`, eliminating the mobile frame overflow without changing the hero content or route behavior.
- Follow-up: Matched the overlay's scale and position to the composited console bounds and shortened the decorative snippet so it remains visually inside the panel.
- Affected module/route/tool: `src/components/home-content/style.scss`, `/`
- Issue reference: User-reported Home hero overflow
- Validation: 22 tests, Nuxt production build, mobile 390px and desktop 1440px Playwright checks, no horizontal overflow, `git diff --check` passed.

- Type: Improvement
- Title: Open up Home hero copy composition
- Summary: Expanded the hero copy column, reduced the grid gap and removed the stale H1 width cap so the approved two-line headline has readable measure and no empty center gap.
- Affected module/route/tool: `src/components/home-content/style.scss`, `/`
- Issue reference: User-reported Home hero composition
- Validation: 22 tests, Nuxt production build, desktop 1440px Playwright check, two-line H1 and no horizontal overflow.

- Type: Improvement
- Title: Refine Home hero technology rail
- Summary: Reduced logo and arrow dominance, aligned the three official brand marks in a consistent visual rhythm, and tightened labels/gaps for a calmer desktop and mobile composition.
- Affected module/route/tool: `src/components/home-content/style.scss`, `/`
- Issue reference: User-reported Home hero technology rail styling
- Validation: 22 tests, Nuxt production build, desktop/mobile Playwright checks and no horizontal overflow.

- Type: Improvement
- Title: Scale Home hero copy for desktop screens
- Summary: Added a desktop-only fluid type scale with `clamp()`, widened the copy measure and increased description size so the left hero column fills the composition without affecting mobile layout.
- Affected module/route/tool: `src/components/home-content/style.scss`, `/`
- Issue reference: User-reported Home hero copy scale
- Validation: 22 tests, Nuxt production build, desktop 1440px and mobile 390px Playwright checks, no horizontal overflow.

- Type: Fix / SEO
- Title: Prevent narrow Hero headline wrapping
- Summary: Expanded the tablet copy measure before the visual stacks, applied a responsive headline size, and refreshed the Hero description with natural Vue, Nuxt, Shopify and headless-commerce search language.
- Affected module/route/tool: `src/components/home-content/style.scss`, `homeFallbackContent.js`, `public/data/site-content.json`, `/`
- Issue reference: User-reported broken Home Hero text
- Validation: 22 tests, Nuxt production build, 976px and 390px Playwright checks, no horizontal overflow.

- Type: Improvement / SEO
- Title: Customize Hero copy line breaks and contrast
- Summary: Locked the desktop/tablet H1 into two intentional lines, reduced the intermediate type scale, and strengthened the dark veil over the signal field behind the text. The Hero description now uses clearer search language for maintainable Vue/Nuxt, Shopify and headless-commerce work.
- Affected module/route/tool: `src/components/home-content/style.scss`, `homeFallbackContent.js`, `public/data/site-content.json`, `/`
- Issue reference: User-provided Home Hero visual feedback
- Validation: 22 tests, Nuxt production build, 976px and 390px Playwright checks, no horizontal overflow.

- Type: Improvement
- Title: Add subdued signal field behind Home hero
- Summary: Added a static SVG circuit field with broken emerald lines, small nodes, a localized halo and a darkening veil behind the hero content. The layer is pointer-free, aria-hidden, responsive and reduced-motion safe.
- Affected module/route/tool: `src/components/home-content/HomeHeroSection.vue`, `src/components/home-content/style.scss`, `/`
- Issue reference: User-approved Home hero effect direction
- Validation: 22 tests, Nuxt production build, desktop/mobile Playwright checks and no horizontal overflow.

- Type: Improvement
- Title: Center and customize Home technology rail
- Summary: Repositioned the technology rail under the hero portrait and replaced hard arrows with restrained connector lines and emerald direction markers between the official brand marks.
- Affected module/route/tool: `src/components/home-content/style.scss`, `/`
- Issue reference: User-reported Home hero technology rail composition
- Validation: 22 tests, Nuxt production build, desktop/mobile Playwright checks and no horizontal overflow.

- Type: Feature
- Title: Implement approved Home hero composition
- Summary: Added the exact hero copy and two-column composition, generated a separate transparent waist-up hero asset with a console, layered readable code markup over it, and replaced placeholder technology marks with official Vue/Shopify brand icons plus the Nuxt Design Kit SVG.
- Affected module/route/tool: `src/components/home-content`, `/`, `public/images/hero-mykola-console.webp`, `public/images/brands/nuxt.svg`
- Issue reference: User-provided approved Home hero reference
- Validation: 22 tests, Nuxt production build, desktop/mobile Playwright QA, navigation/CTA route checks, no horizontal overflow, and `git diff --check` passed. No commit, push or deploy.

- Type: Improvement
- Title: Add selective emerald article and CTA decorations
- Summary: Added reusable static CSS decorations: a soft upper-right arc for article context and two low emerald waves for the final CTA. Both are aria-hidden, pointer-free, layered behind content, responsive and reduced-motion safe.
- Affected module/route/tool: `src/components/shared/DecorativeAccent.vue`, article catch-all route, Home CTA
- Issue reference: User-provided article reference
- Validation: 22 tests, Nuxt production build and `git diff --check` passed. Browser automation was unavailable in this environment.

## 2026-10-09 10:31:45 EEST

- Type: Improvement
- Title: Complete shared Person and WebSite structured data baseline
- Summary: Added a shared configurable profile and identity-node builder for runtime SEO and build-time snapshots. Person profile fields and portrait are consistent across routes, with GitHub/LinkedIn sameAs links; WebSite references Person as publisher. Existing route schema and breadcrumb hooks retained.
- Affected module/route/tool: src/config/structuredData.js, src/config/seo.js, scripts/prerender-route-snapshots.mjs, README.md, tests/seo-structured-data.test.js
- Issue reference: GitHub #115
- Validation: 18 tests and production build passed with the production site URL. Tests exercise six core routes, repeat navigation, one JSON-LD script, graph references and runtime/snapshot identity parity. All six built snapshots checked for one parseable graph with production IDs. No external schema-validator, production proof, commit or deployment.

## 2026-10-09 10:22:28 EEST

- Type: Improvement
- Title: Refresh website profile and resume from October 2026 CVs
- Summary: Updated Home and About copy, services, resume summary and skills; replaced the work timeline with four CV-backed roles and six dated courses; removed duplicate/example roles; refreshed Stony portfolio copy while preserving existing project links and images. NDA identities remain undisclosed. Dynamic experience and PDF downloads preserved.
- Affected module/route/tool: `/`, `/about`, `/resume`, `/portfolio`; public/data/site-content.json, resume.json, portfolio.json
- Issue reference: GitHub #70 (CV content refresh complete; browser QA and other portfolio/link review remain pending)
- Validation: 16 tests and production build passed; JSON structure, unique timeline IDs, local CV links and portfolio image paths verified; git diff --check passed. Browser unavailable in CUA. Existing VITE_SITE_URL warning persists; no deployment.

## 2026-10-09 10:19:03 EEST

- Type: Improvement
- Title: Calculate resume experience years automatically
- Summary: Read both October 2026 CVs and used their January 2022 career start as the configurable experienceStartYear. The subtitle now interpolates completed calendar years (4+ in 2026, 5+ in 2027), with a reactive clock for open-page updates. Added year-boundary and invalid-input tests.
- Affected module/route/tool: `/resume`, ResumeComponent.vue, experienceYears.js, site-content.json
- Issue reference: GitHub #70; this subtitle update is complete, broader content refresh remains In Progress.
- Validation: verification passed with 16 tests and production build; the existing timeline loader remained unchanged. Build warned about an unset production site URL and fallback domain; no deployment.

## 2026-10-09 10:14:03 EEST

- Type: Improvement
- Title: Refresh Vue/Nuxt and Shopify downloadable resumes
- Summary: Replaced both resume PDFs with the October 2026 source files while preserving existing download URLs. Verified PDF signatures, file existence and exact source SHA-256 matches.
- Affected module/route/tool: `/resume`, `public/download/`
- Issue reference: GitHub #70 (resume PDF update complete; broader content refresh remains In Progress)

## 2026-02-25 13:45:11 EET

- Type: Improvement
- Title: Start mobile performance pass with route code-splitting and deferred ads script
- Summary: Converted route views to lazy-loaded chunks, moved Google Fonts loading from SCSS `@import` to head `preconnect + stylesheet`, and deferred AdSense script injection until browser idle to reduce initial mobile bundle parse/execute cost and improve PageSpeed opportunities.
- Affected module/route/tool: router route loading, `App.vue`, `index.html`, global styles font loading
- Issue reference: Linear `MYK-19`

## 2026-02-25 13:35:09 EET

- Type: Improvement
- Title: Document production canonical domain for SEO build environment
- Summary: Updated README and release checklist to pin `VITE_SITE_URL` to the production domain `https://mykolamud.pp.ua` and reduce risk of canonical/JSON-LD/OG fallback values pointing to the Worker subdomain.
- Affected module/route/tool: `README.md`, `RELEASE_CHECKLIST.md`, SEO deployment process
- Issue reference: SEO deployment follow-up

## 2026-02-25 13:29:41 EET

- Type: Improvement
- Title: Add release checklist checks for SEO domain fallback validation
- Summary: Updated the production release checklist to require `VITE_SITE_URL` in GitHub Actions secrets and added post-deploy verification steps to catch accidental `example.com` fallback values in source HTML, sitemap, and robots assets.
- Affected module/route/tool: `RELEASE_CHECKLIST.md`, SEO/deploy QA process
- Issue reference: Follow-up to SEO deployment hardening (`MYK-88`, `MYK-90`)

## 2026-02-25 13:09:39 EET

- Type: SEO
- Title: Add build-time prerendered HTML snapshots for core marketing routes
- Summary: Implemented a head-prerender strategy that generates route-specific HTML snapshots for core marketing routes during build, including route metadata and JSON-LD in `<head>`, while keeping the existing SPA + Cloudflare Worker runtime flow unchanged.
- Affected module/route/tool: build pipeline (`package.json`), `scripts/prerender-route-snapshots.mjs`, `README.md`
- Issue reference: Linear `MYK-90`, GitHub `#114`

## 2026-02-25 13:05:11 EET

- Type: SEO
- Title: Improve image metadata hints and CLS safety across remaining components
- Summary: Added missing image loading and decoding hints across navigation, weather, about, blog, and portfolio image components, improved avatar/weather alt fallbacks, and added width/height metadata where fixed or standardized dimensions are available to reduce layout shifts.
- Affected module/route/tool: navigation header avatar, weather widget, about cards, blog images, portfolio images
- Issue reference: Linear `MYK-94`, GitHub `#118`

## 2026-02-25 13:00:13 EET

- Type: SEO
- Title: Expand social preview metadata strategy for OG and Twitter images
- Summary: Extended the SEO manager with default and route-overridable social image metadata (`og:image`, `og:image:alt`, `og:image:width`, `og:image:height`, `twitter:image`, `twitter:image:alt`) and documented image specs plus route override fields in README.
- Affected module/route/tool: `src/config/seo.js`, `index.html`, `README.md`
- Issue reference: Linear `MYK-93`, GitHub `#117`

## 2026-02-25 12:57:46 EET

- Type: SEO
- Title: Add custom 404 page and noindex catch-all route
- Summary: Added a dedicated NotFound page and router catch-all route with noindex SEO metadata and a stable `/404` canonical path to improve invalid URL handling for users and crawlers.
- Affected module/route/tool: `src/views/NotFoundPage.vue`, router catch-all route, route SEO metadata
- Issue reference: Linear `MYK-92`, GitHub `#116`

## 2026-02-25 12:56:12 EET

- Type: SEO
- Title: Generate robots.txt and sitemap.xml during production build
- Summary: Added build-time generation of `dist/robots.txt` and `dist/sitemap.xml` for core indexable routes using `VITE_SITE_URL` as the canonical origin source, with `/game` disallowed in robots output and README documentation for the SEO asset generation flow.
- Affected module/route/tool: build pipeline (`package.json`), `scripts/generate-seo-assets.mjs`, `README.md`
- Issue reference: Linear `MYK-88`, GitHub `#112`

## 2026-02-25 12:48:48 EET

- Type: SEO
- Title: Standardize full SEO H1 format as title plus keyword context
- Summary: Rewrote full SEO H1 strings across primary pages to a consistent `Title | keyword context` format while preserving short visible UI labels via shared header rendering.
- Affected module/route/tool: Home/About/Resume/Portfolio/Blog/Contact/Game headings, `site-content.json`
- Issue reference: Linear `MYK-95`, GitHub `#120`

## 2026-02-25 12:45:10 EET

- Type: SEO
- Title: Preserve full SEO H1 text for shared page headers with short UI labels
- Summary: Fixed shared page header rendering so short visible labels remain in the UI while full H1 titles are preserved in hidden text for SEO and accessibility, including Resume, Portfolio, and Blog pages where prefix-based suffix splitting was dropping the full heading.
- Affected module/route/tool: `PageSectionHeader.vue`, `AboutSectionHeader.vue`
- Issue reference: Linear `MYK-95`, GitHub `#120`

## 2026-02-25 12:41:36 EET

- Type: SEO
- Title: Add route-aware JSON-LD structured data baseline
- Summary: Implemented centralized JSON-LD generation in the SEO manager with route-aware `WebPage`/`AboutPage`/`CollectionPage`/`ContactPage` nodes plus shared `WebSite`, `Person`, and `BreadcrumbList` graph output updated on route changes.
- Affected module/route/tool: `src/config/seo.js`, router SEO metadata config
- Issue reference: Linear `MYK-91`, GitHub `#115`

## 2026-02-25 12:36:17 EET

- Type: Improvement
- Title: Shorten visible page H1 labels while preserving full SEO headings
- Summary: Updated top-level page H1 rendering to show short labels in the UI while keeping the full SEO heading text in visually hidden spans inside the same H1 for semantic and crawler-friendly output.
- Affected module/route/tool: Home/About/Resume/Portfolio/Blog/Contact/Game page headers, shared section header components
- Issue reference: Linear `MYK-95`, GitHub `#120`

## 2026-02-25 12:30:19 EET

- Type: Improvement
- Title: Align route SEO copy lengths and page H1 headings with SEMrush-friendly ranges
- Summary: Added semantic H1 support to shared page headers, set visible H1 headings across key pages, normalized route SEO titles/descriptions to target length ranges, and updated Home/Game H1 text plus content titles for better SEO audits.
- Affected module/route/tool: shared page headers, Home/About/Resume/Portfolio/Blog/Contact/Game headings, router SEO meta config, `site-content.json`
- Issue reference: Linear `MYK-89`, Linear `MYK-95`, GitHub `#113`, GitHub `#120`

## 2026-02-25 12:18:41 EET

- Type: Feature
- Title: Implement route-level SEO metadata manager for SPA routes
- Summary: Added centralized route-level SEO metadata management (title, description, canonical, robots, Open Graph, Twitter tags) with immediate route-change syncing, route SEO config in router meta, and improved base SEO placeholders in `index.html`.
- Affected module/route/tool: `src/config/seo.js`, `src/router/index.js`, `src/App.vue`, `index.html`, `README.md`
- Issue reference: Linear `MYK-87`, GitHub `#111`

## 2026-02-25 12:02:39 EET

- Type: Refactor
- Title: Centralize site-content loading into single shared composable
- Summary: Removed duplicate `site-content.json` loaders (`useAboutPage`, navigation avatar fetch helper) and switched About/Navigation consumers to `useSiteContent` as the single authoritative content loader with shared caching/error behavior.
- Affected module/route/tool: `useSiteContent`, About page, Navigation header avatar
- Issue reference: Linear `MYK-26`, GitHub `#88`

## 2026-02-25 11:54:20 EET

- Type: Improvement
- Title: Centralize external endpoint URLs in env-driven config layer
- Summary: Replaced hardcoded remote API hosts in blog, portfolio, audio, testimonial, services, fun facts, and weather modules with `src/config/remoteEndpoints.js`, added environment override support, and documented optional `VITE_*` endpoint variables in README.
- Affected module/route/tool: `src/config/remoteEndpoints.js`, blog/portfolio composables, Pinia stores, weather widget, `README.md`
- Issue reference: Linear `MYK-28`, GitHub `#89`

## 2026-02-25 11:46:04 EET

- Type: Fix
- Title: Remove frontend Telegram secret env references from docs
- Summary: Completed the MYK-6 cleanup by removing legacy `VITE_TELEGRAM_*` variables from README examples and keeping the documented contact flow on Worker proxy endpoint plus server-side Cloudflare secrets only.
- Affected module/route/tool: Documentation (`README.md`), contact delivery setup docs
- Issue reference: Linear `MYK-6`, GitHub `#65`

## 2026-02-25 11:40:08 EET

- Type: Improvement
- Title: Enable dev refresh for site-content without manual reload
- Summary: Added dev-only cache busting and lightweight polling for shared site-content loaders so JSON edits are re-fetched during local development while production caching behavior remains unchanged.
- Affected module/route/tool: `useSiteContent`, `useAboutPage`, navigation avatar content fetch
- Issue reference: Linear `MYK-34`, GitHub `#97`

## 2026-02-25 11:21:16 EET

- Type: Refactor
- Title: Move Home hero rotating text content from homeData.js to JSON
- Summary: Moved Home hero display name and rotating title strings to `site-content.json` and refactored `homeData.js` into a rotation-only composable that consumes a reactive titles list.
- Affected module/route/tool: Home hero (`/`), `homeData.js`, `HomeComponent.vue`, `site-content.json`
- Issue reference: Linear `MYK-85`, GitHub `#105`

## 2026-02-25 11:14:26 EET

- Type: Improvement
- Title: Improve Home hero toolkit panel readability
- Summary: Reworked the Home hero toolkit panel to show top technologies by default and moved the full list behind an expand/collapse action, removing duplicated pill rendering in the default state.
- Affected module/route/tool: Home page hero panel (`/`), `HomeHeroSection.vue`, `home-content/style.scss`
- Issue reference: Linear `MYK-84`, GitHub `#104`

## 2026-02-25 11:10:28 EET

- Type: Refactor
- Title: Split Home page into presentational sections
- Summary: Decomposed `HomeComponent.vue` into section components (Hero, Values, Workflow, CTA) and moved fallback home copy to a dedicated module while preserving JSON-driven content and current UI.
- Affected module/route/tool: Home page (`/`), `home-content/*`
- Issue reference: Linear `MYK-83`, GitHub `#103`

## 2026-02-25 11:05:31 EET

- Type: Refactor
- Title: Move Home page default text to site-content JSON
- Summary: Extracted Home page static copy (hero, values, workflow, CTA, and fallback toolkit labels) from `HomeComponent.vue` into `public/data/site-content.json` and kept fallback values in the component for safe rendering.
- Affected module/route/tool: Home page (`/`), `HomeComponent.vue`, `site-content.json`
- Issue reference: Linear `MYK-82`, GitHub `#102`

## 2026-11-25

- Type: Feature
- Title: Add technology ping and receive flow to Hero architecture
- Summary: Added the writing → sending → received sequence: the console switches to each technology snippet, its route turns blue, a ping-dot travels to the icon, the node receives an emerald highlight and the next connection begins.
- Affected module/route/tool: `src/components/home-content/HomeHeroSection.vue`, `src/components/home-content/style.scss`, `/`
- Issue reference: User-requested animated technology transfer interaction
- Validation: 22 tests, Nuxt production build, `git diff --check`, reduced-motion fallback. No commit, push or deploy.

- Type: Feature
- Title: Port portfolio routes and SEO contract to Nuxt
- Summary: Added Nuxt route wrappers for the existing public pages, centralized route SEO metadata and JSON-LD generation, and added SSR-safe guards for weather and clock widgets while preserving the current views and design.
- Affected module/route/tool: Nuxt `app/pages`, `app/composables/usePortfolioSeo.js`, `app/utils/routeSeo.js`, weather/clock widgets, all public routes
- Issue reference: GitHub `#136`

## 2026-11-25

- Type: Feature
- Title: Integrate Shopify Storefront blog into Nuxt
- Summary: Added server-only Shopify Storefront GraphQL endpoints, normalized articles to the existing blog contract, added local fallback data, article routes and Article JSON-LD without exposing Shopify credentials to browser code.
- Affected module/route/tool: Nuxt blog listing/article routes, `/api/blog`, Shopify Storefront GraphQL adapter, blog components and runtime config
- Issue reference: GitHub `#137`

## 2026-11-25

- Type: Feature
- Title: Add architecture-driven Hero code flow
- Summary: Connected the architecture map to the console: the active technology now changes the live snippet and file context, highlights its node, and the SVG data dots animate the transfer paths in a continuous loop.
- Affected module/route/tool: `src/components/home-content/HomeHeroSection.vue`, `src/components/home-content/style.scss`, `/`
- Issue reference: User-requested technology-to-code ping flow
- Validation: 22 tests, Nuxt production build, `git diff --check`, reduced-motion fallback. No commit, push or deploy.

- Type: Improvement
- Title: Verify Nuxt shell runtime and SSR routes
- Summary: Verified the Nuxt dev server, all public routes and dynamic blog article SSR; added the Nuxt compatibility date and a deterministic Home display-name fallback to remove the SSR prop warning.
- Affected module/route/tool: Nuxt runtime, `nuxt.config.ts`, Home SSR fallback, public routes
- Issue reference: GitHub `#138`

## 2026-11-25 — Design system foundation

- Type: Refactor / Improvement
- Title: Establish the shared Mykola Mud portfolio design system
- Summary: Recorded the user-provided dark graphite and emerald design system and implemented its shared tokens, typography baseline, Nuxt shell, common header/navigation, accessible mobile menu, button states, focus treatment and reduced-motion support.
- Module/routes: global styles, layout shell, shared navigation, all routes
- Issue reference: Migration epic #134 / user design-system brief

## 2026-11-25 — Home reference redesign

- Type: Improvement
- Title: Rebuild Home around the supplied portfolio reference
- Summary: Added the reference-led Home composition with a focused hero, Vue code preview, real profile content, expertise strip, workflow, selected portfolio work and CTA. Content remains sourced from existing JSON data and portfolio assets.
- Module/routes: `src/components/home-content`, `/`
- Validation: Nuxt production build, 22 tests, desktop/mobile browser snapshots and `git diff --check` passed.

## 2026-11-25 — Hero visual refinement

- Type: Improvement
- Title: Replace hero placeholder with real portfolio work
- Summary: Replaced the synthetic code preview and blobs with a real Airmazing portfolio screenshot in an accessible browser frame, keeping only restrained geometric emerald accents.
- Module/routes: `src/components/home-content`, `/`
- Validation: Nuxt production build, 22 tests, desktop browser snapshot and `git diff --check` passed.

## 2026-11-25 — Component inventory foundation

- Type: Feature / Refactor
- Title: Add the live portfolio design system inventory
- Summary: Added `/design-system` with color, type, button, form, selection, navigation, feedback, surface, icon, spacing, radius/shadow and motion states. Recorded the reusable component inventory and adoption rules in `docs/design-system.md`.
- Module/routes: `src/components/design-system`, `/design-system`, global tokens
- Validation: Nuxt production build, 22 tests, desktop/mobile browser snapshots and `git diff --check` passed.

## 2026-11-26 16:31 EET — Portfolio preview refinement

- Type: Improvement
- Title: Keep project screenshots complete and paginate portfolio
- Summary: Added restrained browser frames sized to the supplied 16:10 screenshots, preserving the full image while reducing empty side gutters; the featured project also gets a subtle second-image preview on larger screens. Added six projects per page with compact pagination. Filters reset to page one, page state clamps when result counts change, and projects without images receive a composed empty preview instead of a broken image.
- Module/routes: portfolio cards and featured project, `/portfolio`
- Issue reference: GitHub `#161`
- Validation: 29 tests, Nuxt production build, Vite production build, desktop and 390px browser checks, modal open, `git diff --check`, and Prettier passed. No horizontal overflow at 390px; four missing Shopify images showed the empty preview without broken images.

## 2026-11-26 16:38 EET — Portfolio loading state

- Type: Improvement
- Title: Add a compact Shopify portfolio preloader
- Summary: Replaced the plain loading sentence with a compact emerald status panel and a restrained spinner. The status is announced to assistive technology, stays within the portfolio section, and becomes static for reduced-motion users.
- Module/routes: `PortfolioItemComponent`, `/portfolio`
- Issue reference: GitHub `#161`
- Validation: 29 tests, Vite and Nuxt production builds, Prettier, and `git diff --check` passed.

## 2026-11-26 16:46 EET — Project domains in preview frames

- Type: Improvement
- Title: Show project domains in portfolio browser frames
- Summary: Added a centered, compact domain label to feature and card preview chrome, derived from each Shopify project URL and truncated responsively when space is limited.
- Module/routes: portfolio feature and project cards, `/portfolio`
- Issue reference: GitHub `#161`
- Validation: 29 tests, Vite and Nuxt production builds, desktop and 320px browser checks, Prettier, and `git diff --check` passed. No horizontal overflow at 320px.

## 2026-11-26 17:02 EET — Fill portfolio preview frames

- Type: Improvement
- Title: Give project screenshots more space in portfolio cards
- Summary: Widened the featured screenshot frame and let card screenshots fill their browser frames. Tuned the media ratio closer to the 16:10 Shopify screenshots, preserving full images without harsh cropping.
- Module/routes: portfolio feature and project cards, `/portfolio`
- Issue reference: GitHub `#161`
- Validation: Vite and Nuxt production builds, desktop and 390/320px browser checks, Prettier, and `git diff --check` passed. No horizontal overflow at mobile widths.

## 2026-11-26 17:18 EET — Unify the portfolio project catalog

- Type: Improvement
- Title: Replace the featured-first layout with equal project cards
- Summary: Replaced the oversized featured project and secondary-card layout with one responsive two-column catalog. Each Shopify project now uses the same preview frame, title, type label, description, technology chips, and case-study affordance. Kept six projects per page, filter-driven page reset, domain labels, missing-image fallback, compact loading state, and the accessible project dialog/gallery. Added reduced-motion handling for card hover movement.
- Module/routes: portfolio project catalog, `/portfolio`
- Issue reference: GitHub `#161`
- Validation: 29 tests, Nuxt and Vite production builds, Prettier, `git diff --check`, and browser checks for six projects on page one, four on page two, filter reset, modal open/Escape close, and no horizontal overflow at 1440/1024/768/390/320px.

## 2026-11-26 17:29 EET — Refine portfolio card badges

- Type: Improvement
- Title: Separate project types from technology tags
- Summary: Moved each project type into a compact floating badge on the preview frame, with an emerald outline and static indicator dot. Restyled technology tags as quiet outlined chips that pick up an emerald tint when the card is hovered or focused. Kept the badge clear of the browser-frame domain label and within narrow cards.
- Module/routes: portfolio project cards, `/portfolio`
- Issue reference: GitHub `#161`
- Validation: 29 tests, Nuxt and Vite production builds, Prettier, `git diff --check`, desktop visual review, and 320/390px checks for badge fit, chip fit, and no horizontal overflow.

## 2026-11-26 17:32 EET — Simplify portfolio case-study metadata

- Type: Improvement
- Title: Hide vendor metadata in project dialogs
- Summary: Removed the `Vendor · …` line from the project dialog and deleted its unused style. Project type and technology details remain visible.
- Module/routes: portfolio project dialog, `/portfolio`
- Issue reference: GitHub `#161`
- Validation: 29 tests, Nuxt and Vite production builds, Prettier, `git diff --check`, and browser verification that the dialog omits vendor metadata while retaining the project type and technology.

## 2026-11-26 17:38 EET — Refine the portfolio case-study dialog

- Type: Improvement
- Title: Give the project dialog a clearer gallery and detail hierarchy
- Summary: Refined the dialog into a framed screenshot stage with consistent SVG gallery arrows, a clearer emerald active-thumbnail state, and technology chips. Grouped the project type, title and description as one introduction; kept project actions at the bottom of the details column. Preserved the desktop split, mobile gallery-first stack, focus handling and reduced-motion behavior.
- Module/routes: portfolio project dialog, `/portfolio`
- Issue reference: GitHub `#161`
- Validation: 29 tests, Nuxt and Vite production builds, Prettier, `git diff --check`, desktop visual review at 1440px, 1024px two-column check, 768/390/320px stacked checks, technology-chip fit, Escape close and focus restoration, and reduced-motion preference.

## 2026-11-26 17:44 EET — Simplify portfolio cards and add a third column

- Type: Improvement
- Title: Reduce card framing and fit three projects on wide screens
- Summary: Removed the outer card and media outlines, leaving one restrained browser-frame border. Changed the type badge to a square-cornered emerald label and flattened technology chips to remove more nested lines. The catalog now uses three columns above 1100px, two at intermediate widths, and one below 768px.
- Module/routes: portfolio project cards, `/portfolio`
- Issue reference: GitHub `#161`
- Validation: 29 tests, Nuxt and Vite production builds, Prettier, `git diff --check`, and browser checks at 1440/1024/768/390/320px confirming the 3/2/1 column breakpoints, badge fit, and no horizontal overflow.

## 2026-11-26 17:55 EET — Fix Home selected-work previews and dialog

- Type: Fix
- Title: Show Shopify previews and open case studies from Home
- Summary: Normalize Shopify image-set entries before rendering Home previews, show a clean fallback for missing images, and open the shared accessible project dialog from each card instead of routing to `/portfolio`. Added compact square-cornered project-type and technology badges.
- Module/routes: Home selected-work section and shared portfolio dialog, `/`, `/portfolio`
- Issue reference: GitHub `#161`
- Validation: 29 tests, Nuxt and Vite production builds, Prettier, and `git diff --check` passed. Browser checks confirmed Shopify image URLs load for the first two Home projects (the third has no Shopify image and shows the fallback), card activation keeps `/` and opens the dialog, Escape restores focus, the shared dialog still works on `/portfolio`, and there is no horizontal overflow at 1440/1024/768/390/320px. Reduced-motion preference was enabled during the mobile dialog check.

## 2026-11-26 18:01 EET — Match portfolio card action to Home

- Type: Improvement
- Title: Use the Home plus action on portfolio cards
- Summary: Replaced the portfolio card arrow with the Home-style square plus control and matched its restrained 45-degree hover/focus turn. Kept the existing card layout, category badge, technology tags, and dialog activation.
- Module/routes: portfolio cards, `/portfolio`
- Issue reference: GitHub `#161`
- Validation: Vite production build, Prettier, and `git diff --check` passed. Browser verified the 30px plus badge and its 45-degree hover state, existing modal activation and Escape close, 3/2/1 responsive columns, and no horizontal overflow at 1440/1024/768/390/320px.

## 2026-11-26 18:06 EET — Keep modal gallery arrows centered on hover

- Type: Fix
- Title: Prevent modal navigation buttons from jumping
- Summary: Prevented shared app-button hover and active transforms from overriding the gallery arrows' vertical centering. The arrows retain their color response without shifting position.
- Module/routes: portfolio project modal, `/portfolio`
- Issue reference: GitHub `#161`
- Validation: Vite production build, Prettier, and `git diff --check` passed. Browser reproduction showed the shared app-button hover moving the next arrow down 22px; after the fix its bounding box stayed identical on hover while its accent color changed.

## 2026-11-26 18:09 EET — Refine portfolio dialog title and type badge

- Type: Improvement
- Title: Reduce case-study title size and clarify project type
- Summary: Reduced the dialog title from the shared 41px section-heading cap to a responsive 25–32px scale and let it use the full details column. Styled the project type as a compact emerald badge with a square corner, matching the portfolio card treatment.
- Module/routes: portfolio project dialog, `/portfolio`
- Issue reference: GitHub `#161`
- Validation: Vite production build, Prettier, and `git diff --check` passed. Browser review confirmed a 32px title in two lines on a wide modal, compact emerald project-type badge, and no horizontal overflow at 1440/1024/768/390/320px.

## 2026-11-26 23:41 EET — Rebuild Blog on shared header rails

- Type: Improvement
- Title: Align Blog content and restore readable article excerpts
- Summary: Removed the Blog route's nested width caps and aligned its page, section edges and CTA to the shared header gutters. Rebalanced the featured story, standardized Blog type sizes on shared tokens, and replaced full-body excerpts with concise text previews. Applied the same outer rails to article routes and constrained long-form article copy to a readable measure.
- Module/routes: Blog listing and article pages, `/blog`, `/blog/:handle`
- Issue reference: GitHub `#166`
- Validation: Nuxt production build, Prettier, and `git diff --check` passed. Playwright verified shared header rails and no horizontal overflow at 1440/1024/768/390/320px; topic filter, search, reset, preview modal, Escape close, scroll lock, focus restoration and reduced-motion behavior worked. Direct article rendering was checked at 320px. The current Shopify response contains two posts, so pagination controls were correctly hidden and could not be exercised in the browser.

## 2026-11-26 23:48 EET — Give the featured Blog story more room

- Type: Improvement
- Title: Widen the featured article title and excerpt
- Summary: Removed the featured content's max-width cap, widened its title measure from 32ch to 48ch and its excerpt from 70ch to 90ch. The copy now uses more of the available column while retaining a readable line length.
- Module/routes: Blog featured article, `/blog`
- Issue reference: GitHub `#166`
- Validation: Nuxt production build, Prettier and `git diff --check` passed. Playwright confirmed the wider text measures at 1440px, containment at 1024px and 768px, and no horizontal overflow.

## 2026-11-26 23:58 EET — Make Blog list rows direct article links

- Type: Improvement
- Title: Remove article previews and clarify clickable Blog rows
- Summary: Removed the Blog preview modal and made each list row a single keyboard-accessible link to its article. Brought category, author, date and reading time above a larger title, kept the excerpt with the story, and added restrained hover, focus and arrow states. The featured index is now decorative; its title and Read article action remain direct links.
- Module/routes: Blog listing, `/blog`, `/blog/:handle`
- Issue reference: GitHub `#166`
- Validation: Nuxt production build, scoped Prettier and `git diff --check` passed. Playwright confirmed row links navigate to article routes, search filters remain functional, no modal is rendered, keyboard focus is visible, reduced-motion removes transitions, and horizontal overflow is 0 at 1440/1024/768/390/320px. Current Shopify data has 3 posts, so pagination is hidden.

## 2026-11-27 00:13 EET — Refine Blog article reading layout

- Type: Improvement
- Title: Add article breadcrumbs and improve long-form reading styles
- Summary: Added accessible Home / Blog / article breadcrumbs and matching schema.org BreadcrumbList data. Centered the article heading and body on the same readable measure, shortened long excerpts used as the article intro without changing body content, formatted publication dates, and refined prose headings, inline/code blocks, lists, quotes, tables, figures, links and source notes. Corrected JSON-LD output so it renders as a valid script body rather than a `children` attribute.
- Module/routes: Blog article page and article SEO, `/blog/:handle`
- Issue reference: GitHub `#166`
- Validation: Nuxt production build, scoped Prettier and `git diff --check` passed. Playwright verified valid JSON-LD with the three visible breadcrumb entries, navigation back to `/blog`, visible breadcrumb focus, 0 horizontal overflow at 1440/1024/768/390/320px, and no browser console errors.

## 2026-11-27 00:23 EET — Add Blog article section navigation

- Type: Improvement
- Title: Break long Blog articles into navigable sections
- Summary: Added generated, duplicate-safe anchors for article H2 headings and a section navigator that stays beside the prose on desktop, highlights the current section, and collapses into a native disclosure on smaller screens. Kept article HTML and native hash navigation intact; reduced-motion users get no nav transitions.
- Module/routes: Blog article page, `/blog/:handle`
- Issue reference: GitHub `#166`
- Validation: Nuxt production build, scoped Prettier and `git diff --check` passed. Playwright verified all 5 H2 anchors and matching links, desktop/mobile navigation modes at 1440/1024/768/390/320px, no horizontal overflow, mobile disclosure and hash navigation, direct fragment loading, reduced-motion transition suppression, and no browser console errors. Dev console retains Vue Router fragment lookup and `definePageMeta` warnings during dynamic route loading; fragment target and active state resolve after render. GitHub issue #166 and both project fields are Done.

## 2026-11-27 00:31 EET — Align Blog article masthead

- Type: Improvement
- Title: Integrate article heading with the reading column
- Summary: Aligned the article category, title and author/date metadata with the prose column and removed the excerpt from the article header so it no longer repeats the opening paragraph. Kept the cover image across the wider reading rail.
- Module/routes: Blog article page, `/blog/:handle`
- Issue reference: GitHub `#166`
- Validation: Nuxt production build, scoped Prettier and `git diff --check` passed. Playwright confirmed header and prose share the same left edge at 1440/1024/768/390/320px, duplicate excerpt is absent, horizontal overflow is 0, and there are no browser console errors.

## 2026-11-27 00:37 EET — Widen Blog article reading column

- Type: Improvement
- Title: Use more of the article page width
- Summary: Expanded the article and prose grid measure from 72ch to 84ch while preserving the compact contents rail and single-column responsive layout.
- Module/routes: Blog article page, `/blog/:handle`
- Issue reference: GitHub `#166`
- Validation: Nuxt production build, scoped Prettier and `git diff --check` passed. Playwright confirmed the prose column widened from 617px to 723px at 1440px, masthead and prose remain aligned at all checked widths, mobile contents mode remains active below 980px, horizontal overflow is 0 at 1440/1024/768/390/320px, and there are no browser console errors.

## 2026-11-27 00:43 EET — Align Blog article to header rails

- Type: Improvement
- Title: Expand article layout to the shared page container
- Summary: Expanded the article masthead, cover image and reading layout to the full shared header rails. Kept prose at a readable 90ch maximum and anchored the compact contents navigation to the right rail; smaller screens remain single-column.
- Module/routes: Blog article page, `/blog/:handle`
- Issue reference: GitHub `#166`
- Validation: Nuxt production build, scoped Prettier and `git diff --check` passed. Playwright verified exact shared header/article rail alignment at 1440/1024/768/390/320px, no horizontal overflow, desktop sidebar and mobile disclosure modes, and no browser console errors.

## 2026-11-27 00:48 EET — Refine Blog article content styles

- Type: Improvement
- Title: Style long-form article content elements
- Summary: Tuned the lead paragraph and H2 rhythm, constrained prose/list/source-note measures, refined inline-code chips, and gave preformatted commands a distinct scrollable code surface. Kept the article container and reading navigation unchanged.
- Module/routes: Blog article page, `/blog/:handle`
- Issue reference: GitHub `#166`
- Validation: Nuxt production build, scoped Prettier and `git diff --check` passed. Playwright rendered representative paragraph, H2, list, inline code, pre/code and source-note markup; verified 0 horizontal overflow at 1440/1024/768/390/320px and no browser console errors.

## 2026-11-27 00:54 EET — Add stronger Blog article color accents

- Type: Improvement
- Title: Emphasize article headings and terminal commands
- Summary: Increased the emerald accent on H2 rules, inline code, list markers and source links. Detects shell command blocks separately and styles them as the site's terminal with a title bar, status lights and a prompt, while keeping regular code blocks in their neutral code surface.
- Module/routes: Blog article page, `/blog/:handle`
- Issue reference: GitHub `#166`
- Validation: Nuxt production build, scoped Prettier and `git diff --check` passed. Playwright verified the real Vite+ article's command block receives the terminal class and title/prompt, with desktop/mobile rendering and 0 horizontal overflow at 1440/1024/768/390/320px; browser console errors: 0.

## 2026-11-27 01:00 EET — Style Blog article breadcrumbs as a path

- Type: Improvement
- Title: Give article breadcrumbs a compact technical path style
- Summary: Changed visible breadcrumb segments to `~ / blog / article title`, used monospace typography for the route, and accented separators with the shared emerald color. Kept Home and Blog destinations, current-page semantics, keyboard focus styling, and natural wrapping on narrow screens.
- Module/routes: Blog article page, `/blog/:handle`
- Issue reference: GitHub `#166`
- Validation: Nuxt production build, scoped Prettier and `git diff --check` passed. Playwright checked breadcrumb links/current-page text, path wrapping and page width at 1440/1024/768/390/320px; browser console errors: 0.

## 2026-11-27 01:03 EET — Keep Blog breadcrumb on one line

- Type: Improvement
- Title: Truncate long article breadcrumb titles
- Summary: Prevented breadcrumb segments from wrapping and made long current-page titles truncate with an ellipsis while retaining the full title in the accessible DOM.
- Module/routes: Blog article page, `/blog/:handle`
- Issue reference: GitHub `#166`
- Validation: Nuxt production build, scoped Prettier and `git diff --check` passed. Playwright injected a long title and confirmed a single-row breadcrumb, ellipsis truncation, and no horizontal overflow at 1440/1024/768/390/320px; browser console errors: 0.

## 2026-11-27 01:17 EET — Scale Blog topic filters for larger tag sets

- Type: Improvement
- Title: Keep Blog topic filters compact with searchable overflow
- Summary: Measure the topic row and show only chips that fit, with the remaining count in a `+N` control. Its anchored dropdown searches all topics, shows matching post counts and keeps the selected topic visible in the chip row. Escape and outside clicks close the menu; reduced-motion users get no chevron movement.
- Module/routes: Blog listing, `/blog`
- Issue reference: GitHub `#167`
- Validation: Nuxt production build, scoped Prettier and `git diff --check` passed. Playwright verified 117 topics (100 temporary QA topics added in-browser) at 1440/1024/768/390/320px: exact hidden counts, no row/page overflow, all topics searchable, menu stays in viewport, selection filters posts, and keyboard/outside/empty-search states work. Reduced-motion and browser console checked; errors: 0.

## 2026-11-27 12:38 EET — Prevent Blog article navigation flash

- Type: Fix
- Title: Reuse loaded Blog data when opening an article
- Summary: Article navigation now immediately reuses the full post from the cached Blog payload and does not wait for a duplicate API request. Uncached client navigation shows an article loading state; direct article loads continue to render through SSR. The page-query breadcrumb remains intact.
- Module/routes: Blog article page, `/blog?page=2` → `/blog/:handle`
- Issue reference: GitHub `#169`
- Validation: Production build, scoped Prettier and `git diff --check` passed. Production preview confirmed an immediate article view from page 2, the `blog / page 2` breadcrumb, and return to page 2.

## 2026-11-27 12:49 EET — Refine technical Blog article styling

- Type: Improvement
- Title: Give Shopify article content a consistent technical reading style
- Summary: Added numbered H2 markers, an accented lead paragraph, clearer H3s, semantic emphasis styles for strong/em/mark/kbd/samp/abbr, richer quote surfaces, and a window header for every code sample. JavaScript-like code receives safely escaped token colors; recognized shell commands retain the distinct terminal label and palette. The same article template applies to every post.
- Module/routes: Blog article content, `/blog/:handle`
- Issue reference: GitHub `#166`
- Validation: Nuxt production build, scoped Prettier and `git diff --check` passed. Production preview verified numbered headings, highlighted code samples, terminal styling on the Vite+ post, zero hydration errors on direct article load, and no horizontal overflow at 1440px or 390px.

## 2026-11-27 14:28 EET — Match Resume atmosphere to Home

- Type: Improvement
- Title: Reuse Home circuit and meteor atmosphere on Resume
- Summary: Extended the shared Home artifact field with Resume-specific anchors so circuit traces connect the Resume sections and CTA. Rebuilt the Resume contact CTA with the shared Home CTA structure and accent styling; removed the custom arc decoration.
- Module/routes: Resume, `/resume`; shared artifact field remains active on Home and Portfolio
- Issue reference: GitHub `#171`
- Validation: Nuxt production build, scoped Prettier and `git diff --check` passed. Production preview confirmed circuit nodes/traces, meteor animation in standard motion mode, meteors hidden with reduced motion, and no horizontal overflow at 1440/1024/768/390/320px. Direct reload had no console errors; Home retained its shared artifact field.

## 2026-11-27 14:45 EET — Add technology icons to Resume skills

- Type: Improvement
- Title: Show technology icons beside Resume skill names
- Summary: Extracted the existing Home expertise icon mapping into a shared helper and reused it in both Resume skill groups. Each skill now displays a compact brand or category icon beside its readable text, preserving brand colors and using a text mark for TypeScript.
- Module/routes: Home expertise, `/`; Resume core stack, `/resume`
- Issue reference: GitHub `#172`
- Validation: Nuxt production build, scoped Prettier and `git diff --check` passed. Production preview verified all 33 skill entries have an icon/mark, the Nuxt icon asset loads, decorative icons are hidden from assistive technology, Home retains its 21 existing expertise icons, no console errors, and no horizontal overflow at 1440/1024/768/390/320px.

## 2026-11-27 14:54 EET — Keep Resume experience within the sidebar

- Type: Improvement
- Title: Expand Resume experience when it fits beside Education
- Summary: Resume now measures the complete timeline against the adjacent skills and Education sidebar. It opens with all roles when they fit; otherwise it shows the latest two and the existing expand control. The measurement responds to content and viewport changes, while preserving a visitor's manual choice.
- Module/routes: Resume, `/resume`
- Issue reference: GitHub `#173`
- Validation: Nuxt production build, scoped Prettier and `git diff --check` passed. Production preview confirmed all four roles open by default at 1440px, and auto-collapse with a working expand/collapse control when overflow is introduced and at widths 1024/768/390/320px. Manual expansion persists through a viewport resize; zero browser console errors.

## 2026-11-27 — Present the GitHub project accurately

- Type: Improvement
- Title: Align repository documentation and metadata with the production stack
- Summary: Rewrote the README around the Nuxt 4 portfolio, Shopify Storefront API and Cloudflare Workers; standardized the repository on npm; removed the unused Yarn lockfile and sample Jekyll Pages workflow; updated the GitHub description and topics.
- Module/routes: Repository documentation, CI and GitHub project metadata
- Issue reference: GitHub `#94`
- Validation: README Prettier check and `git diff --check` passed. Verified GitHub description, homepage and topic list through the GitHub API. No application tests run because this change only updates repository documentation and configuration.

## 2026-11-27 16:20 EET — Reshape the About profile page

- Type: Improvement
- Title: Match About to the shared profile-page design
- Summary: Rebuilt the About intro around the existing profile copy, contacts and transparent portrait; restyled services, client logos, testimonials and metrics as open sections; added the shared Home contact CTA. Preserved existing client identities, quotes and metrics, with three testimonials shown initially and an accessible expand control.
- Module/routes: About, `/about`
- Issue reference: GitHub `#174`
- Validation: Nuxt production build, scoped Prettier and `git diff --check` passed. Production preview confirmed the page and transparent hero portrait at desktop and mobile widths; no horizontal overflow at 390px. `npm run verify` still reports one unrelated existing failure in `tests/usePosts.test.js` (`state.openModal is not a function`); 28 other tests passed.

## 2026-11-27 16:27 EET — Align About with the full-width site layout

- Type: Fix
- Title: Restore shared width and atmosphere on About
- Summary: Removed the legacy constrained, scrollable About panel by matching the full-width app-content and header gutters used by Portfolio and Resume. Reused the shared Home artifact field with About-specific circuit anchors across the profile, sections and CTA; falling meteors are active again. Standardized About section badges to the site's plain accent eyebrow style.
- Module/routes: About and shared layout, `/about`
- Issue reference: GitHub `#174`
- Validation: Nuxt production build, scoped Prettier and `git diff --check` passed. Production preview confirmed the page spans the viewport content width, circuit field spans the full content height, four meteor elements are present, and no horizontal overflow at 320/390/768/1024/1440px. Browser console reported no errors.

## 2026-11-27 16:40 EET — Blend and animate the About portrait edge

- Type: Improvement
- Title: Fade the profile portrait into a subtle moving mist
- Summary: Added a vertical alpha fade to the portrait's lower edge and two soft mist layers that drift slowly with opacity and transform. The static blur stays fixed; the animation is disabled for reduced-motion preferences.
- Module/routes: About profile portrait, `/about`
- Issue reference: GitHub `#174`
- Validation: Nuxt production build, scoped Prettier and `git diff --check` passed. Production preview confirmed the alpha mask, 18-second smoke motion, reduced-motion disabling, no browser errors, and no horizontal overflow at 390px.

## 2026-11-27 16:46 EET — Soften the portrait fade

- Type: Fix
- Title: Extend the About portrait fade to remove its hard edge
- Summary: Started the portrait mask fade higher and spread opacity changes across a longer, smoother gradient so the lower image edge dissolves gradually into the page background.
- Module/routes: About profile portrait, `/about`
- Issue reference: GitHub `#174`
- Validation: Nuxt production build, scoped Prettier and `git diff --check` passed. Production preview confirmed the softened desktop edge with no browser errors; reduced-motion behavior remains unchanged.

## 2026-11-27 16:59 EET — Make the portrait mist visibly read as fog

- Type: Fix
- Title: Shape the portrait mist into visible rising wisps
- Summary: Replaced the faint green glow with broader, desaturated gray-green fog banks and separated rising wisps. The two layers drift slowly at different speeds while keeping the face unobscured; reduced-motion still disables animation.
- Module/routes: About profile portrait, `/about`
- Issue reference: GitHub `#174`
- Validation: Nuxt production build, scoped Prettier and `git diff --check` passed. Production preview confirmed visible fog wisps on desktop/mobile and `animation: none` for reduced motion; no browser errors.

## 2026-11-27 — Refine portrait cloud transition

- Type: Improvement
- Title: Shape overlapping cloud banks at the portrait base
- Summary: Replaced narrow mist wisps with broad, irregular overlapping cloud banks, a dark grounding layer, and opposing slow drift.
- Module/routes: About portrait, `/about`
- Issue reference: GitHub `#174`
- Validation: Production build and `git diff --check` passed. Visual browser review remains pending.

## 2026-11-27 — Blur the portrait edge itself

- Type: Fix
- Title: Replace cloud overlays with progressive portrait blur
- Summary: Removed colored cloud banks and smoke motion. Two masked backdrop blur layers progressively soften the lower image into its existing alpha fade.
- Module/routes: About portrait, `/about`
- Issue reference: GitHub `#174`
- Validation: Production build and `git diff --check` passed; browser visual review pending.

## 2026-11-27 — Stabilize the About intro expansion

- Type: Fix
- Title: Smooth the profile copy toggle and anchor the portrait
- Summary: Kept the first description and toggle stable, animated additional copy with measured height and opacity, supported rapid transition cancellation and reduced motion, and aligned the portrait to the intro's top edge with a fixed frame so desktop expansion no longer repositions it. Rewrote the profile copy to position the work at senior level and removed the phrasing that singled out JATAPP; the dated resume entry remains historical, ending in October 2026.
- Module/routes: About profile intro, `/about`
- Issue reference: GitHub `#174`
- Validation: Nuxt production build, scoped Prettier and `git diff --check` passed. Live browser interaction confirmed the portrait's desktop coordinates stayed identical after expansion, reduced-motion expands without a transition, text fully collapsed again at 390px, and there was no horizontal overflow. Mobile portrait position naturally follows the expanded text in the stacked layout.

## 2026-11-27 — Add profile technology details around the portrait

- Type: Improvement
- Title: Fill the About portrait space with a subtle technology schematic
- Summary: Added a restrained circuit line drawing with six nodes behind the portrait and three edge labels for Vue, Nuxt, and Shopify. Labels are hidden below 1100px to avoid crowding the narrower portrait layout; the low contrast schematic remains as background detail.
- Module/routes: About profile, `/about`
- Issue reference: GitHub `#174`
- Validation: Nuxt production build, scoped Prettier and `git diff --check` passed. Browser review at 1440px confirmed all three labels stay outside the portrait image; overflow checks passed at 1440, 1024, 768, 390, and 320px.

## 2026-11-27 — Reshape the About client logos

- Type: Improvement
- Title: Turn the client grid into an editorial logo strip
- Summary: Moved the section heading into a left column with six grayscale client marks on the right, no logo cards, and a teal hover accent. On tablet and mobile the heading stacks above the logos, which reflow to three and then two columns. Replaced generic logo alt text with the brand names.
- Module/routes: About clients, `/about`
- Issue reference: GitHub `#174`
- Validation: Nuxt production build, scoped Prettier and `git diff --check` passed. Browser checks at 1440, 1024, 768, 390, and 320px confirmed the intended grid modes and no horizontal overflow; console reported no errors or warnings.

## 2026-11-27 — Replace About fun facts with project impact

- Type: Improvement
- Title: Show verified store and delivery metrics in About highlights
- Summary: Replaced decorative estimates with four verified work metrics supplied by the user: 15+ responsive landing pages, around 11 Shopify stores for one client, 20+ additional Shopify stores, and 25k–50k products migrated from ASPX to Shopify for one store. Rebuilt the block as an open typographic grid with large values and concise context, without icons or card backgrounds.
- Module/routes: About highlights, `/about`
- Issue reference: GitHub `#174`
- Validation: Nuxt production build, scoped Prettier and `git diff --check` passed. Browser review confirmed the four-column desktop and 2×2 mobile layouts at 1440, 1024, 768, 390, and 320px with no horizontal overflow or clipped values.

## 2026-11-27 — Unify the About highlights atmosphere with Home CTA

- Type: Improvement
- Title: Reuse the Home CTA ambient glow in About highlights
- Summary: Extracted the Home CTA's restrained radial glow and inset shadow into a shared `section-ambient` utility and applied it to About highlights. The About page continues to use its existing shared circuit and meteor field.
- Module/routes: About highlights and Home CTA, `/about`, `/`
- Issue reference: GitHub `#174`
- Validation: Scoped Prettier and `git diff --check` passed; Nuxt production build passed. Browser review of `/about` at 1200px confirmed the highlights use the same resolved radial glow and inset shadow as Home CTA, with the existing circuit field visible behind the section.

## 2026-11-27 — Restore the Home About preview image

- Type: Fix
- Title: Keep the Home preview on its original avatar asset
- Summary: The About page portrait asset had also been selected by the Home preview because both read `aboutAvatar`. Home now prefers the shared site avatar again, while `/about` keeps its dedicated portrait asset.
- Module/routes: Home About preview and About profile, `/`, `/about`
- Issue reference: GitHub `#174`
- Validation: Scoped Prettier, `git diff --check` and Nuxt production build passed. Browser confirmed `/` loads `/images/avatar-logo.webp` successfully for `about-preview__image` (natural width 1254px).

## 2026-11-28 — Replace the remotely loaded navigation click sound

- Type: Improvement
- Title: Generate a soft digital navigation click locally
- Summary: Replaced the GitHub-hosted MP3 and fetch-on-mount flow with a short, low-volume two-tone Web Audio cue. Removed the obsolete remote endpoint and unused sound JSON data; sound failure remains non-blocking for navigation.
- Module/routes: Shared navigation, all routes
- Issue reference: GitHub `#175`
- Validation: Scoped Prettier, `git diff --check` and Nuxt production build passed. Browser navigation click created both Web Audio oscillators, transitioned to `/portfolio`, made no request for the old remote MP3, and produced no console errors or warnings.

## 2026-11-28 — Add subtle transitions between routes

- Type: Improvement
- Title: Fade route content while keeping shared chrome stable
- Summary: Added a 200ms opacity and 8px upward enter transition to Nuxt page content with a short fade-out. The shared layout, header and footer stay mounted; the Nuxt page key uses only the path so query-only changes such as blog pagination do not remount the page. Reduced-motion users receive no transition or movement.
- Module/routes: App shell and route content, all routes
- Issue reference: GitHub `#176`
- Validation: Scoped Prettier, `git diff --check` and Nuxt production build passed. Browser confirmed route enter/leave classes apply to page content while header/footer stay mounted; `/blog?page=2` updates without a transition or page remount, Back restores `?page=2`, and reduced-motion navigation has no transition movement.

## 2026-11-28 — Add grouped suggestions to blog search

- Type: Improvement
- Title: Suggest matching blog topics and articles while searching
- Summary: Added a compact search popover with popular topics on focus, topic matches with post counts, relevant article previews, and a full-text search action. Added arrow-key navigation, Enter selection, Escape dismissal, accessible combobox/listbox state, and mobile sizing while reusing the already loaded blog data.
- Module/routes: Blog search toolbar, `/blog`
- Issue reference: GitHub `#177`
- Validation: Scoped Prettier and `git diff --check` passed; Nuxt production build passed. Browser confirmed topic/article/full-search suggestions, ArrowDown + Enter topic selection, Escape dismissal, mobile popover placement at 390px without horizontal overflow, and no `/api/blog` request while searching.

## 2026-11-28 — Clarify access to all blog topics

- Type: Improvement
- Title: Show the full topic list count in the blog filter
- Summary: Replaced the ambiguous `+N` topic overflow control with `All topics · N`, where N is the total topic count. The existing searchable menu continues to show every topic with its article count.
- Module/routes: Blog search toolbar, `/blog`
- Issue reference: GitHub `#177`
- Validation: Scoped Prettier and `git diff --check` passed; Nuxt production build passed. Browser at 390px confirmed `All topics · 21` fits without horizontal overflow, the menu lists all 21 topics with post counts, and searching `AI` returns the three matching topics.

## 2026-11-28 — Prioritize popular blog topics

- Type: Improvement
- Title: Show the most used blog topics first
- Summary: On desktop, dynamically fit as many topic chips as available space allows, ordered by matching article count and pinning the selected topic. Keep the mobile row compact with the top three. Sort the searchable All topics list by the same count, with alphabetical ties, so the full set stays available and ordered by relevance.
- Module/routes: Blog search toolbar, `/blog`
- Issue reference: GitHub `#177`
- Validation: Scoped Prettier and `git diff --check` passed; Nuxt production build passed. Browser confirmed six top topics fit at 1440px, two at 1024px, five at 768px, and three at 390px and 320px. The menu contains all 21 topics in descending article-count order, with alphabetical ties; the page has no horizontal overflow at the checked widths.

## 2026-11-28 — Show filtered blog matches as rows

- Type: Fix
- Title: Render every filtered blog result in the article list
- Summary: Keep the lead story featured only on the unfiltered first page. When a topic or search filter is active, render every matching article as a `blog-row` so a single-result filter has a visible result.
- Module/routes: Blog results, `/blog`
- Issue reference: GitHub `#177`
- Validation: Scoped Prettier, `git diff --check` and Nuxt production build passed. Browser reproduced the one-result `Cloudflare` filter; afterward it showed `1 post found`, no featured block, and the matching article as exactly one `blog-row`.

## 2026-11-28 — Fix scrolling in the full topic menu

- Type: Fix
- Title: Keep all blog topics reachable inside the menu
- Summary: Constrain the topic menu grid's list row to the available height so the topic list scrolls internally instead of extending past and being clipped by the menu.
- Module/routes: Blog topic filter, `/blog`
- Issue reference: GitHub `#177`
- Validation: Scoped Prettier, `git diff --check` and Nuxt production build passed. Browser at 320px confirmed the menu contains 21 topic options, constrains the list to the menu height, and reaches the final option by internal scrolling.

## 2026-11-28 — Remove repeated blog search headings

- Type: Fix
- Title: Avoid duplicating the blog suggestion group heading
- Summary: Keep the popover header consistently labeled “Suggestions” and leave “Popular topics” to its group label when the search is empty.
- Module/routes: Blog search suggestions, `/blog`
- Issue reference: GitHub `#177`
- Validation: Scoped Prettier, `git diff --check` and Nuxt production build passed. Browser confirmed an empty search shows `Suggestions` above the `Popular topics` group, while `AI` shows `Suggestions` above distinct `Topics`, `Articles` and `Full-text search` groups.

## 2026-11-28 — Map the full technology stack around the About portrait

- Type: Improvement
- Title: Build a grouped technology orbit from the resume stack
- Summary: Replaced the three static portrait tags with a responsive orbital map of all 33 resume technologies. The nodes use the shared technology icon mapping and are grouped as Frontend (16), Shopify (8), Edge & data (6), and Workflow (3); hover titles and accessible labels retain each technology name. Preserved the portrait asset and lower fog fade.
- Module/routes: About profile portrait, `/about`
- Issue reference: GitHub `#174`
- Validation: Nuxt production build, scoped Prettier and `git diff --check` passed. Browser confirmed all 33 nodes and category counts at 1440, 1024, 768, 390 and 320px, no horizontal overflow or clipped nodes, the portrait loads, and reduced-motion mode has no orbit animation. Browser console had no errors or warnings.

## 2026-11-28 — Connect the About stack as a technology tree

- Type: Improvement
- Title: Replace the circular technology orbit with a connected stack tree
- Summary: Replaced the orbit around the About portrait with four branches rooted at the portrait: Frontend (16), Shopify (8), Edge & data (6), and Workflow (3). Hover and keyboard focus send a short signal through the selected connector and pulse that branch's technology icons in sequence. Narrow layouts use a compact vertical tree; reduced-motion preferences disable the signal and node animation.
- Module/routes: About profile portrait, `/about`
- Issue reference: GitHub `#174`
- Validation: Nuxt production build, scoped Prettier and `git diff --check` passed. Browser confirmed 33 technology nodes and four groups without horizontal overflow at 1440, 1024, 768, 390 and 320px; keyboard focus activates a branch; reduced-motion mode disables the animation. No commit, push or deploy.

## 2026-11-28 — Refine the About portrait and tree signals

- Type: Improvement
- Title: Crop hands and loop the technology tree signal
- Summary: Cropped the desktop portrait above the hands while preserving the existing fog fade, replaced SVG-scaled circles with fixed-size round HTML markers, and added a slow repeating signal along the tree branches. Reduced-motion preferences hide the traveling signal and disable node pulses.
- Module/routes: About profile portrait and stack tree, `/about`
- Issue reference: GitHub `#174`
- Validation: Nuxt production build, scoped Prettier and `git diff --check` passed. Browser confirmed no hands in the desktop portrait, round 7–9px markers, a 5.4-second repeating signal cycle, 33 technologies and no horizontal overflow at 1440, 1024, 768, 390 and 320px. Emulated reduced-motion mode disabled the signal and node animation. No commit, push or deploy.

## 2026-11-28 — Preserve the About portrait shoulders

- Type: Improvement
- Title: Fade the lower portrait without zooming the image
- Summary: Removed the portrait zoom that clipped the shoulders. The lower mask now fades out before the hands enter the frame, preserving the shoulders and upper torso. Hidden connector markers on narrow layouts where the SVG tree is hidden.
- Module/routes: About profile portrait, `/about`
- Issue reference: GitHub `#174`
- Validation: Nuxt production build, scoped Prettier and `git diff --check` passed. Browser review confirmed the unscaled portrait at 1440px retains the shoulders and fades before the hands; mobile has no detached tree markers. No horizontal overflow at 1440, 1024, 768, 390 or 320px; no browser console errors. No commit, push or deploy.

## 2026-11-28 — Move remaining runtime configuration to Nuxt

- Type: Improvement
- Title: Use Nuxt runtime variables for weather and SEO assets
- Summary: Routed the optional weather API key through Nuxt public runtime config, removed the obsolete Vite key from GitHub Actions, and aligned README and release instructions with the Nuxt/Cloudflare Worker runtime. Nuxt SEO asset generation and runtime config now use `NUXT_PUBLIC_*` variables without Vite fallbacks.
- Module/routes: Nuxt runtime configuration, Weather widget, CI and release docs
- Issue reference: GitHub `#150`
- Validation: `npm run verify` passed all 29 tests and built the Nuxt Cloudflare Worker artifact. Scoped Prettier and `git diff --check` passed. Replaced an obsolete Blog modal test assertion with coverage for the current topic options/counts API. No commit, push or deploy.

## 2026-11-28 — Retire the standalone Vite application shell

- Type: Refactor
- Title: Remove legacy Vite bootstrap and static hosting pipeline
- Summary: Removed the standalone Vue Router entry, legacy HTML shell, Vite config/scripts, snapshot prerender generator, and obsolete Firebase rewrite. Nuxt retains the SEO asset generator and shared structured data; the verification meta tag is now in Nuxt head. Removed Vite-only direct dependencies and kept assets and Vue Router imports still used by the Nuxt app.
- Module/routes: Nuxt runtime, SEO, contact integration and build tooling
- Issue reference: GitHub `#151`
- Validation: `npm run verify` passed all 29 tests and built the Nuxt Cloudflare Worker artifact. Nuxt sitemap/robots generation tests and the route SEO contract passed; scoped Prettier and `git diff --check` passed. The Nuxt preview wrapper could not start because Wrangler is not installed locally and network access was unavailable; direct Worker preview remains part of #139. No duplicate assets were removed. No commit, push or deploy.

## 2026-11-28 — Verify Nuxt route and article SEO

- Type: Fix
- Title: Preserve SEO metadata and HTTP statuses across Nuxt routes
- Summary: Fixed route JSON-LD serialization so schema is emitted in the script body, shared the serializer between page and article metadata, and verified the Shopify article SEO contract. Catch-all routes return HTTP 404 for unknown URLs/articles and preserve API 4xx/5xx responses for article load failures; missing/error pages retain noindex and the requested article canonical.
- Module/routes: Nuxt SEO and blog article routes, `/`, `/about`, `/resume`, `/portfolio`, `/blog`, `/contact`, `/game`, not-found and `/blog/:handle`
- Issue reference: GitHub `#73`
- Validation: `NUXT_PUBLIC_SITE_URL=https://mykolamud.pp.ua npm run verify` passed all 30 tests and built the Cloudflare Worker artifact. Local Wrangler preview returned 200 for public pages and a real Shopify article; title, description, canonical, robots, Open Graph/Twitter and valid WebSite/Person JSON-LD were present on all public route pages, with valid Article JSON-LD on the article. Missing routes/articles returned 404; a controlled local Shopify failure returned 502 with noindex, article canonical and valid fallback identity JSON-LD. Sitemap/robots used the production domain, excluded `/game` from the sitemap and disallowed it in robots.txt; no `example.com` fallback. Scoped Prettier and `git diff --check` passed. Local preview only; no production deploy.

## 2026-11-29 01:13 EET — Refresh the portfolio fallback from Shopify

- Type: Improvement
- Title: Keep portfolio fallback records aligned with Shopify
- Summary: Replaced the stale six-project fallback with the nine records in Shopify's `portfolio` collection. The fallback now carries current titles, product types, vendors, descriptions, technology tags, project URLs and image galleries, so a Storefront API failure does not restore the old catalog.
- Module/routes: Portfolio data fallback, `public/data/portfolio.json`, `/portfolio`
- Issue reference: GitHub `#70`
- Validation: Read-only Shopify query returned nine products. Browser review showed six projects on page 1 and three on page 2, with images loading; visually reviewed Home, About, Resume, Portfolio, Blog and Contact in the canonical Nuxt app. All nine outbound project targets responded to HTTP HEAD requests; DevKit, MensUSA, Lemap and Lampconcept pages were also readable by the web fetcher. JSON shape, scoped Prettier, `git diff --check` and Nuxt Cloudflare production build passed. No deployment performed.

## 2026-11-29 11:47 EET — Remove unused Vite-era dependencies

- Type: Refactor
- Title: Remove unused direct dependencies and pin Wrangler locally
- Summary: Removed unused `highlight.js` and `swiper`; moved Wrangler to development dependencies and updated the Worker workflow and deploy script to use the lockfile-installed CLI. Added a direct dependency inventory explaining retained runtime and build packages.
- Module/routes: Package dependencies, Cloudflare Worker workflow
- Issue reference: GitHub `#90`
- Validation: `HUSKY=0 npm ci --no-audit --no-fund` passed (821 packages); `npm run verify` passed all 30 tests and the Nuxt Cloudflare Worker build; Wrangler `deploy --dry-run` bundled 174 public assets and exited successfully without uploading; scoped Prettier and `git diff --check` passed. npm reported an existing optional peer-version warning for Vite 8/esbuild; the production Nuxt build uses Vite 7.3.8. Wrangler also reported it could not write its optional log under the sandbox-protected home directory; the dry-run completed successfully. No commit, push or deploy.

## 2026-11-29 12:13 EET — Separate release verification from production deploy

- Type: Improvement
- Title: Make manual Cloudflare workflow verify-only by default
- Summary: Added a boolean `deploy` input to the Nuxt Worker workflow. Manual runs now verify only unless production deployment is explicitly selected. Updated README and release instructions to document the gate.
- Module/routes: GitHub Actions release workflow and deployment documentation
- Issue reference: GitHub `#181`
- Validation: Workflow YAML parsed and confirmed `deploy=false` by default with the deploy job gated by the boolean input. `npm run verify` passed all 30 tests and built the Cloudflare Worker; scoped Prettier and `git diff --check` passed. No deployment performed.

## 2026-11-29 12:21 EET — Deploy Cloudflare Worker automatically from master

- Type: Improvement
- Title: Automate verified Cloudflare production releases from master
- Summary: Added pull-request verification for `master`; successful pushes to `master` now deploy the exact verified Nuxt build artifact, serialize production deployments, and smoke-check the homepage and Worker health endpoint. Pushes to `main` remain verification-only; manual workflow runs remain verify-only unless `deploy` is explicitly enabled on `master`.
- Module/routes: GitHub Actions release workflow, `/`, `/health`
- Issue reference: GitHub `#181`
- Validation: `npm run verify` passed all 30 tests and the Cloudflare Worker build. Workflow YAML and deploy gating/artifact/smoke-check conditions parsed and passed assertions; the smoke-check shell passed `bash -n`. Scoped Prettier and `git diff --check` passed. No commit, push or deployment performed.

## 2026-11-29 12:32 EET — Protect production deploy branch

- Type: Improvement
- Title: Require verified pull requests before updating master
- Summary: Created and activated the GitHub ruleset `Production deploys require verified PRs` for the default `master` branch. It requires a pull request, the `verify` status check, and an up-to-date branch; no review count or bypass actors were added. Updated issue #181 to record the active protection.
- Module/routes: GitHub repository settings and release workflow
- Issue reference: GitHub `#181`
- Validation: Confirmed the active ruleset and `verify` requirement in GitHub Settings. Actions run #34 on `master` currently fails at `npm ci` because `package.json` and `package-lock.json` are out of sync (missing `@emnapi/core@2.0.0-beta.2`, `@emnapi/runtime@2.0.0-beta.2`, and `commander@14.0.3` from the lockfile). No code commit, push, or deployment performed.

## 2026-11-29 13:00 EET — Repair CI dependency lockfile

- Type: Fix
- Title: Restore cross-platform npm lockfile consistency
- Summary: Regenerated the npm lockfile from a clean dependency tree so `npm ci` includes optional Linux packages required by GitHub Actions. Added a pull request template reminding maintainers to set labels, assignee, issue reference, and report CI status.
- Module/routes: GitHub Actions and dependency installation
- Issue reference: GitHub `#181`
- Validation: `npm ci` with npm 10.8.2 passed; `npm run verify` passed all 30 tests and completed the Cloudflare Worker build. GitNexus compare against `origin/master` reported low risk and 0 affected processes before branch synchronization.

## 2026-11-29 13:06 EET — Upload hidden Nuxt build artifact

- Type: Fix
- Title: Include the hidden Worker build directory in CI artifacts
- Summary: Enabled hidden-file upload for `.output/`, which GitHub's artifact action had skipped despite a successful Nuxt build. The PR run confirms dependency installation and application verification now pass; artifact upload is the remaining CI step under recheck.
- Module/routes: GitHub Actions deploy workflow
- Issue reference: GitHub `#181`
- Validation: Prettier and `git diff --check` passed; GitNexus compare against `origin/master` reported low risk and 0 affected processes. No deployment performed.

## 2026-11-29 13:09 EET — Preserve special filenames in the deploy artifact

- Type: Fix
- Title: Package the Worker build as a tar archive for artifact upload
- Summary: GitHub's artifact action rejected a public PDF path containing `:` even after hidden files were enabled. The workflow now uploads a tar.gz archive of `.output` and extracts it before deployment, preserving the existing public filename and URL.
- Module/routes: GitHub Actions deploy workflow
- Issue reference: GitHub `#181`
- Validation: Created and extracted a local archive containing the colon-named PDF; Prettier and `git diff --check` passed. GitNexus compare against `origin/master` reported low risk and 0 affected processes. Awaiting GitHub Actions confirmation; no deployment performed.

## 2026-11-29 13:15 EET — Align CI runtime with Wrangler

- Type: Fix
- Title: Use Node 22 for Worker verification and deployment
- Summary: PR review found the workflow was using Node 20 while locked Wrangler 4.169.1 requires Node 22.12 or newer. Updated both verify and deploy jobs to Node 22 to avoid running the release CLI on an unsupported runtime.
- Module/routes: GitHub Actions deploy workflow
- Issue reference: GitHub `#181`
- Validation: GitHub Actions run #38 passed with no deployment; Prettier and `git diff --check` are being rerun for this review fix. GitNexus impact for the workflow is unresolved because it is not indexed as a symbol; textual search confirmed the workflow and its documented references. No deployment performed.

## 2026-11-29 13:24 EET — Point Wrangler to the generated Worker config

- Type: Fix
- Title: Deploy using Nuxt's generated Worker configuration
- Summary: The first master deploy failed because Wrangler was run from `.output`, where no entry point or Wrangler config exists. The Nuxt Cloudflare build writes its deploy configuration to `.output/server/wrangler.json`; the workflow now passes that file explicitly.
- Module/routes: GitHub Actions deploy workflow
- Issue reference: GitHub `#181`
- Validation: `npx wrangler deploy --config .output/server/wrangler.json --dry-run` read 174 assets and produced the Worker bindings successfully. No live deployment performed.

## 2026-11-29 13:42 EET — Stabilize production blog hydration

- Type: Fix
- Title: Prevent blog pagination hydration mismatches
- Summary: Delayed topic-row width measurement until the blog component is mounted and formatted publication dates in UTC so server and browser render the same topic controls and calendar date. Updated the manual Worker deploy script to use Nuxt's generated config path too.
- Module/routes: `/blog`, `/blog?page=2`, Worker deployment script
- Issue reference: GitHub `#181`
- Validation: `npm run verify` passed all 30 tests and completed the Cloudflare build. Local Wrangler preview loaded `/blog?page=2` with the correct page state and no hydration errors at desktop and mobile widths. The local contact form displayed the expected service error without contacting Telegram. Production rerun is pending; no live contact message sent.

## 2026-11-29 14:09 EET — Reserve space for the mobile navigation dock

- Type: Fix
- Title: Keep mobile page content clear of the fixed navigation
- Summary: Added bottom space to the shared mobile app shell so the fixed navigation dock no longer covers the end of page content or the footer.
- Module/routes: Shared layout and mobile navigation, all routes at 640px and below
- Issue reference: GitHub `#181`
- Validation: `npm run verify` passed all 30 tests and the Cloudflare build. Local Worker preview at 390px and 320px showed no horizontal overflow; at the bottom of `/blog?page=2`, the footer ends above the fixed menu. No production change performed for this fix yet.

## 2026-11-30 10:25 EET — Decompose the blog listing

- Type: Refactor
- Title: Split blog listing into focused components and search helpers
- Summary: Reduced `BlogItemComponent.vue` to page and filter-state orchestration. Extracted the toolbar, topic filters/menu, search suggestions, featured post, rows, list and pagination presentation into focused components, with shared search and presentation utilities. Kept the shared `AppPagination` and preserved article return-page context.
- Module/routes: Blog listing, `/blog` and `/blog?page=N`
- Issue reference: GitHub `#194`
- Validation: `npm run verify` passed 37 tests and the Nuxt Cloudflare production build. Browser checks covered keyboard search selection, topic filtering/counts, the full 22-topic menu, sorting, pagination and 320/390/1440px layouts; no browser errors or horizontal overflow. GitNexus detected 1,240 nodes, 2,852 edges and 34 flows; changed symbols are low risk with 0 affected processes. Existing unrelated warning remains for inconsistent JSON import attributes in `server/utils/shopifyPortfolio.js`.

## 2026-11-30 11:03 EET — Extract the Home hero technology network

- Type: Refactor
- Title: Separate the Home hero network visualization and geometry
- Summary: Extracted the technology-node graph, SVG paths and node/edge geometry from `HomeHeroSection.vue` into `HomeHeroTechnologyNetwork.vue` and `homeHeroTechnologyNetwork.js`. The hero still owns the synchronized terminal lifecycle and passes active node, phase and sequence to the network. The network remains decorative to assistive technology; existing layout, motion and reduced-motion CSS selectors are preserved.
- Module/routes: Home hero, `/`
- Issue reference: GitHub `#195`
- Validation: `npm run verify` passed 40 tests and the Nuxt Cloudflare production build. Browser checks at 1440×900 and 390×844 showed 9 graph nodes, 13 SVG paths and no horizontal overflow; the active node advanced during the animation cycle, and the network is hidden from the accessibility tree. GitNexus detected 4 changed files, 18 symbols and 6 geometry/route processes, classified high risk because these graph paths share coordinate helpers; focused tests cover the route outputs and cycle targets.

## 2026-12-07 — Improvement: Speed up Nuxt route navigation

- Type: Improvement
- Title: Reduce delay when switching between site sections
- Summary: Converted desktop and mobile navigation to `NuxtLink` for route prefetching, made Blog navigation non-blocking while its API request loads into the existing skeleton, prevented a duplicate legacy blog request, and shortened the page transition to 100 ms out / 140 ms in.
- Module/route: Shared navigation, Blog, app shell; all routes and `/blog`
- Issue reference: GitHub `#214`
- Validation: `npm run verify` passed 40 tests and the Nuxt Cloudflare production build. On the local Wrangler preview, navigation assets were prefetched before click; `/blog` showed its skeleton while the initial `/api/blog` request completed (about 200–240 ms). Reopening Blog used a conditional `304 Not Modified` response, and offline mode showed the error state without leaving the skeleton stuck. Browser checks covered desktop and mobile navigation, active state, menu close, Back/Forward, `/blog?page=2` article return context, reduced motion, and widths 1440/1024/768/390/320px with no horizontal overflow. No browser errors were reported. Firefox was not exercised in this run.

## 2026-12-07 21:13 EET — Add Nuxt type checking to CI

- Type: Improvement
- Title: Add a repeatable Nuxt type-check gate
- Summary: Added `vue-tsc`, a root Nuxt TypeScript config, and a `typecheck` script. `npm run verify` now runs tests, the Nuxt app/server type check, and the Cloudflare production build. Kept Nuxt's build-time checker disabled so CI runs the dedicated check once before building. Corrected existing Nuxt config typing for inline style content and route redirect status, and typed the Nitro config against Nitro's own config type.
- Module/routes: Nuxt config, app/server type-check setup, CI verification
- Issue reference: GitHub `#202`
- Validation: `npm ci` completed from the updated lockfile. `npm run typecheck` passed; `npm run verify` passed all 40 tests and built the Cloudflare Worker. The repository's all-files Prettier check still reports pre-existing formatting warnings in `.github/PULL_REQUEST_TEMPLATE.md` and `public/data/blog-posts.json`; changed files are checked separately.

## 2026-12-12 20:54 EET — Align the mobile Home scroll cue with navigation

- Type: Improvement
- Title: Anchor the Home scroll cue above the mobile tab bar
- Summary: Made the mobile Home hero fill the viewport space between the page header and fixed tab bar, then pushed `hero-scroll-cue` to its bottom edge. Added a compact layout for short phone viewports so the cue remains visible without colliding with the hero copy.
- Module/routes: Home hero and mobile navigation, `/`
- Issue reference: GitHub `#236`
- Validation: Browser measurements at 320×568, 320×720, 390×844 and 640×900 showed the cue bottom aligned with the tab bar top (0px gap), with no horizontal overflow. The 320×568 compact layout keeps 2px between the CTA and cue. Wider breakpoints 641/768/1024/1440px retain the desktop cue layout and have no horizontal overflow. GitNexus impact for `HomeHeroSection.vue` was LOW with one direct caller (`HomeComponent.vue`) and one transitive caller (`app/pages/index.vue`).

## 2026-12-12 22:13 EET — Remove the mobile tab bar top border

- Type: Improvement
- Title: Remove the top border from the mobile tab bar
- Summary: Removed the 1px top border from `.mobile-tabbar` as requested; retained its background, spacing, safe-area and interaction styles.
- Module/routes: Mobile navigation, all routes at mobile widths
- Issue reference: GitHub `#245`
- Validation: Confirmed the declaration is absent and `git diff --check` passed. No automated tests run for this CSS-only change.

## 2026-12-12 22:38 EET — Restructure the Home About preview

- Type: Improvement
- Title: Pair the About introduction and portrait, then show principles in a three-column row
- Summary: Grouped the existing portrait and About copy into one desktop intro, placed the three principles beneath it, and kept mobile reading order as copy, portrait, then principles. Added compact numbered icon markers and a soft radial portrait fade without changing the source image or hiding the shoulders.
- Module/routes: Home About preview, `/`
- Issue reference: GitHub `#246`
- Validation: Prettier check and `git diff --check` passed. Browser verified the existing portrait asset loads and checked layout/overflow at 1440, 1024, 768, 390 and 320px; no horizontal overflow. Home route browser console had 0 errors. No automated tests run for this presentation-only change.

## 2026-12-12 23:13 EET — Refine the shared site footer

- Type: Improvement
- Title: Give the footer a compact brand signature and clearer link hierarchy
- Summary: Added the existing profile image, name and role; grouped email and social links; and simplified the footer into one soft ambient top edge. The mobile copyright row spans the same viewport edges as the fixed mobile navigation. Preserved the existing circular, scroll-triggered “Back to top” control at 40px and reduced the footer’s mobile bottom gap to 12px plus safe area.
- Module/routes: Shared site footer, all routes
- Issue reference: GitHub `#247`
- Validation: Production build, scoped Prettier and `git diff --check` passed. Browser confirmed the mobile copyright row matches `mobile-navigation` edges and leaves a 7px gap at 390 and 320px; no horizontal overflow at 1440, 1024, 768, 390 and 320px. The 40px Back to top control remains hidden at page top, becomes keyboard-focusable after 400px scroll and clears the mobile navigation. Build reports the existing inconsistent JSON import attributes warning in `server/utils/shopifyPortfolio.js`.

## 2026-12-12 23:58 EET — Compact the desktop Home About section

- Type: Improvement
- Title: Arrange the Home About copy, portrait and principles as one desktop composition
- Summary: On wide screens, placed the copy, existing portrait and three engineering principles in a single horizontal composition. The principles now form a compact rail with numbered icons. At narrower widths the copy, portrait and principles retain a readable responsive order.
- Module/routes: Home About preview, `/`
- Issue reference: GitHub `#246`
- Validation: Browser checked 1440, 1281, 1280, 1024, 980, 768, 390 and 320px. The 1440px layout measures 367px high with copy, portrait and principles in three columns; no horizontal overflow at checked widths. Mobile screenshot retained copy-first order. GitNexus impact was LOW for `HomeValuesSection.vue` (HomeComponent and `/` callers).

## 2026-12-13 00:38 EET — Harden Blog search suggestions

- Type: Improvement
- Title: Close stale suggestions and avoid rebuilding article text per keystroke
- Summary: Close the search popover when focus leaves its control, retain it during focus movement inside, reset the active option when suggestions change, and build a searchable text index when the posts change. Matching articles and their full-text count now come from one pass over that index. Added direct composable lifecycle and keyboard tests.
- Module/routes: Blog search, `/blog`
- Issue reference: GitHub `#251`
- Validation: `pnpm verify` passed all 72 tests, Nuxt typecheck, and Cloudflare production build. Scoped Prettier passed. Browser check on `/blog` confirmed suggestions open while typing `Vue` and close after Tab moves focus to the sort control. No browser errors observed.

## 2026-12-13 00:26 EET — Move AppIcon into the shared component layer

- Type: Refactor
- Title: Place the reusable icon renderer in `shared/` and extract its styles
- Summary: Moved `AppIcon.vue` to `app/components/shared/`, configured Nuxt to auto-import it by the existing `AppIcon` name, and moved its scoped rules to `app-icon.scss`. Kept all existing call sites and icon behavior unchanged.
- Module/routes: Shared icon component, all routes
- Issue reference: GitHub `#250`
- Validation: `nuxt prepare` generated a single `AppIcon` auto-import pointing to the shared file; scoped Prettier check and full Nuxt Cloudflare production build passed. GitNexus could not resolve the old component file (`UNKNOWN`); direct text search confirmed its existing call sites. No browser run; the production build verifies template compilation.

## 2026-12-13 15:40 EET — Refine the featured article on mobile

- Type: Improvement
- Title: Make the featured Blog article more compact and readable on mobile
- Summary: Reduced the featured index, tightened the metadata and title rhythm, limited the excerpt to three lines, and kept the article link at a 44px touch target. Added an optional, uncropped 16:9 article image on mobile and aligned the loading skeleton’s marker, copy, optional image and CTA with the finished card; desktop layout remains unchanged.
- Module/routes: Blog featured article, `/blog` on mobile
- Issue reference: GitHub `#254`
- Validation: `pnpm verify` passed (72 tests, Nuxt typecheck and Cloudflare production build); scoped Prettier and `git diff --check` passed. Browser checked at 320, 390, 768, 1024 and 1440px with no horizontal overflow; keyboard focus is visible and reduced-motion preferences remove skeleton shimmer and arrow movement. At 320px the loaded card and text-only skeleton measure 318px and 319px high; at 390px they measure 298px and 303px. CTA and skeleton target are 44px high. The current featured Shopify article has no image, so the optional preview remains conditional. GitNexus reported LOW risk for the Blog page caller.

## 2026-12-14 22:42 EET — Compact mobile Portfolio filters

- Type: Improvement
- Title: Replace mobile portfolio filter chips with a counted category sheet
- Summary: At widths up to 640px, show a compact single-row filter control and result count. The sheet lists All and every project category with counts, supports selection, Escape, backdrop and close-button dismissal, traps focus, restores scroll and focus, and respects reduced motion. Desktop filter chips remain unchanged.
- Module/routes: Portfolio filters, `/portfolio` on mobile
- Issue reference: GitHub `#273`
- Validation: `npm run verify` passed (72 unit tests, Nuxt typecheck and Cloudflare production build); all 20 Playwright E2E tests passed in Chromium and Firefox. The mobile regression covers 320px and 390px, page-two filtering/reset, displayed count, focus/scroll restoration, and all dismissal paths. Prettier and `git diff --check` passed. GitNexus detected 4 changed files and 13 symbols; its two affected flows are existing project-image URL helpers. The production build still reports the existing inconsistent JSON import-attributes warning in `server/utils/shopifyPortfolio.js`.

## 2026-12-14 — Reduce About client logos on mobile

- Type: Improvement
- Title: Give the About client grid a more compact mobile scale
- Summary: Reduced client logo size and row height below 640px while preserving the existing three-column tablet and two-column phone layouts. Desktop sizing, logo treatment, and assets are unchanged.
- Module/routes: About clients, `/about`
- Issue reference: GitHub `#258`
- Validation: Playwright checks at 320, 390, 519, 520, 640, 768, 1024, and 1440px confirmed the existing 2/3/6-column layouts, reduced mobile dimensions, and no horizontal overflow. All six client images loaded at 390px; browser console had no errors or warnings. Scoped Prettier and `git diff --check` passed.

## 2026-12-15 — Align Contact mobile gutters

- Type: Improvement
- Title: Match Contact page mobile spacing to the shared header gutter
- Summary: Preserved the shared horizontal page padding below 640px while keeping the existing vertical spacing, aligning the Contact heading and form with the header content.
- Module/routes: Contact page, `/contact` on mobile
- Issue reference: GitHub `#281`
- Validation: Browser geometry at 320, 390, 768, 1024, and 1440px confirmed the Contact heading/form align with the header content; the direct-contact block aligns at 390px. No horizontal overflow. Scoped Prettier and `git diff --check` passed. GitNexus compare found no indexed symbols in the SCSS/Dev Log hunks.

## 2026-12-15 — Balance the Home mobile hero on short screens

- Type: Improvement
- Title: Keep Home hero content balanced above the mobile tab bar
- Summary: On short mobile screens, keep the kicker, headline and description grouped near the top while pushing proof points and CTAs lower in the available hero space. Compress the copy rhythm and cue on very short screens so the cue stays 16–20px above the fixed tab bar. Taller phones retain the natural content layout, the About section spacing remains compact, and desktop layout is unchanged.
- Module/routes: Home hero, `/` on mobile
- Issue reference: GitHub `#283`
- Validation: Playwright geometry at 320×568, 390×568, 320×640, 390×640 and 390×700 confirmed the cue is 16.7–16.8px above the fixed tab bar without overlap; screenshots at 320×568 and 390×640 confirmed readable copy and CTAs. At 390×844 the natural taller-screen layout remains in place. Checks at 640×900, 768×1024, 1024×768 and 1440×900 found no horizontal overflow; desktop layout is unchanged. Build retains the existing inconsistent JSON import-attributes warning from `server/utils/shopifyPortfolio.js`.

## 2026-12-16 16:01 EET — Sanitize Shopify content and project links

- Type: Fix
- Title: Sanitize Shopify article HTML and restrict portfolio project URLs
- Summary: Added an explicit server-side article HTML allowlist, removed executable tags/attributes and unsafe schemes, and force `noopener noreferrer` for blank-target links. Portfolio project URLs now accept only absolute HTTP(S) links without credentials or control characters; invalid values produce no modal anchors. Pinned the sanitizer to the audited 2.18.2 line and raised the documented Node minimum to 22.12.
- Module/routes: Shopify Blog and Portfolio APIs, `/blog/:handle`, Portfolio project modal
- Issue reference: GitHub `#287`
- Validation: 76/76 tests, `npm run typecheck`, Nuxt Cloudflare production build, Wrangler `deploy --dry-run`, scoped Prettier and `git diff --check` passed. `npm audit` reports no advisory for `sanitize-html` 2.18.2. Build retains the existing inconsistent JSON import-attributes warning in `server/utils/shopifyPortfolio.js`.

## 2026-12-26 17:03 EET — Fix shared URL helper resolution in Nuxt dev

- Type: Fix
- Title: Move external URL validation into Nuxt's shared module space
- Summary: Moved the pure HTTP(S) URL normalizer from `app/utils` to `shared/utils` and switched app/server imports to Nuxt's `#shared` alias. Added the same package subpath mapping for direct Node test imports. Nuxt dev now starts and generates a `file:` import to the helper inside the repository instead of a path outside it.
- Module/routes: Shopify Portfolio server utility and portfolio project modal, local Nuxt development
- Issue reference: GitHub `#295`
- Validation: `pnpm dev --host 127.0.0.1 --port 5174` started successfully; generated `.nuxt/dev/index.mjs` resolves the shared helper from the project directory. `npm run verify` passed (76 tests, typecheck, Cloudflare production build), Wrangler dry-run passed, and scoped Prettier/`git diff --check` passed. Existing build warnings remain for inconsistent JSON import attributes and unsupported `postcss.config.js`.
