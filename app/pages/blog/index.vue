<script setup>
import { computed } from 'vue';
import BlogComponent from '@/components/blog/BlogComponent.vue';
import { usePortfolioSeo } from '../../composables/usePortfolioSeo.js';
import { routeSeo } from '../../utils/routeSeo.js';

definePageMeta({ title: routeSeo.blog.title });
usePortfolioSeo(routeSeo.blog);

const { data, status, error } = await useAsyncData(
  'shopify-blog-catalog',
  () => $fetch('/api/blog/catalog'),
  { lazy: true }
);
const initialPosts = computed(() => data.value?.articles ?? null);
const initialLoading = computed(
  () => status.value === 'idle' || status.value === 'pending'
);
const initialError = computed(() =>
  error.value ? 'Unable to load blog posts.' : ''
);
const route = useRoute();
const initialPage = computed(() => {
  const value = Array.isArray(route.query.page)
    ? route.query.page[0]
    : route.query.page;
  const page = Number(value);

  return Number.isInteger(page) && page > 0 ? page : 1;
});
</script>

<template>
  <BlogComponent
    :initial-posts="initialPosts"
    :initial-page="initialPage"
    :initial-loading="initialLoading"
    :initial-error="initialError"
  />
</template>
