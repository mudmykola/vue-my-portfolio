# Nuxt static asset inventory

Audit date: 2026-12-07

Scope: tracked static images and the production Nuxt public output.

## Source-to-output map

| Source                                              | Production output                                | References / handling                                                                                                                                                                                                                                                                                                        |
| --------------------------------------------------- | ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `public/**`                                         | `.output/public/**` at the same relative path    | Public URLs stay stable. Main references are `public/data/site-content.json`, `public/data/portfolio.json`, `public/data/blog-posts.json`, `nuxt.config.ts`, `app/composables/useArticleSeo.js`, `app/composables/usePortfolioSeo.js`, `app/utils/technologyIcons.js` and `app/components/home-content/HomeHeroSection.vue`. |
| `app/assets/**`                                     | Compiled into Nuxt client/server assets          | Global stylesheets and imported application assets now live under Nuxt's app source directory. Public URL assets remain under `public/`.                                                                                                                                                                                     |
| `src/assets/images/**` (79 files, 61,750,785 bytes) | Not emitted                                      | Legacy Vite-era copies. Before removal, every file had a SHA-256 match under `public/images/`, and no app, source, JSON, test or build-script reference/import pointed to this directory. Removed from source.                                                                                                               |
| `public/images/**`                                  | `.output/public/images/**`, except aliases below | Each retained image keeps its URL and is copied byte-for-byte. Source-backed content references remain in the JSON files listed above.                                                                                                                                                                                       |

`public/data/site-content.json` supplies the Home/About imagery, review photos and service photos. Service 4 used the exact same bytes as service 3, so its internal reference now uses `/images/service-3.png`. `public/data/portfolio.json` supplies the local portfolio fallback gallery; `public/data/blog-posts.json` retains local article image fallbacks. The Nuxt config and SEO composables use `/images/avatar-logo.webp`; the Home hero and technology icon map use `/images/brands/nuxt.svg`.

## Identical public image aliases

SHA-256 comparison found 22 groups of identical files in the production public tree. Removed the redundant paths below and added permanent redirects so existing URLs continue to resolve. Canonical destinations retain the same bytes.

| Former public URL                                                 | Canonical URL                                                                      |
| ----------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `/images/Frame%20141.png` through `/images/Frame%20146.png`       | `/images/clients/client-1.png` through `/images/clients/client-6.png` respectively |
| `/images/avatar.jpg`                                              | `/images/about/avatar.jpg`                                                         |
| `/images/award.png`                                               | `/images/fun/award.png`                                                            |
| `/images/cofee.png`                                               | `/images/fun/coffee.png`                                                           |
| `/images/heppy-customer.png`                                      | `/images/fun/happy-customer.png`                                                   |
| `/images/hours.png`                                               | `/images/fun/hours.png`                                                            |
| `/images/services/service-1.png`                                  | `/images/service-1.png`                                                            |
| `/images/services/service-2.png`                                  | `/images/service-2.png`                                                            |
| `/images/services/service-3.png`                                  | `/images/service-3.png`                                                            |
| `/images/services/service-4.png`, `/images/service-4.png`         | `/images/service-3.png`                                                            |
| `/images/testimonials/1.jpg` through `/images/testimonials/8.jpg` | `/images/user-reviews/1.jpg` through `/images/user-reviews/8.jpg` respectively     |

The duplicate public copies accounted for 2,504,135 bytes (about 2.39 MiB) of the Nuxt artifact. The 79 unreferenced `src/assets/images/` mirrors added another 61,750,785 bytes (about 58.89 MiB) to the source checkout but were not part of the Nuxt output.

## Preserved assets

Unique images and all other non-duplicate public assets remain in place. This includes portfolio screenshots, current article thumbnails, review and client images, the About portrait, hero imagery, brand icons, favicon files, resume PDFs, data JSON, robots, sitemap and critical CSS. No unique or source-backed public URL was removed.
