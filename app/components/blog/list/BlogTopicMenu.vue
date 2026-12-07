<script setup>
import { computed, ref } from 'vue';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import { topicPostCount } from '@/utils/blogSearch.js';

const props = defineProps({
  categories: { type: Array, default: () => [] },
  topicCounts: { type: Map, default: () => new Map() },
  selectedCategory: { type: String, default: '' },
  searchQuery: { type: String, default: '' },
  topicCount: { type: Number, default: 0 },
  topicToneClass: { type: Function, required: true },
});

const emit = defineEmits(['select', 'escape', 'update:search-query']);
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
    aria-label="All article topics"
    @keydown.esc.stop.prevent="emit('escape')"
  >
    <header class="blog-topic-menu__header">
      <span>All topics</span>
      <span class="blog-topic-menu__count">
        {{ String(topicCount).padStart(2, '0') }}
      </span>
    </header>

    <label class="blog-topic-search">
      <font-awesome-icon :icon="faMagnifyingGlass" aria-hidden="true" />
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
  </section>
</template>
