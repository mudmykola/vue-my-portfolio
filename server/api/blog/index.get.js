import {
  SHOPIFY_BLOG_QUERY,
  getFallbackArticles,
  hasShopifyConfig,
  normalizeShopifyArticle,
  shopifyRequest,
} from '../../utils/shopifyBlog.js';

export default defineCachedEventHandler(
  async (event) => {
    const config = useRuntimeConfig(event);
    const query = getQuery(event);
    const blogHandle = String(config.shopifyBlogHandle || '');
    const first = Math.min(
      Math.max(Math.floor(Number(query.first) || 50), 1),
      100
    );
    const rawAfter = query.after;
    const after = rawAfter ? String(rawAfter) : null;
    const fallbackPage = () => {
      const fallback = getFallbackArticles();
      return { ...fallback, articles: fallback.articles.slice(0, first) };
    };

    if (
      Object.keys(query).some((key) => !['after', 'first'].includes(key)) ||
      (Array.isArray(query.first) && query.first.length > 0) ||
      (Array.isArray(rawAfter) && rawAfter.length > 0) ||
      (after && (after.trim().length === 0 || after.length > 4096))
    ) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Invalid blog pagination parameters.',
      });
    }

    if (!hasShopifyConfig(config) || !blogHandle) {
      if (after) {
        throw createError({
          statusCode: 503,
          statusMessage: 'Shopify blog pagination is unavailable.',
        });
      }
      return fallbackPage();
    }

    try {
      const data = await shopifyRequest(config, SHOPIFY_BLOG_QUERY, {
        blogHandle,
        first,
        after,
      });
      const blog = data.blog;
      const connection = blog?.articles;

      if (!blog || !connection) {
        if (after) {
          throw createError({
            statusCode: 502,
            statusMessage: 'Unable to load this blog page.',
          });
        }
        return fallbackPage();
      }

      const articles = (connection.nodes || []).map((article) =>
        normalizeShopifyArticle(article, blog)
      );
      if (!articles.length && !after) {
        return fallbackPage();
      }

      return {
        blog: { handle: blog.handle, title: blog.title },
        articles,
        pageInfo: connection.pageInfo,
      };
    } catch (error) {
      if (after) {
        throw createError({
          statusCode: 502,
          statusMessage: 'Unable to load this blog page.',
        });
      }

      console.error(
        '[blog] Shopify Storefront request failed; using local fallback.'
      );
      return fallbackPage();
    }
  },
  {
    maxAge: 60 * 5,
    staleMaxAge: 60 * 60,
    swr: true,
  }
);
