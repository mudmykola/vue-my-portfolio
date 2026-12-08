import assert from 'node:assert/strict';
import test from 'node:test';
import { createSSRApp, defineComponent, h, provide, ref } from 'vue';
import { renderToString } from 'vue/server-renderer';
import { PORTFOLIO_DATA_KEY } from '../app/composables/nuxtDataKeys.js';
import {
  fetchPortfolioPageData,
  PORTFOLIO_ASYNC_DATA_KEY,
  usePortfolioData,
} from '../app/composables/usePortfolioData.js';
import { usePortfolioPage } from '../app/components/portfolio/usePortfolioPage.js';

test('portfolio page data uses the shared Nuxt key and returns Shopify data', async (t) => {
  const originalUseAppConfig = globalThis.useAppConfig;
  const originalUseAsyncData = globalThis.useAsyncData;
  const originalFetch = globalThis.$fetch;
  const fallback = { portfolioCard: [{ id: 'fallback' }], source: 'fallback' };
  const shopifyData = {
    portfolioCard: [{ id: 'shopify', name: 'Shopify Project' }],
    source: 'shopify',
  };
  let requestedUrl;

  t.after(() => {
    globalThis.useAppConfig = originalUseAppConfig;
    globalThis.useAsyncData = originalUseAsyncData;
    globalThis.$fetch = originalFetch;
  });

  globalThis.useAppConfig = () => ({
    content: { portfolioFallback: fallback },
  });
  globalThis.$fetch = async (url) => {
    requestedUrl = url;
    return shopifyData;
  };
  globalThis.useAsyncData = async (key, handler, options) => ({
    key,
    data: { value: await handler() },
    defaultData: options.default(),
  });

  const result = await usePortfolioData();

  assert.equal(requestedUrl, '/api/portfolio');
  assert.equal(result.key, PORTFOLIO_ASYNC_DATA_KEY);
  assert.equal(result.key, 'portfolio-projects');
  assert.deepEqual(result.data.value, shopifyData);
  assert.deepEqual(result.defaultData, fallback);
});

test('portfolio data falls back when the API request fails or returns an invalid shape', async () => {
  const fallback = { portfolioCard: [{ id: 'fallback' }], source: 'fallback' };

  assert.deepEqual(
    await fetchPortfolioPageData(async () => {
      throw new Error('API unavailable');
    }, fallback),
    fallback
  );

  assert.deepEqual(
    await fetchPortfolioPageData(async () => ({ products: [] }), fallback),
    fallback
  );
});

test('portfolio page projects render from the SSR-provided data payload', async () => {
  const app = createSSRApp(
    defineComponent({
      setup() {
        provide(
          PORTFOLIO_DATA_KEY,
          ref({
            portfolioCard: [{ id: 'project-1', name: 'SSR Shopify Project' }],
            source: 'shopify',
          })
        );

        return () =>
          h(
            defineComponent({
              setup() {
                const { projects } = usePortfolioPage();
                return () => h('h1', projects.value[0]?.name || 'No projects');
              },
            })
          );
      },
    })
  );

  assert.equal(await renderToString(app), '<h1>SSR Shopify Project</h1>');
});
