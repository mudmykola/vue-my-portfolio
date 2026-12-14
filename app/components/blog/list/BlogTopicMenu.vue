<script setup>
import { computed, ref } from 'vue';
import { MagnifyingGlass, Xmark } from '@/utils/icons.js';
import { topicPostCount } from '@/utils/blogSearch.js';

const props = defineProps({
  categories: { type: Array, default: () => [] },
  topicCounts: { type: Map, default: () => new Map() },
  selectedCategory: { type: String, default: '' },
  searchQuery: { type: String, default: '' },
  topicCount: { type: Number, default: 0 },
  allPostCount: { type: Number, default: 0 },
  hasActiveFilters: { type: Boolean, default: false },
  topicToneClass: { type: Function, required: true },
  isModal: { type: Boolean, default: false },
});

const emit = defineEmits([
  'select',
  'reset',
  'escape',
  'close',
  'update:search-query',
]);
const topicSearchInput = ref(null);
const focusSearch = () => topicSearchInput.value?.focus();
defineExpose({ focusSearch });

const filteredCategories = computed(() => {
  const query = props.searchQuery.trim().toLocaleLowerCase();
  return props.categories.filter((category) =>
    category.toLocaleLowerCase().includes(query)
  );
});
</script>

<template>
  <section
    id="blog-topic-menu"
    class="blog-topic-menu"
    :role="isModal ? 'dialog' : undefined"
    :aria-modal="isModal ? 'true' : undefined"
    :aria-labelledby="isModal ? 'blog-topic-menu-title' : undefined"
    :aria-label="isModal ? undefined : 'All article topics'"
    @keydown.esc.stop.prevent="emit('escape')"
  >
    <header class="blog-topic-menu__header">
      <div>
        <span v-if="isModal" class="blog-topic-menu__eyebrow">BLOG FILTER</span>
        <h2 id="blog-topic-menu-title">All topics</h2>
      </div>
      <span class="blog-topic-menu__count">
        {{ String(topicCount).padStart(2, '0') }}
      </span>
      <button
        v-if="isModal"
        type="button"
        class="blog-topic-menu__close"
        aria-label="Close topic filters"
        @click="emit('close')"
      >
        <AppIcon :icon="Xmark" aria-hidden="true" />
      </button>
    </header>

    <label class="blog-topic-search">
      <AppIcon :icon="MagnifyingGlass" aria-hidden="true" />
      <span class="sr-only">Search topics</span>
      <input
        ref="topicSearchInput"
        :value="searchQuery"
        type="search"
        placeholder="Search topics"
        autocomplete="off"
        @input="emit('update:search-query', $event.target.value)"
      />
    </label>

    <div class="blog-topic-options" role="group" aria-label="Topics">
      <button
        v-if="isModal"
        type="button"
        class="blog-topic-option blog-topic-option--all"
        :class="{ 'blog-topic-option--active': !selectedCategory }"
        :aria-pressed="!selectedCategory"
        @click="emit('select', '')"
      >
        <span>All topics</span>
        <span class="blog-topic-option__count">{{ allPostCount }}</span>
      </button>
      <button
        v-for="category in filteredCategories"
        :key="category"
        type="button"
        class="blog-topic-option"
        :class="{
          [topicToneClass(category)]: true,
          'blog-topic-option--active': selectedCategory === category,
        }"
        :aria-pressed="selectedCategory === category"
        @click="emit('select', category)"
      >
        <span>{{ category }}</span>
        <span class="blog-topic-option__count">
          {{ topicPostCount(category, topicCounts) }}
        </span>
      </button>
      <p
        v-if="!filteredCategories.length"
        class="blog-topic-menu__empty"
        role="status"
      >
        No topics match this search.
      </p>
    </div>

    <footer v-if="isModal" class="blog-topic-menu__footer">
      <button
        type="button"
        class="blog-topic-menu__reset"
        :disabled="!hasActiveFilters"
        @click="emit('reset')"
      >
        <AppIcon :icon="Xmark" aria-hidden="true" />
        Clear filters
      </button>
      <span>{{ topicCount }} topics</span>
    </footer>
  </section>
</template>
