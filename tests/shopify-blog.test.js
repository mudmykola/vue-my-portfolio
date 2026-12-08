import test from 'node:test';
import assert from 'node:assert/strict';
import {
  fallbackArticleByHandle,
  fetchShopifyBlogCatalog,
  getShopifyRequestHeaders,
  normalizeShopifyArticle,
  SHOPIFY_BLOG_CATALOG_MAX_PAGES,
  slugify,
} from '../server/utils/shopifyBlog.js';

test('uses the matching authentication header for each Storefront token type', () => {
  assert.equal(
    getShopifyRequestHeaders({ shopifyStorefrontToken: 'token' })[
      'X-Shopify-Storefront-Access-Token'
    ],
    'token'
  );
  assert.equal(
    getShopifyRequestHeaders({
      shopifyStorefrontToken: 'token',
      shopifyStorefrontTokenType: 'private',
    })['Shopify-Storefront-Private-Token'],
    'token'
  );
});

test('normalizes Shopify articles to the existing blog post contract', () => {
  const article = normalizeShopifyArticle(
    {
      id: 'gid://shopify/Article/1',
      handle: 'nuxt-shopify',
      title: 'Nuxt + Shopify',
      excerpt: 'Headless blog delivery',
      contentHtml: '<p>Content</p>',
      publishedAt: '2026-11-25T10:00:00Z',
      tags: ['Nuxt', 'Shopify'],
      image: { url: 'https://cdn.shopify.com/image.webp', altText: 'Cover' },
      seo: { title: 'Nuxt Shopify SEO', description: 'SEO summary' },
    },
    { title: 'Engineering' }
  );

  assert.deepEqual(
    {
      id: article.id,
      handle: article.handle,
      image: article.image,
      category: article.category,
      date: article.date,
      seoTitle: article.seoTitle,
      source: article.source,
    },
    {
      id: 'gid://shopify/Article/1',
      handle: 'nuxt-shopify',
      image: 'https://cdn.shopify.com/image.webp',
      category: 'Nuxt',
      date: '2026-11-25T10:00:00Z',
      seoTitle: 'Nuxt Shopify SEO',
      source: 'shopify',
    }
  );
});

test('local fallback provides deterministic handles and missing-article behavior', () => {
  assert.equal(
    slugify('Vue + Shopify: Headless Blog'),
    'vue-shopify-headless-blog'
  );
  const first = fallbackArticleByHandle(
    '10-css-life-hacks-that-will-make-your-websites-better'
  );
  assert.equal(first.source, 'shopify');
  assert.equal(fallbackArticleByHandle('missing-article'), null);
});

test('loads and deduplicates every cursor page in the Shopify blog catalog', async () => {
  const requests = [];
  const request = async (_config, _query, variables) => {
    requests.push(variables);
    const isSecondPage = variables.after === 'cursor-1';

    return {
      blog: {
        handle: 'engineering',
        title: 'Engineering',
        articles: {
          nodes: isSecondPage
            ? [
                { id: 'article-2', handle: 'second', title: 'Second' },
                { id: 'article-1', handle: 'first', title: 'Duplicate' },
              ]
            : [{ id: 'article-1', handle: 'first', title: 'First' }],
          pageInfo: {
            hasNextPage: !isSecondPage,
            endCursor: isSecondPage ? 'cursor-2' : 'cursor-1',
          },
        },
      },
    };
  };

  const catalog = await fetchShopifyBlogCatalog({}, 'engineering', request);

  assert.deepEqual(
    requests.map(({ first, after }) => ({ first, after })),
    [
      { first: 100, after: null },
      { first: 100, after: 'cursor-1' },
    ]
  );
  assert.deepEqual(
    catalog.articles.map(({ id, title }) => ({ id, title })),
    [
      { id: 'article-1', title: 'First' },
      { id: 'article-2', title: 'Second' },
    ]
  );
  assert.deepEqual(catalog.pageInfo, {
    hasNextPage: false,
    endCursor: 'cursor-2',
  });
  assert.equal(catalog.complete, true);
});

test('rejects a repeated or missing cursor instead of returning a partial catalog', async () => {
  for (const endCursor of ['cursor-1', null]) {
    const request = async (_config, _query, variables) => ({
      blog: {
        handle: 'engineering',
        title: 'Engineering',
        articles: {
          nodes: [
            { id: `article-${variables.after || '1'}`, title: 'Article' },
          ],
          pageInfo: { hasNextPage: true, endCursor },
        },
      },
    });

    await assert.rejects(
      fetchShopifyBlogCatalog({}, 'engineering', request),
      (error) => error.pagesFetched >= 1
    );
  }
});

test('rejects Shopify pages without explicit pagination state', async () => {
  const request = async () => ({
    blog: {
      handle: 'engineering',
      title: 'Engineering',
      articles: { nodes: [], pageInfo: null },
    },
  });

  await assert.rejects(
    fetchShopifyBlogCatalog({}, 'engineering', request),
    (error) => error.pagesFetched === 1
  );
});

test('rejects a catalog that exceeds the maximum page bound', async () => {
  let page = 0;
  const request = async () => {
    page += 1;
    return {
      blog: {
        handle: 'engineering',
        title: 'Engineering',
        articles: {
          nodes: [{ id: `article-${page}`, title: 'Article' }],
          pageInfo: { hasNextPage: true, endCursor: `cursor-${page}` },
        },
      },
    };
  };

  await assert.rejects(
    fetchShopifyBlogCatalog({}, 'engineering', request),
    (error) =>
      error.pagesFetched === SHOPIFY_BLOG_CATALOG_MAX_PAGES &&
      page === SHOPIFY_BLOG_CATALOG_MAX_PAGES
  );
});

test('fails the catalog if a later Shopify cursor request fails', async () => {
  let page = 0;
  const request = async () => {
    page += 1;
    if (page === 2) throw new Error('synthetic failure');

    return {
      blog: {
        handle: 'engineering',
        title: 'Engineering',
        articles: {
          nodes: [{ id: 'article-1', title: 'First' }],
          pageInfo: { hasNextPage: true, endCursor: 'cursor-1' },
        },
      },
    };
  };

  await assert.rejects(
    fetchShopifyBlogCatalog({}, 'engineering', request),
    (error) => error.pagesFetched === 1
  );
});
