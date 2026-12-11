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
import { createBlogSearchSuggestionGroups } from '../app/utils/blogSearch.js';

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
    posts,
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
