export function findCachedBlogArticle(articles, handle) {
  if (!Array.isArray(articles) || !handle) return null;

  return articles.find((article) => article?.handle === handle) || null;
}

export async function loadBlogArticleData({ articles, handle, fetchArticle }) {
  const cachedArticle = findCachedBlogArticle(articles, handle);
  if (cachedArticle) return { article: cachedArticle };

  return fetchArticle();
}
