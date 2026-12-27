import {
  fetchShopifyBlogCatalog,
  getFallbackArticles,
  hasShopifyConfig,
} from '../../utils/shopifyBlog.js';
import {
  readBlogCatalogCache,
  writeBlogCatalogCache,
} from '../../utils/blogCatalogCache.js';

export default defineCachedEventHandler(
  async (event) => {
    const cachedCatalog = await readBlogCatalogCache(event);
    if (cachedCatalog) return cachedCatalog;

    const config = useRuntimeConfig(event);
    const blogHandle = String(config.shopifyBlogHandle || '');
    const fallbackCatalog = () => ({
      ...getFallbackArticles(),
      complete: true,
    });

    if (!hasShopifyConfig(config) || !blogHandle) return fallbackCatalog();

    try {
      const catalog = await fetchShopifyBlogCatalog(config, blogHandle);
      if (!catalog.articles.length) return fallbackCatalog();

      await writeBlogCatalogCache(event, catalog);
      return catalog;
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
