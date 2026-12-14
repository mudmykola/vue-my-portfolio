<script setup>
import { ref } from 'vue';
import BlogSearchControl from './BlogSearchControl.vue';
import BlogTopicFilters from './BlogTopicFilters.vue';

defineProps({
  modelValue: { type: String, default: '' },
  sortBy: { type: String, default: 'date' },
  sortByDate: { type: String, default: 'Date' },
  sortByTitle: { type: String, default: 'Title' },
  sortByCategory: { type: String, default: 'Category' },
  posts: { type: Array, default: () => [] },
  categories: { type: Array, default: () => [] },
  topicCounts: { type: Map, default: () => new Map() },
  selectedCategory: { type: String, default: '' },
  loading: { type: Boolean, default: false },
  error: { type: String, default: '' },
});

const emit = defineEmits([
  'update:modelValue',
  'update:sortBy',
  'select-category',
  'select-article',
  'submit-search',
  'reset-filters',
  'clear-filters',
]);

const isTopicMenuOpen = ref(false);
</script>

<template>
  <div class="blog-toolbar" role="group" aria-label="Filter articles">
    <BlogSearchControl
      :model-value="modelValue"
      :posts="posts"
      :categories="categories"
      :topic-counts="topicCounts"
      :all-post-count="posts.length"
      :selected-category="selectedCategory"
      :loading="loading"
      :error="error"
      @update:model-value="emit('update:modelValue', $event)"
      @select-topic="emit('select-category', $event)"
      @select-article="emit('select-article', $event)"
      @submit-search="emit('submit-search')"
      @open="isTopicMenuOpen = false"
    />

    <label class="blog-sort">
      <span class="blog-sort__label" aria-hidden="true">Sort</span>
      <select
        :value="sortBy"
        aria-label="Sort articles"
        @change="emit('update:sortBy', $event.target.value)"
      >
        <option value="date">{{ sortByDate }}</option>
        <option value="title">{{ sortByTitle }}</option>
        <option value="category">{{ sortByCategory }}</option>
      </select>
    </label>

    <span class="blog-toolbar__divider" aria-hidden="true"></span>

    <BlogTopicFilters
      :categories="categories"
      :total-post-count="posts.length"
      :topic-counts="topicCounts"
      :selected-category="selectedCategory"
      :search-query="modelValue"
      :is-topic-menu-open="isTopicMenuOpen"
      @update:is-topic-menu-open="isTopicMenuOpen = $event"
      @select-category="emit('select-category', $event)"
      @reset="emit('reset-filters')"
      @clear-filters="emit('clear-filters')"
    />
  </div>
</template>
