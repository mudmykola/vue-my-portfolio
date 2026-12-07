# Nuxt Release Checklist

Use this checklist before releasing the Nuxt application to Cloudflare Workers.

## 1. Pre-flight

- Confirm the target branch is reviewed and up to date.
- Require pull requests and the `verify` status check on GitHub `master`; without
  this branch rule, direct pushes also trigger production deployment.
- Run `npm ci`.
- Run `npm run verify` (Node tests and Nuxt production build).
- Confirm the build output exists in `.output/`.

## 2. Runtime configuration

Configure these values as Cloudflare Worker variables/secrets, not GitHub Actions
build secrets:

- `NUXT_PUBLIC_SITE_URL=https://mykolamud.pp.ua` (public canonical origin; also
  declared in `wrangler.jsonc`).
- `NUXT_SHOPIFY_STORE_DOMAIN`, `NUXT_SHOPIFY_STOREFRONT_TOKEN`, and any required
  Shopify blog/portfolio settings. Keep private Storefront tokens secret.
- `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` for the Nitro contact API.
- Optional `NUXT_PUBLIC_OPEN_WEATHER_API_KEY` for the client-side weather widget.

GitHub Actions requires `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` only
for the deploy job. The verification job builds without production credentials.

## 3. Deploy

- Pull requests to `master` run verification without deploying.
- A push or merge to `master` deploys the exact artifact that passed
  verification, then checks `/` and `/health`. Deployments run one at a time.
- The first production rollout still requires explicit release approval. Manual
  workflow runs verify only by default; enabling `deploy` works only from
  `master`. `npm run deploy:worker` remains a local, manually controlled path.

## 4. Post-deploy checks

- Open `https://mykolamud.pp.ua/` and directly load `/about`, `/resume`,
  `/portfolio`, `/blog`, `/contact`, and a blog article URL.
- Confirm canonical, Open Graph and JSON-LD URLs use `https://mykolamud.pp.ua`.
- Confirm `/sitemap.xml`, `/robots.txt`, `/health`, Shopify-backed pages,
  and contact form behavior.
- Check desktop and mobile navigation and page transitions.

## 5. Rollback

- Revert the release commit through the normal reviewed repository workflow.
- Re-run `npm run verify`, then deploy the reviewed rollback build after approval.
