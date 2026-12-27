export const BLOG_CATALOG_CACHE_KEY = 'blog:catalog:v1';
export const BLOG_CATALOG_CACHE_TTL_SECONDS = 60 * 60 * 24 * 7;

const getCacheBinding = (eventOrEnv) =>
  eventOrEnv?.context?.cloudflare?.env?.BLOG_CATALOG_CACHE ||
  eventOrEnv?.env?.BLOG_CATALOG_CACHE ||
  eventOrEnv?.BLOG_CATALOG_CACHE ||
  null;

const isCompleteCatalog = (catalog) =>
  catalog?.complete === true &&
  Array.isArray(catalog.articles) &&
  catalog.articles.length > 0;

export const hasBlogCatalogCache = (event) => Boolean(getCacheBinding(event));

export async function readBlogCatalogCache(eventOrEnv) {
  const cache = getCacheBinding(eventOrEnv);
  if (!cache) return null;

  try {
    const value = await cache.get(BLOG_CATALOG_CACHE_KEY);
    if (!value) return null;

    const snapshot = JSON.parse(value);
    if (
      snapshot?.version !== 1 ||
      !Number.isFinite(snapshot.updatedAt) ||
      !isCompleteCatalog(snapshot.catalog)
    ) {
      return null;
    }

    return snapshot.catalog;
  } catch {
    console.error('[blog] KV catalog snapshot could not be read.');
    return null;
  }
}

export async function writeBlogCatalogCache(eventOrEnv, catalog) {
  const cache = getCacheBinding(eventOrEnv);
  if (!cache || !isCompleteCatalog(catalog)) return false;

  try {
    await cache.put(
      BLOG_CATALOG_CACHE_KEY,
      JSON.stringify({
        version: 1,
        updatedAt: Date.now(),
        catalog,
      }),
      { expirationTtl: BLOG_CATALOG_CACHE_TTL_SECONDS }
    );
    return true;
  } catch {
    console.error('[blog] KV catalog snapshot could not be written.');
    return false;
  }
}
