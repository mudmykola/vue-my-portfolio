<script setup>
import { computed, onMounted, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { usePosts } from './usePosts.js';
import BlogFeaturedPost from './list/BlogFeaturedPost.vue';
import BlogPostList from './list/BlogPostList.vue';
import BlogToolbar from './list/BlogToolbar.vue';
import { getArticleHref } from '@/utils/blogPresentation.js';
import { resolveBlogPage } from '@/utils/blogPagination.js';

const props = defineProps({
  initialPosts: { type: Array, default: null },
  initialPage: { type: Number, default: null },
  initialLoading: { type: Boolean, default: false },
  initialError: { type: String, default: '' },
});

const route = useRoute();
const router = useRouter();
const queryValue = (value) =>
  String(Array.isArray(value) ? (value[0] ?? '') : (value ?? ''));
const requestedSort = queryValue(route.query.sort);

const {
  posts: allPosts,
  sortByDate,
  sortByTitle,
  sortByCategory,
  btnPrev,
  btnNext,
  loading,
  error,
  currentPage,
  searchQuery,
  sortBy,
  selectedCategory,
  totalPages,
  filteredCount,
  paginatedPosts,
  categories,
  topicCounts,
} = usePosts({
  initialPosts: Array.isArray(props.initialPosts) ? props.initialPosts : [],
  initialLoading: props.initialLoading,
  initialSelectedCategory: queryValue(route.query.topic),
  initialSearchQuery: queryValue(route.query.q),
  initialSortBy: ['date', 'title', 'category'].includes(requestedSort)
    ? requestedSort
    : 'date',
});

watch(
  () => props.initialPosts,
  (nextPosts) => {
    if (Array.isArray(nextPosts)) allPosts.value = nextPosts;
  }
);

watch(
  () => props.initialLoading,
  (isLoading) => {
    loading.value = isLoading;
  },
  { immediate: true }
);

watch(
  () => props.initialError,
  (message) => {
    error.value = message;
  },
  { immediate: true }
);

const canNormalizePage = computed(() => !loading.value && !error.value);
let routeQueryHistoryMode = 'push';

const pageFromQuery = (value) =>
  resolveBlogPage(value, totalPages.value, {
    dataReady: canNormalizePage.value,
  });

const pageQueryValue = (page) => (page > 1 ? String(page) : undefined);

const syncRoutePage = (page, method = 'replace') => {
  const queryPage = pageQueryValue(page);
  if (route.query.page === queryPage) return;

  router[method]({ query: { ...route.query, page: queryPage } });
};

const normalizeCurrentPage = () => {
  if (!canNormalizePage.value) return;

  const nextPage = resolveBlogPage(currentPage.value, totalPages.value);
  if (nextPage !== currentPage.value) {
    routeQueryHistoryMode = 'replace';
    currentPage.value = nextPage;
    return;
  }

  syncRoutePage(nextPage);
  routeQueryHistoryMode = 'push';
};

currentPage.value = pageFromQuery(props.initialPage ?? route.query.page);

watch(currentPage, (page) => {
  if (!canNormalizePage.value) return;

  const nextPage = resolveBlogPage(page, totalPages.value);
  if (nextPage !== page) {
    routeQueryHistoryMode = 'replace';
    currentPage.value = nextPage;
    return;
  }

  const method = routeQueryHistoryMode;
  routeQueryHistoryMode = 'push';
  syncRoutePage(page, method);
});

watch(
  () => route.query.page,
  (queryPage) => {
    const nextPage = pageFromQuery(queryPage);
    if (currentPage.value === nextPage) return;

    routeQueryHistoryMode = 'replace';
    currentPage.value = nextPage;
  }
);

watch([loading, error, totalPages], normalizeCurrentPage);

onMounted(normalizeCurrentPage);

const posts = computed(() => paginatedPosts.value ?? []);
const featuredPost = computed(() =>
  currentPage.value === 1 && !selectedCategory.value && !searchQuery.value
    ? (posts.value[0] ?? null)
    : null
);
const remainingPosts = computed(() =>
  featuredPost.value ? posts.value.slice(1) : posts.value
);
const totalPostCount = computed(() => allPosts.value.length);
const topicCount = computed(() => categories.value.length);
const articleReturnContext = computed(() => ({
  topic: selectedCategory.value,
  search: searchQuery.value,
  sort: sortBy.value,
}));

const setCategory = (category) => {
  selectedCategory.value = category;
};

const resetFilters = () => {
  selectedCategory.value = '';
  searchQuery.value = '';
  sortBy.value = 'date';
};

const clearSearchAndTopic = () => {
  selectedCategory.value = '';
  searchQuery.value = '';
};

const submitSearch = () => {
  selectedCategory.value = '';
};

const openArticle = (post) =>
  router.push(
    getArticleHref(post, currentPage.value, articleReturnContext.value)
  );
</script>

<template>
  <section class="blog-shell" aria-labelledby="blog-title">
    <header class="blog-intro">
      <div class="blog-intro__copy">
        <div class="blog-intro__eyebrow-row">
          <p class="blog-eyebrow">Insights</p>
          <div class="blog-stats" role="group" aria-label="Blog statistics">
            <div class="blog-stats__item">
              <strong>{{ totalPostCount || '—' }}</strong>
              <span>posts</span>
            </div>
            <span class="blog-stats__divider" aria-hidden="true">/</span>
            <div class="blog-stats__item">
              <strong>{{
                topicCount ? String(topicCount).padStart(2, '0') : '—'
              }}</strong>
              <span>topics</span>
            </div>
          </div>
        </div>
        <h1 id="blog-title">What’s New in Technology</h1>
        <p class="blog-intro__subtitle">
          A roundup of news, updates, and practical insights.
        </p>
      </div>
    </header>

    <BlogFeaturedPost
      :post="featuredPost"
      :loading="loading"
      :total-post-count="totalPostCount"
      :current-page="currentPage"
      :return-context="articleReturnContext"
    />

    <p v-if="error" class="blog-state blog-state--error" role="alert">
      {{ error }}
    </p>

    <BlogToolbar
      v-model="searchQuery"
      v-model:sort-by="sortBy"
      :sort-by-date="sortByDate"
      :sort-by-title="sortByTitle"
      :sort-by-category="sortByCategory"
      :posts="allPosts"
      :categories="categories"
      :topic-counts="topicCounts"
      :selected-category="selectedCategory"
      :loading="loading"
      :error="error"
      @select-category="setCategory"
      @select-article="openArticle"
      @submit-search="submitSearch"
      @reset-filters="resetFilters"
      @clear-filters="clearSearchAndTopic"
    />

    <div class="blog-results-row">
      <p class="blog-results" role="status" aria-live="polite">
        <template v-if="loading">Loading articles…</template>
        <template v-else>
          {{ filteredCount }} {{ filteredCount === 1 ? 'post' : 'posts' }} found
        </template>
      </p>
      <button
        v-if="selectedCategory || searchQuery"
        type="button"
        class="blog-results-clear"
        @click="clearSearchAndTopic"
      >
        Clear filters
      </button>
    </div>

    <BlogPostList
      :posts="remainingPosts"
      :loading="loading"
      :error="error"
      :current-page="currentPage"
      :total-pages="totalPages"
      :has-featured-post="Boolean(featuredPost)"
      :return-context="articleReturnContext"
      :previous-label="btnPrev"
      :next-label="btnNext"
      v-model:current-page="currentPage"
    />
  </section>
</template>
