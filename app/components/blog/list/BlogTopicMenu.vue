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
  totalPostCount: { type: Number, default: 0 },
  hasActiveFilters: { type: Boolean, default: false },
  topicToneClass: { type: Function, required: true },
  mobile: { type: Boolean, default: false },
});

const emit = defineEmits([
  'select',
  'escape',
  'close',
  'clear-filters',
  'update:search-query',
]);
const menuRoot = ref(null);
const topicSearchInput = ref(null);
const focusSearch = () => topicSearchInput.value?.focus();
defineExpose({ focusSearch });

const trapFocus = (event) => {
  if (!props.mobile || event.key !== 'Tab') return;

  const focusable = menuRoot.value?.querySelectorAll(
    'button:not([disabled]), input:not([disabled])'
  );
  if (!focusable?.length) return;

  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
};

const filteredCategories = computed(() => {
  const query = props.searchQuery.trim().toLocaleLowerCase();
  return props.categories.filter((category) =>
    category.toLocaleLowerCase().includes(query)
  );
});
</script>

<template>
  <section
    ref="menuRoot"
    id="blog-topic-menu"
    class="blog-topic-menu"
    :role="mobile ? 'dialog' : undefined"
    :aria-modal="mobile ? 'true' : undefined"
    aria-labelledby="blog-topic-menu-title"
    aria-label="All article topics"
    @keydown.esc.stop.prevent="emit('escape')"
    @keydown="trapFocus"
  >
    <header class="blog-topic-menu__header">
      <div class="blog-topic-menu__heading">
        <span id="blog-topic-menu-title">All topics</span>
        <span class="blog-topic-menu__count">
          {{ String(topicCount).padStart(2, '0') }}
        </span>
      </div>
      <button
        v-if="mobile"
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
        type="button"
        class="blog-topic-option blog-topic-option--all"
        :class="{ 'blog-topic-option--active': !selectedCategory }"
        :aria-pressed="!selectedCategory"
        @click="emit('select', '')"
      >
        <span>All topics</span>
        <span class="blog-topic-option__count">{{ totalPostCount }}</span>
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
    <button
      v-if="mobile && hasActiveFilters"
      type="button"
      class="blog-topic-menu__clear"
      @click="emit('clear-filters')"
    >
      Clear filters
    </button>
  </section>
</template>
