# Issue #72 — Nuxt mobile performance measurements

Date: 2026-12-08

## Test environment

- Snapshot: `21ef0210` (`master` before the #72 change)
- Runtime: Nuxt 4.1.3 production build, Nitro Cloudflare Module, local Wrangler Worker preview
- Data: local portfolio/blog fallbacks; Shopify Storefront credentials were blank. Public Shopify CDN preview images were requested as the live page would request them.
- Mobile profile: 390 × 844 CSS px, DPR 3, 4× CPU slowdown, Slow 4G, reduced motion, cold cache for each trace
- Browser: Chrome DevTools performance trace, HeadlessChrome 158
- Three cold runs per baseline route; Portfolio repeated three times after the change. Values below are median and range. These are lab measurements, not CrUX/field results.

## Baseline and final route measurements

| Route        | Baseline LCP median (range) | Baseline CLS | Final LCP median (range) | Final CLS |
| ------------ | --------------------------: | -----------: | -----------------------: | --------: |
| `/`          |      2,034 ms (2,024–2,071) |         0.00 |                Not rerun |         — |
| `/portfolio` |      6,138 ms (6,128–6,285) |         0.04 |   2,201 ms (2,199–2,220) |      0.04 |
| `/blog`      |      2,008 ms (1,995–2,032) |         0.00 |                Not rerun |         — |
| `/contact`   |      1,630 ms (1,622–1,848) |         0.00 |                Not rerun |         — |

Portfolio LCP improved by 64.2% in this controlled lab comparison. In representative traces, the LCP image request moved from roughly 2,025 ms at Low priority to 646 ms at High priority; its resource load delay fell from about 1,469 ms to 82 ms. The transformed CDN response was AVIF at 99,089 bytes, with a 140,406-byte source asset. The DevTools Image Delivery estimate fell from 523.3 kB wasted to 371.3 kB (152.0 kB / 29.0% lower).

The remaining Portfolio CLS of 0.04 affected `.portfolio-grid` and `.portfolio-toolbar`; DevTools did not identify a root cause. It remains below the 0.1 “good” threshold and was not changed without evidence for a safe targeted fix.

## Payload and interaction observations

On a post-change cold mobile `/portfolio` load, Resource Timing recorded 19 scripts / 153,410 transferred bytes, 16 stylesheets / 65,808 transferred bytes, and 6 images / 396,608 transferred bytes (including the site logo and images within the browser's lazy-load distance). This is a final-only observation; a comparable per-route bundle transfer snapshot was not retained before implementation. The change does not remove dependencies or alter route JS architecture.

CrUX has no data for these routes, so field INP is **NOT_VERIFIED**. A single synthetic category-filter click generated a 24 ms Event Timing duration under the mobile lab profile; this is illustrative lab evidence, not field INP or a before/after comparison.

## Change and validation

- The first visible Portfolio card image now loads eagerly at high fetch priority. Other cards remain lazy.
- Shopify CDN card images request 480/768/1200 px candidates; other image URLs are unchanged.
- `npm run verify`: passed (67 tests, Nuxt typecheck and production build).
- Prettier check for `PortfolioItemComponent.vue`: passed.
- Portfolio visual/responsive inspection at 1440, 1024, 768, 390 and 320 px: no horizontal overflow; grid resolved to 3/2/1 columns at the expected breakpoints.
- Pagination to page 2, category filtering, modal opening and Escape dismissal passed. The modal released its scroll lock on dismissal.
- A mobile menu opened and exposed `aria-expanded`; Escape did not dismiss it in this browser session. This behavior is outside the image-loading change and is recorded as an existing UI follow-up, not changed here.
- Reduced motion was enabled throughout browser verification. Firefox, production traffic, CrUX, and real-user INP were not tested.
