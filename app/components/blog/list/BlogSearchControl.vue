<script setup>
import { computed } from 'vue';
import { MagnifyingGlass } from '@/utils/icons.js';
import { useBlogSearch } from '@/composables/blog/useBlogSearch.js';
import BlogSearchSuggestions from './BlogSearchSuggestions.vue';

const props = defineProps({
  modelValue: { type: String, default: '' },
  posts: { type: Array, default: () => [] },
  categories: { type: Array, default: () => [] },
  topicCounts: { type: Map, default: () => new Map() },
  selectedCategory: { type: String, default: '' },
  loading: { type: Boolean, default: false },
  error: { type: String, default: '' },
});

const emit = defineEmits([
  'update:modelValue',
  'select-topic',
  'select-article',
  'submit-search',
  'open',
]);

const searchQuery = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
});

const {
  root: searchRoot,
  input: searchInput,
  isOpen,
  activeIndex,
  groups,
  activeSuggestionId,
  open: openSearch,
  select: selectSuggestion,
  handleKeydown,
  handleFocusout,
} = useBlogSearch({
  posts: computed(() => props.posts),
  categories: computed(() => props.categories),
  topicCounts: computed(() => props.topicCounts),
  searchQuery,
  loading: computed(() => props.loading),
  error: computed(() => props.error),
  onSelectTopic: (topic) => emit('select-topic', topic),
  onSelectArticle: (post) => emit('select-article', post),
  onSubmitSearch: () => emit('submit-search'),
  onOpenSearch: () => emit('open'),
});
</script>

<template>
  <div ref="searchRoot" class="blog-search-control" @focusout="handleFocusout">
    <label class="blog-search">
      <AppIcon :icon="MagnifyingGlass" aria-hidden="true" />
      <span class="sr-only">Search articles and topics</span>
      <input
        ref="searchInput"
        v-model="searchQuery"
        type="search"
        role="combobox"
        aria-autocomplete="list"
        aria-haspopup="listbox"
        :aria-controls="
          isOpen && groups.length ? 'blog-search-suggestions' : undefined
        "
        :aria-expanded="isOpen && groups.length > 0"
        :aria-activedescendant="activeSuggestionId"
        placeholder="Search articles, topics, authors…"
        autocomplete="off"
        @focus="openSearch"
        @keydown="handleKeydown"
      />
    </label>

    <BlogSearchSuggestions
      v-if="isOpen && groups.length"
      :groups="groups"
      :active-index="activeIndex"
      :selected-category="selectedCategory"
      @select="selectSuggestion"
      @activate="activeIndex = $event"
    />
  </div>
</template>
