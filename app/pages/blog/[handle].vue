<script setup>
import { computed } from 'vue';
import BlogArticlePageComponent from '@/components/blog/article/BlogArticlePageComponent.vue';
import { BLOG_CATALOG_DATA_KEY } from '../../composables/nuxtDataKeys.js';
import {
  findCachedBlogArticle,
  loadBlogArticleData,
} from '../../utils/blogArticleData.js';
import { useArticleSeo } from '../../composables/useArticleSeo.js';
import { usePortfolioSeo } from '../../composables/usePortfolioSeo.js';
import { routeSeo } from '../../utils/routeSeo.js';

const route = useRoute();
const articleHandle = computed(() => String(route.params.handle || ''));
const { data: cachedBlog } = useNuxtData(BLOG_CATALOG_DATA_KEY);
const cachedArticle = computed(() =>
  findCachedBlogArticle(cachedBlog.value?.articles, articleHandle.value)
);

const { data, error, status } = await useAsyncData(
  () => `blog-article-${articleHandle.value}`,
  () =>
    loadBlogArticleData({
      articles: cachedBlog.value?.articles,
      handle: articleHandle.value,
      fetchArticle: () =>
        $fetch(`/api/blog/${encodeURIComponent(articleHandle.value)}`),
    }),
  {
    default: () =>
      cachedArticle.value ? { article: cachedArticle.value } : null,
  }
);
const article = computed(() => data.value?.article || null);
const blogReturnPage = computed(() => {
  const page = Number(route.query.fromPage);
  return Number.isInteger(page) && page > 1 ? page : 1;
});
const blogReturnContext = computed(() => {
  const queryValue = (value) =>
    String(Array.isArray(value) ? (value[0] ?? '') : (value ?? ''));
  const sort = queryValue(route.query.fromSort);

  return {
    page: blogReturnPage.value,
    topic: queryValue(route.query.fromTopic),
    search: queryValue(route.query.fromSearch),
    sort: ['date', 'title', 'category'].includes(sort) ? sort : 'date',
  };
});

definePageMeta({ title: routeSeo.notFound.title });

if (article.value) {
  useArticleSeo(article.value);
} else {
  const statusCode = Number(error.value?.statusCode || error.value?.status);
  if (import.meta.server) {
    setResponseStatus(
      statusCode >= 400 && statusCode <= 599 ? statusCode : 404
    );
  }

  usePortfolioSeo({
    ...routeSeo.notFound,
    title: 'Article Not Found | Mykola Mud',
    description: 'The requested blog article could not be found.',
    canonicalPath: `/blog/${encodeURIComponent(articleHandle.value)}`,
    breadcrumbLabel: 'Article not found',
  });
}
</script>

<template>
  <BlogArticlePageComponent
    v-if="article"
    :article="article"
    :return-context="blogReturnContext"
  />
  <section
    v-else-if="status === 'pending'"
    class="blog-page blog-article-page container-centered"
    aria-busy="true"
    aria-label="Loading article"
  >
    <div class="blog-layout">
      <div class="blog-surface blog-article-state" role="status">
        Loading article…
      </div>
    </div>
  </section>
  <section v-else class="blog-page blog-article-page container-centered">
    <div
      class="blog-surface blog-article-state"
      :role="error ? 'alert' : 'status'"
    >
      {{
        error?.statusCode === 404
          ? 'Article not found.'
          : 'Unable to load this article.'
      }}
    </div>
  </section>
</template>
