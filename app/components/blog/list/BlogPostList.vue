<script setup>
import AppPagination from '@/components/shared/AppPagination.vue';
import BlogPostRow from './BlogPostRow.vue';

defineProps({
  posts: { type: Array, default: () => [] },
  loading: { type: Boolean, default: false },
  error: { type: String, default: '' },
  currentPage: { type: Number, default: 1 },
  totalPages: { type: Number, default: 1 },
  hasFeaturedPost: { type: Boolean, default: false },
  returnContext: { type: Object, default: () => ({}) },
  previousLabel: { type: String, default: 'Previous' },
  nextLabel: { type: String, default: 'Next' },
});

const emit = defineEmits(['update:currentPage']);
</script>

<template>
  <section
    v-if="loading"
    class="blog-loading__list"
    aria-label="Loading article list"
    aria-busy="true"
  >
    <div
      v-for="item in 5"
      :key="item"
      class="blog-loading__row"
      aria-hidden="true"
    >
      <span class="blog-skeleton blog-skeleton--row-number"></span>
      <span class="blog-skeleton blog-skeleton--row-copy"></span>
    </div>
  </section>

  <template v-else-if="!error">
    <p v-if="!posts.length" class="blog-state">
      No posts found for selected filters.
    </p>

    <div v-if="posts.length" class="blog-list">
      <BlogPostRow
        v-for="(post, index) in posts"
        :key="post.id || post.handle || post.title"
        :post="post"
        :index="index + (hasFeaturedPost ? 1 : 0)"
        :current-page="currentPage"
        :page-offset="(currentPage - 1) * 6"
        :return-context="returnContext"
      />
    </div>

    <AppPagination
      v-if="totalPages > 1"
      :current-page="currentPage"
      :total-pages="totalPages"
      mode="compact"
      label="Blog pagination"
      :previous-label="previousLabel"
      :next-label="nextLabel"
      @update:current-page="emit('update:currentPage', $event)"
    />
  </template>
</template>
