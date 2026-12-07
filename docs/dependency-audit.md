# Direct dependency audit

This inventory records why the application keeps its direct dependencies after
the migration from the standalone Vite shell to Nuxt. Recheck it when removing
or replacing an application integration.

## Usage categories

- **Nuxt runtime/build:** `nuxt`, `vue`, `vue-router`, and the Nuxt-managed
  transitive Vite builder. Direct Vue Router imports also remain in shared
  application components.
- **Shared application:** Font Awesome packages, `@vueuse/core`, `axios`, and
  `pinia` are imported by the site UI, API integrations, or state store.
- **Tests:** the test suite uses Node.js's built-in test runner, so it needs no
  separate direct test framework dependency.
- **Cloudflare runtime:** `wrangler` is the local CLI used to preview and deploy
  the Nuxt application Worker. Nitro owns the contact and health routes; the
  removed standalone contact Worker had no active build or deployment references.
- **Build/development:** PostCSS, Tailwind, Autoprefixer, Sass, TypeScript,
  Prettier, Husky, and lint-staged support styles, type/build configuration,
  formatting, and repository hooks.
- **Removable:** `highlight.js` and `swiper` had no application, server, test,
  script, or configuration imports.

## Runtime dependencies

| Package                                                                                                                                        | Reason retained                                                               |
| ---------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| `@fortawesome/fontawesome-svg-core`, `@fortawesome/free-brands-svg-icons`, `@fortawesome/free-solid-svg-icons`, `@fortawesome/vue-fontawesome` | Icons and the Vue icon component are imported throughout the interface.       |
| `@vueuse/core`                                                                                                                                 | Composables are used by the Home and Resume interfaces.                       |
| `axios`                                                                                                                                        | Shared API requests use it, including blog and contact integrations.          |
| `nuxt`                                                                                                                                         | Application framework, routing, server rendering and Cloudflare Worker build. |
| `pinia`                                                                                                                                        | Shared switching-sound state store.                                           |
| `vue`                                                                                                                                          | UI framework used by the Nuxt application.                                    |
| `vue-router`                                                                                                                                   | Current shared components import router APIs directly.                        |

## Build and development dependencies

| Package                                  | Reason retained                                                                                                                         |
| ---------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `autoprefixer`, `postcss`, `tailwindcss` | `postcss.config.js` configures Tailwind and Autoprefixer; the application imports its Tailwind stylesheet.                              |
| `husky`, `lint-staged`                   | Repository commit hooks and staged-file formatting.                                                                                     |
| `prettier`                               | Formatting and format checks.                                                                                                           |
| `sass`                                   | Nuxt styles use Sass.                                                                                                                   |
| `typescript`                             | Nuxt type support and configuration.                                                                                                    |
| `wrangler`                               | Local Cloudflare Worker tooling and the deploy workflow. Kept in `devDependencies` because application runtime code does not import it. |

## Removed

| Package        | Reason removed                                                                                                   |
| -------------- | ---------------------------------------------------------------------------------------------------------------- |
| `highlight.js` | No application, server, script or configuration imports were found; code samples use the project's own renderer. |
| `swiper`       | No application, server, script or configuration imports were found.                                              |

Nuxt still uses Vite internally as its builder. This audit removes only unused
direct Vite-era packages and does not attempt to remove Nuxt's transitive build
tooling.
