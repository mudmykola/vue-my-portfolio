import {
  fetchShopifyBlogCatalog,
  hasShopifyConfig,
} from '../utils/shopifyBlog.js';
import { writeBlogCatalogCache } from '../utils/blogCatalogCache.js';

export default defineNitroPlugin((nitroApp) => {
  nitroApp.hooks.hook('cloudflare:scheduled', async ({ controller, env }) => {
    if (controller.cron !== '0 * * * *') return;

    const runtimeConfig = useRuntimeConfig();
    const config = {
      ...runtimeConfig,
      shopifyStoreDomain:
        env.NUXT_SHOPIFY_STORE_DOMAIN || runtimeConfig.shopifyStoreDomain,
      shopifyStorefrontToken:
        env.NUXT_SHOPIFY_STOREFRONT_TOKEN ||
        runtimeConfig.shopifyStorefrontToken,
      shopifyStorefrontTokenType:
        env.NUXT_SHOPIFY_STOREFRONT_TOKEN_TYPE ||
        runtimeConfig.shopifyStorefrontTokenType,
      shopifyApiVersion:
        env.NUXT_SHOPIFY_API_VERSION || runtimeConfig.shopifyApiVersion,
      shopifyBlogHandle:
        env.NUXT_SHOPIFY_BLOG_HANDLE || runtimeConfig.shopifyBlogHandle,
    };
    const blogHandle = String(config.shopifyBlogHandle || '');
    if (!env?.BLOG_CATALOG_CACHE || !hasShopifyConfig(config) || !blogHandle)
      return;

    try {
      const catalog = await fetchShopifyBlogCatalog(config, blogHandle);
      if (!catalog.articles.length) {
        console.error('[blog] Scheduled catalog refresh returned no articles.');
        return;
      }

      await writeBlogCatalogCache(env, catalog);
    } catch (error) {
      console.error(
        error?.pagesFetched > 0
          ? '[blog] Scheduled catalog refresh stopped before all pages loaded.'
          : '[blog] Scheduled catalog refresh failed.'
      );
    }
  });
});
