import assert from 'node:assert/strict';
import test from 'node:test';

test('portfolio API preserves fallback data and uses bounded stale-while-revalidate caching', async (t) => {
  const originalDefineCachedEventHandler = globalThis.defineCachedEventHandler;
  const originalUseRuntimeConfig = globalThis.useRuntimeConfig;
  let cacheOptions;

  t.after(() => {
    if (originalDefineCachedEventHandler === undefined) {
      delete globalThis.defineCachedEventHandler;
    } else {
      globalThis.defineCachedEventHandler = originalDefineCachedEventHandler;
    }

    if (originalUseRuntimeConfig === undefined) {
      delete globalThis.useRuntimeConfig;
    } else {
      globalThis.useRuntimeConfig = originalUseRuntimeConfig;
    }
  });

  globalThis.defineCachedEventHandler = (handler, options) => {
    cacheOptions = options;
    return handler;
  };
  globalThis.useRuntimeConfig = () => ({});

  const { default: portfolioHandler } = await import(
    `../server/api/portfolio.get.js?${Date.now()}`
  );
  const response = await portfolioHandler({});

  assert.equal(cacheOptions.maxAge, 60 * 5);
  assert.equal(cacheOptions.staleMaxAge, 60 * 60);
  assert.equal(cacheOptions.swr, true);
  assert.equal(response.source, 'fallback');
  assert.ok(Array.isArray(response.portfolioCard));
  assert.ok(response.portfolioCard.length > 0);
});
