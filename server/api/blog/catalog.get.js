import {
  fetchShopifyBlogCatalog,
  getFallbackArticles,
  hasShopifyConfig,
} from '../../utils/shopifyBlog.js';

export default defineCachedEventHandler(
  async (event) => {
    const config = useRuntimeConfig(event);
    const blogHandle = String(config.shopifyBlogHandle || '');
    const fallbackCatalog = () => ({
      ...getFallbackArticles(),
      complete: true,
    });

    if (!hasShopifyConfig(config) || !blogHandle) return fallbackCatalog();

    try {
      const catalog = await fetchShopifyBlogCatalog(config, blogHandle);
      return catalog.articles.length ? catalog : fallbackCatalog();
    } catch (error) {
      if (error.pagesFetched > 0) {
        console.error(
          '[blog] Shopify catalog pagination failed before completion.'
        );
        throw createError({
          statusCode: 502,
          statusMessage: 'Unable to load the complete blog catalog.',
        });
      }

      console.error(
        '[blog] Shopify Storefront request failed; using local fallback.'
      );
      return fallbackCatalog();
    }
  },
  {
    maxAge: 60 * 5,
    staleMaxAge: 60 * 60,
    swr: true,
    getKey: () => 'complete-catalog',
  }
);
