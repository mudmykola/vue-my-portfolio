import type { NitroConfig } from 'nitropack/types';
import type { NuxtConfig } from 'nuxt/schema';

const nitroConfig = {
  preset: 'cloudflare_module',
  cloudflare: {
    deployConfig: true,
    nodeCompat: true,
  },
} satisfies NitroConfig;

export default defineNuxtConfig({
  compatibilityDate: '2026-11-26',
  // Nuxt's fallback config omits builder-specific Nitro keys; validate the
  // object against NitroConfig above, then pass it through the Nuxt boundary.
  nitro: nitroConfig as unknown as NuxtConfig['nitro'],
  devtools: {
    enabled: false,
  },
  components: [
    { path: '~/components/shared', pathPrefix: false },
    '~/components',
  ],
  experimental: {
    payloadExtraction: false,
  },
  app: {
    pageTransition: {
      name: 'route-content',
      mode: 'out-in',
    },
    head: {
      htmlAttrs: { lang: 'en' },
      meta: [{ name: 'freelancehunt', content: 'bc4842d34e0ac23' }],
      style: [
        {
          textContent:
            '.mobile-navigation{display:none!important}@media(max-width:640px){.header-nav__menu{display:none!important}.mobile-navigation{display:block!important}}',
        },
      ],
      link: [
        { rel: 'stylesheet', href: '/styles/critical-navigation.css' },
        { rel: 'stylesheet', href: '/styles/critical-blog.css' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        {
          rel: 'preconnect',
          href: 'https://fonts.gstatic.com',
          crossorigin: 'anonymous',
        },
        {
          rel: 'preload',
          href: 'https://fonts.gstatic.com/s/sora/v17/xMQ9uFFYT72X5wkB_18qmnndmSdSnh2BAfO5mnuyOo1lfiQwV6-xo6eeIw.woff2',
          as: 'font',
          type: 'font/woff2',
          crossorigin: 'anonymous',
        },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Sora:wght@500;600;700&display=optional',
        },
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        {
          rel: 'icon',
          type: 'image/x-icon',
          href: '/favicon.ico',
          sizes: 'any',
        },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
      ],
    },
  },
  routeRules: {
    // Keep historical image URLs working after deduplicating identical files.
    '/images/Frame 141.png': {
      redirect: { to: '/images/clients/client-1.png', statusCode: 301 },
    },
    '/images/Frame 142.png': {
      redirect: { to: '/images/clients/client-2.png', statusCode: 301 },
    },
    '/images/Frame 143.png': {
      redirect: { to: '/images/clients/client-3.png', statusCode: 301 },
    },
    '/images/Frame 144.png': {
      redirect: { to: '/images/clients/client-4.png', statusCode: 301 },
    },
    '/images/Frame 145.png': {
      redirect: { to: '/images/clients/client-5.png', statusCode: 301 },
    },
    '/images/Frame 146.png': {
      redirect: { to: '/images/clients/client-6.png', statusCode: 301 },
    },
    '/images/avatar.jpg': {
      redirect: { to: '/images/about/avatar.jpg', statusCode: 301 },
    },
    '/images/award.png': {
      redirect: { to: '/images/fun/award.png', statusCode: 301 },
    },
    '/images/cofee.png': {
      redirect: { to: '/images/fun/coffee.png', statusCode: 301 },
    },
    '/images/heppy-customer.png': {
      redirect: { to: '/images/fun/happy-customer.png', statusCode: 301 },
    },
    '/images/hours.png': {
      redirect: { to: '/images/fun/hours.png', statusCode: 301 },
    },
    '/images/services/service-1.png': {
      redirect: { to: '/images/service-1.png', statusCode: 301 },
    },
    '/images/services/service-2.png': {
      redirect: { to: '/images/service-2.png', statusCode: 301 },
    },
    '/images/services/service-3.png': {
      redirect: { to: '/images/service-3.png', statusCode: 301 },
    },
    '/images/services/service-4.png': {
      redirect: { to: '/images/service-3.png', statusCode: 301 },
    },
    '/images/service-4.png': {
      redirect: { to: '/images/service-3.png', statusCode: 301 },
    },
    '/images/testimonials/1.jpg': {
      redirect: { to: '/images/user-reviews/1.jpg', statusCode: 301 },
    },
    '/images/testimonials/2.jpg': {
      redirect: { to: '/images/user-reviews/2.jpg', statusCode: 301 },
    },
    '/images/testimonials/3.jpg': {
      redirect: { to: '/images/user-reviews/3.jpg', statusCode: 301 },
    },
    '/images/testimonials/4.jpg': {
      redirect: { to: '/images/user-reviews/4.jpg', statusCode: 301 },
    },
    '/images/testimonials/5.jpg': {
      redirect: { to: '/images/user-reviews/5.jpg', statusCode: 301 },
    },
    '/images/testimonials/6.jpg': {
      redirect: { to: '/images/user-reviews/6.jpg', statusCode: 301 },
    },
    '/images/testimonials/7.jpg': {
      redirect: { to: '/images/user-reviews/7.jpg', statusCode: 301 },
    },
    '/images/testimonials/8.jpg': {
      redirect: { to: '/images/user-reviews/8.jpg', statusCode: 301 },
    },
  } satisfies NonNullable<
    NitroConfig['routeRules']
  > as unknown as NuxtConfig['routeRules'],
  css: [
    '~/assets/tailwindCSS/main.css',
    '~/assets/style/global-style.scss',
    '~/assets/style/media.scss',
  ],
  runtimeConfig: {
    telegramBotToken: '',
    telegramChatId: '',
    shopifyStoreDomain: '',
    shopifyStorefrontToken: '',
    shopifyStorefrontTokenType: 'public',
    shopifyApiVersion: '2026-10',
    shopifyBlogHandle: 'blog-post',
    shopifyPortfolioCollectionHandle: 'portfolio',
    public: {
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'https://mykolamud.pp.ua',
      openWeatherApiKey: '',
      defaultOgImagePath:
        process.env.NUXT_PUBLIC_DEFAULT_OG_IMAGE_PATH ||
        '/images/avatar-logo.webp',
      defaultOgImageAlt:
        process.env.NUXT_PUBLIC_DEFAULT_OG_IMAGE_ALT ||
        'Mykola Mud front-end engineer portfolio social preview image',
      defaultOgImageWidth: Number(
        process.env.NUXT_PUBLIC_DEFAULT_OG_IMAGE_WIDTH || 1200
      ),
      defaultOgImageHeight: Number(
        process.env.NUXT_PUBLIC_DEFAULT_OG_IMAGE_HEIGHT || 630
      ),
    },
  },
  typescript: {
    strict: false,
    // The verify script runs `nuxt typecheck` explicitly before building.
    typeCheck: false,
  },
});
