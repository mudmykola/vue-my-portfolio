import { getExcerpt, getPlainText, primaryTopic } from './blogPresentation.js';

export const normalizeTopic = (topic) =>
  String(topic || '')
    .trim()
    .toLocaleLowerCase();

export const topicPostCount = (topic, topicCounts) =>
  topicCounts.get(normalizeTopic(topic)) || 0;

const postTopics = (post) => {
  const topics = Array.isArray(post?.tags)
    ? post.tags.map((tag) => String(tag).trim()).filter(Boolean)
    : [];
  return topics.length
    ? topics
    : [String(post?.category || '').trim()].filter(Boolean);
};

const searchTextForPost = (post) =>
  [
    post?.title,
    getPlainText(post?.excerpt),
    getPlainText(post?.content),
    post?.author,
    post?.category,
    ...postTopics(post),
  ]
    .join(' ')
    .toLocaleLowerCase();

const topicSuggestion = (topic, topicCounts) => {
  const count = topicPostCount(topic, topicCounts);
  return {
    id: `topic:${normalizeTopic(topic)}`,
    type: 'topic',
    value: topic,
    label: topic,
    detail: `${count} ${count === 1 ? 'article' : 'articles'}`,
  };
};

export function createBlogSearchSuggestionGroups({
  query: rawQuery,
  posts = [],
  categories = [],
  topicCounts = new Map(),
}) {
  const query = String(rawQuery || '')
    .trim()
    .toLocaleLowerCase();
  const groups = [];

  if (!query) {
    const popularTopics = [...categories]
      .sort(
        (a, b) =>
          topicPostCount(b, topicCounts) - topicPostCount(a, topicCounts) ||
          a.localeCompare(b)
      )
      .slice(0, 4)
      .map((topic) => topicSuggestion(topic, topicCounts));

    if (popularTopics.length) {
      groups.push({ label: 'Popular topics', options: popularTopics });
    }
  } else {
    const matchingTopics = categories
      .filter((topic) => normalizeTopic(topic).includes(query))
      .sort((a, b) => {
        const aStartsWith = normalizeTopic(a).startsWith(query);
        const bStartsWith = normalizeTopic(b).startsWith(query);
        return (
          Number(bStartsWith) - Number(aStartsWith) ||
          topicPostCount(b, topicCounts) - topicPostCount(a, topicCounts) ||
          a.localeCompare(b)
        );
      })
      .slice(0, 4)
      .map((topic) => topicSuggestion(topic, topicCounts));

    if (matchingTopics.length) {
      groups.push({ label: 'Topics', options: matchingTopics });
    }

    const matchingArticles = posts
      .filter((post) => searchTextForPost(post).includes(query))
      .sort((a, b) => {
        const relevance = (post) => {
          const title = String(post?.title || '').toLocaleLowerCase();
          if (title.startsWith(query)) return 0;
          if (title.includes(query)) return 1;
          if (
            postTopics(post).some((topic) =>
              normalizeTopic(topic).startsWith(query)
            )
          ) {
            return 2;
          }
          return 3;
        };

        return (
          relevance(a) - relevance(b) || new Date(b.date) - new Date(a.date)
        );
      })
      .slice(0, 3)
      .map((post) => ({
        id: `article:${post.handle || post.title}`,
        type: 'article',
        post,
        label: String(post.title || ''),
        detail: getExcerpt(post, 96),
        topic: primaryTopic(post),
      }));

    if (matchingArticles.length) {
      groups.push({ label: 'Articles', options: matchingArticles });
    }

    const matchingArticleCount = posts.filter((post) =>
      searchTextForPost(post).includes(query)
    ).length;
    groups.push({
      label: 'Full-text search',
      options: [
        {
          id: `search:${query}`,
          type: 'search',
          label: `Search all articles for “${String(rawQuery).trim()}”`,
          detail: `${matchingArticleCount} ${matchingArticleCount === 1 ? 'matching article' : 'matching articles'}`,
        },
      ],
    });
  }

  let index = 0;
  return groups.map((group) => ({
    ...group,
    options: group.options.map((option) => ({
      ...option,
      index: index++,
      optionId: `blog-search-option-${index - 1}`,
    })),
  }));
}
