import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { BLOG_CATALOG_DATA_KEY } from '../app/composables/nuxtDataKeys.js';
import {
  findCachedBlogArticle,
  loadBlogArticleData,
} from '../app/utils/blogArticleData.js';

const cachedArticle = {
  handle: 'cached-post',
  title: 'Cached post',
};

test('uses the article from the loaded catalog without requesting it again', async () => {
  let requests = 0;

  const result = await loadBlogArticleData({
    articles: [cachedArticle],
    handle: 'cached-post',
    fetchArticle: async () => {
      requests += 1;
      throw new Error('Shopify article request is unavailable');
    },
  });

  assert.deepEqual(result, { article: cachedArticle });
  assert.equal(requests, 0);
});

test('requests the article when it is not in the loaded catalog', async () => {
  const remoteArticle = { handle: 'remote-post', title: 'Remote post' };
  let requestedHandle;

  const result = await loadBlogArticleData({
    articles: [cachedArticle],
    handle: 'remote-post',
    fetchArticle: async () => {
      requestedHandle = 'remote-post';
      return { article: remoteArticle };
    },
  });

  assert.equal(requestedHandle, 'remote-post');
  assert.deepEqual(result, { article: remoteArticle });
});

test('returns null when the catalog does not contain the requested handle', () => {
  assert.equal(findCachedBlogArticle([cachedArticle], 'missing-post'), null);
  assert.equal(findCachedBlogArticle(null, 'cached-post'), null);
});

test('blog index and article route share the catalog async-data key', async () => {
  const [blogIndexPage, articlePage] = await Promise.all([
    readFile(new URL('../app/pages/blog/index.vue', import.meta.url), 'utf8'),
    readFile(
      new URL('../app/pages/blog/[handle].vue', import.meta.url),
      'utf8'
    ),
  ]);

  assert.equal(BLOG_CATALOG_DATA_KEY, 'shopify-blog-catalog');
  assert.match(blogIndexPage, /useAsyncData\(\s*BLOG_CATALOG_DATA_KEY/);
  assert.match(articlePage, /useNuxtData\(BLOG_CATALOG_DATA_KEY\)/);
});
