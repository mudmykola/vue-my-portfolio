import test from 'node:test';
import assert from 'node:assert/strict';
import {
  featuredTitleParts,
  getArticleHref,
  getExcerpt,
  postNumber,
  readTime,
  topicToneClass,
} from '../app/utils/blogPresentation.js';
import {
  createBlogSearchIndex,
  createBlogSearchSuggestionGroups,
} from '../app/utils/blogSearch.js';

test('preserves title text while highlighting terms from the article topic', () => {
  const parts = featuredTitleParts({
    title: 'Cloudflare Workers add JavaScript support',
    tags: ['Cloudflare'],
  });

  assert.equal(
    parts.map(({ text }) => text).join(''),
    'Cloudflare Workers add JavaScript support'
  );
  assert.deepEqual(
    parts.filter(({ highlighted }) => highlighted).map(({ text }) => text),
    ['Cloudflare', 'Workers']
  );
  assert.equal(topicToneClass('Nuxt'), 'blog-topic-tone--framework');
});

test('creates ranked topic, article and full-text suggestions', () => {
  const posts = [
    {
      handle: 'cloudflare-workers',
      title: 'Cloudflare Workers add JavaScript support',
      excerpt: '<p>Run edge code with Cloudflare.</p>',
      tags: ['Cloudflare'],
      date: '2026-11-29',
    },
    {
      handle: 'shopify-themes',
      title: 'Shopify Themes Update',
      excerpt: 'A new palette for stores.',
      tags: ['Shopify'],
      date: '2026-11-28',
    },
  ];
  const groups = createBlogSearchSuggestionGroups({
    query: 'Cloudflare',
    searchIndex: createBlogSearchIndex(posts),
    categories: ['Cloudflare', 'Cloudflare Workers', 'Shopify'],
    topicCounts: new Map([
      ['cloudflare', 2],
      ['cloudflare workers', 1],
      ['shopify', 1],
    ]),
  });

  assert.deepEqual(
    groups.map(({ label }) => label),
    ['Topics', 'Articles', 'Full-text search']
  );
  assert.equal(groups[1].options[0].post.handle, 'cloudflare-workers');
  assert.equal(groups[2].options[0].detail, '1 matching article');
  assert.equal(
    groups.flatMap(({ options }) => options)[0].optionId,
    'blog-search-option-0'
  );
});

test('prepares article text once and counts matches in one indexed pass', () => {
  let contentReads = 0;
  const posts = Array.from({ length: 5 }, (_, index) => ({
    handle: `cloudflare-${index}`,
    title: `Cloudflare update ${index}`,
    excerpt: 'Edge runtime notes.',
    get content() {
      contentReads += 1;
      return '<p>Workers provide edge compute.</p>';
    },
    date: `2026-11-${String(29 - index).padStart(2, '0')}`,
  }));
  const searchIndex = createBlogSearchIndex(posts);

  const groups = createBlogSearchSuggestionGroups({
    query: 'cloudflare',
    searchIndex,
  });

  assert.equal(contentReads, posts.length);
  assert.equal(
    groups.find(({ label }) => label === 'Articles').options.length,
    3
  );
  assert.equal(
    groups.find(({ label }) => label === 'Full-text search').options[0].detail,
    '5 matching articles'
  );
});

test('keeps article navigation context and editorial presentation helpers', () => {
  assert.deepEqual(getArticleHref({ handle: 'article-one' }, 2), {
    path: '/blog/article-one',
    query: { fromPage: '2' },
  });
  assert.deepEqual(
    getArticleHref({ handle: 'article-one' }, 2, {
      topic: 'Shopify',
      search: 'headless stores',
      sort: 'title',
    }),
    {
      path: '/blog/article-one',
      query: {
        fromPage: '2',
        fromTopic: 'Shopify',
        fromSearch: 'headless stores',
        fromSort: 'title',
      },
    }
  );
  assert.equal(postNumber(0, 6), '07');
  assert.equal(
    getExcerpt({ excerpt: '<p>A concise <strong>summary</strong>.</p>' }),
    'A concise summary .'
  );
  assert.equal(readTime({ content: Array(181).fill('word').join(' ') }), 2);
});
