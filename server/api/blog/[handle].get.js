import {
  fetchShopifyBlogCatalog,
  SHOPIFY_ARTICLE_QUERY,
  fallbackArticleByHandle,
  hasShopifyConfig,
  normalizeShopifyArticle,
  shopifyRequest,
} from '../../utils/shopifyBlog.js';
import {
  hasBlogCatalogCache,
  readBlogCatalogCache,
  writeBlogCatalogCache,
} from '../../utils/blogCatalogCache.js';

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event);
  const handle = String(getRouterParam(event, 'handle') || '');
  const fallback = fallbackArticleByHandle(handle);
  const blogHandle = String(config.shopifyBlogHandle || '');

  if (hasBlogCatalogCache(event)) {
    let catalog = await readBlogCatalogCache(event);

    if (!catalog && hasShopifyConfig(config) && blogHandle) {
      try {
        catalog = await fetchShopifyBlogCatalog(config, blogHandle);
        if (catalog.articles.length) {
          await writeBlogCatalogCache(event, catalog);
        }
      } catch (error) {
        if (error?.pagesFetched > 0) {
          console.error(
            '[blog] Shopify catalog pagination failed before completion.'
          );
          throw createError({
            statusCode: 502,
            statusMessage: 'Unable to load the complete blog catalog.',
          });
        }
        if (fallback) return { article: fallback };
        console.error('[blog] Shopify catalog request failed.');
        throw createError({
          statusCode: 502,
          statusMessage: 'Unable to load article',
        });
      }
    }

    const article = catalog?.articles?.find((item) => item.handle === handle);
    if (article) return { article };
    if (!catalog && fallback) return { article: fallback };
    throw createError({
      statusCode: 404,
      statusMessage: 'Article not found',
    });
  }

  if (!hasShopifyConfig(config) || !blogHandle) {
    if (!fallback)
      throw createError({
        statusCode: 404,
        statusMessage: 'Article not found',
      });
    return { article: fallback };
  }

  try {
    const data = await shopifyRequest(config, SHOPIFY_ARTICLE_QUERY, {
      blogHandle,
      articleHandle: handle,
    });
    const blog = data.blog;
    const article = normalizeShopifyArticle(blog?.articleByHandle, blog);

    if (!article)
      throw createError({
        statusCode: 404,
        statusMessage: 'Article not found',
      });
    return { article };
  } catch (error) {
    if (error?.statusCode === 404) throw error;
    if (fallback) return { article: fallback };
    console.error('[blog] Shopify article request failed.');
    throw createError({
      statusCode: 502,
      statusMessage: 'Unable to load article',
    });
  }
});
