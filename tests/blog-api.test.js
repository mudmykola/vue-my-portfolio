import assert from 'node:assert/strict';
import test from 'node:test';

const configuredShopify = {
  shopifyBlogHandle: 'engineering',
  shopifyStoreDomain: 'example.myshopify.com',
  shopifyStorefrontToken: 'test-token',
};

async function loadHandler(
  t,
  {
    config = configuredShopify,
    query,
    fetch,
    endpoint = 'catalog.get.js',
    simulateCache = false,
  }
) {
  let cacheOptions;
  const originals = {
    defineCachedEventHandler: globalThis.defineCachedEventHandler,
    useRuntimeConfig: globalThis.useRuntimeConfig,
    getQuery: globalThis.getQuery,
    createError: globalThis.createError,
    $fetch: globalThis.$fetch,
  };

  t.after(() => {
    for (const [key, value] of Object.entries(originals)) {
      if (value === undefined) delete globalThis[key];
      else globalThis[key] = value;
    }
  });

  globalThis.defineCachedEventHandler = (handler, options) => {
    cacheOptions = options;
    if (!simulateCache) return handler;

    const cache = new Map();
    return async (event) => {
      const key = options.getKey(event);
      if (cache.has(key)) return cache.get(key);

      const result = await handler(event);
      cache.set(key, result);
      return result;
    };
  };
  globalThis.useRuntimeConfig = () => config;
  globalThis.getQuery = (event) => event?.query || query || {};
  globalThis.createError = ({ statusCode, statusMessage }) => {
    const error = new Error(statusMessage);
    error.statusCode = statusCode;
    return error;
  };
  globalThis.$fetch = fetch;

  const { default: handler } = await import(
    `../server/api/blog/${endpoint}?test=${Date.now()}-${Math.random()}`
  );
  handler.cacheOptions = cacheOptions;

  return handler;
}

const shopifyPage = ({ nodes, hasNextPage, endCursor }) => ({
  data: {
    blog: {
      handle: 'engineering',
      title: 'Engineering',
      articles: {
        nodes,
        pageInfo: { hasNextPage, endCursor },
      },
    },
  },
});

test('blog API returns a complete catalog across cursor pages', async (t) => {
  const cursors = [];
  const handler = await loadHandler(t, {
    fetch: async (_url, options) => {
      const cursor = options.body.variables.after;
      cursors.push(cursor);
      return cursor
        ? shopifyPage({
            nodes: [{ id: 'article-2', handle: 'second', title: 'Second' }],
            hasNextPage: false,
            endCursor: 'cursor-2',
          })
        : shopifyPage({
            nodes: [{ id: 'article-1', handle: 'first', title: 'First' }],
            hasNextPage: true,
            endCursor: 'cursor-1',
          });
    },
  });

  const result = await handler({});

  assert.deepEqual(cursors, [null, 'cursor-1']);
  assert.deepEqual(
    result.articles.map(({ id }) => id),
    ['article-1', 'article-2']
  );
  assert.equal(result.complete, true);
  assert.equal(result.pageInfo.hasNextPage, false);
});

test('blog API returns an error instead of a partial catalog after a later-page failure', async (t) => {
  let calls = 0;
  const handler = await loadHandler(t, {
    fetch: async () => {
      calls += 1;
      if (calls === 2) throw new Error('synthetic upstream failure');
      return shopifyPage({
        nodes: [{ id: 'article-1', handle: 'first', title: 'First' }],
        hasNextPage: true,
        endCursor: 'cursor-1',
      });
    },
  });

  await assert.rejects(handler({}), (error) => error.statusCode === 502);
  assert.equal(calls, 2);
});

test('blog API exposes a complete local fallback catalog when Shopify is not configured', async (t) => {
  const handler = await loadHandler(t, {
    config: {},
    fetch: async () => assert.fail('Shopify should not be requested'),
  });

  const result = await handler({});

  assert.equal(result.complete, true);
  assert.equal(result.pageInfo.hasNextPage, false);
  assert.ok(result.articles.length > 0);
});

test('blog API rejects oversized cursors before requesting Shopify', async (t) => {
  let calls = 0;
  const handler = await loadHandler(t, {
    endpoint: 'index.get.js',
    query: { after: 'x'.repeat(4097) },
    fetch: async () => {
      calls += 1;
      return {};
    },
  });

  await assert.rejects(handler({}), (error) => error.statusCode === 400);
  assert.equal(calls, 0);
});

test('blog API preserves the existing one-page cursor response contract', async (t) => {
  let variables;
  const handler = await loadHandler(t, {
    endpoint: 'index.get.js',
    query: { first: '2', after: 'cursor-1' },
    fetch: async (_url, options) => {
      variables = options.body.variables;
      return shopifyPage({
        nodes: [{ id: 'article-2', handle: 'second', title: 'Second' }],
        hasNextPage: true,
        endCursor: 'cursor-2',
      });
    },
  });

  const result = await handler({});

  assert.deepEqual(variables, {
    blogHandle: 'engineering',
    first: 2,
    after: 'cursor-1',
  });
  assert.deepEqual(result.pageInfo, {
    hasNextPage: true,
    endCursor: 'cursor-2',
  });
  assert.equal(result.articles[0].id, 'article-2');
});

test('blog catalog URL aliases reuse the same cached Shopify catalog', async (t) => {
  let calls = 0;
  const handler = await loadHandler(t, {
    simulateCache: true,
    fetch: async () => {
      calls += 1;
      return shopifyPage({
        nodes: [{ id: 'article-1', handle: 'first', title: 'First' }],
        hasNextPage: false,
        endCursor: 'cursor-1',
      });
    },
  });
  const rawUrls = [
    '/api/blog/catalog',
    '/api/blog/catalog?%61=1',
    '/api/blog/catalog?all=%31',
    '/api/blog/catalog?',
  ];

  const responses = [];
  for (const url of rawUrls) {
    responses.push(
      await handler({
        node: { req: { url } },
        query: url.includes('?') ? { alias: '1' } : {},
      })
    );
  }

  assert.equal(new Set(responses).size, 1);
  assert.equal(calls, 1);
  assert.deepEqual(
    rawUrls.map((url) =>
      handler.cacheOptions.getKey({ node: { req: { url } } })
    ),
    rawUrls.map(() => 'complete-catalog')
  );
  assert.equal(handler.cacheOptions.maxAge, 60 * 5);
  assert.equal(handler.cacheOptions.staleMaxAge, 60 * 60);
  assert.equal(handler.cacheOptions.swr, true);
});
