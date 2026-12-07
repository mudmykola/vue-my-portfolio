<script setup>
import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  watch,
} from 'vue';
import {
  faChevronDown,
  faRotateLeft,
  faTags,
} from '@fortawesome/free-solid-svg-icons';
import { topicPostCount } from '@/utils/blogSearch.js';
import { topicToneClass } from '@/utils/blogPresentation.js';
import BlogTopicMenu from './BlogTopicMenu.vue';

const props = defineProps({
  categories: { type: Array, default: () => [] },
  topicCounts: { type: Map, default: () => new Map() },
  selectedCategory: { type: String, default: '' },
  searchQuery: { type: String, default: '' },
  isTopicMenuOpen: { type: Boolean, default: false },
});

const emit = defineEmits([
  'select-category',
  'reset',
  'update:isTopicMenuOpen',
]);

const topicFilterRow = ref(null);
const topicOverflowButton = ref(null);
const topicMeasureRow = ref(null);
const topicMenu = ref(null);
const topicSearchQuery = ref('');
const visibleTopicCount = ref(3);

const topicCount = computed(() => props.categories.length);
const topicPostCountFor = (topic) => topicPostCount(topic, props.topicCounts);
const popularCategories = computed(() =>
  [...props.categories].sort(
    (a, b) => topicPostCountFor(b) - topicPostCountFor(a) || a.localeCompare(b)
  )
);
const orderedCategories = computed(() => {
  if (!props.selectedCategory) return popularCategories.value;

  return [
    props.selectedCategory,
    ...popularCategories.value.filter(
      (category) => category !== props.selectedCategory
    ),
  ];
});
const visibleCategories = computed(() =>
  orderedCategories.value.slice(0, visibleTopicCount.value)
);

const measureVisibleTopicCount = async () => {
  await nextTick();

  const row = topicFilterRow.value;
  const measurementItems = topicMeasureRow.value?.children;
  if (!row || !measurementItems?.length) return;

  const fixedControls = [
    row.querySelector('.blog-category--all'),
    topicOverflowButton.value,
    row.querySelector('.blog-category--reset'),
  ].filter(Boolean);
  const rowStyle = getComputedStyle(row);
  const gap = Number.parseFloat(rowStyle.columnGap) || 0;
  let availableWidth =
    row.clientWidth -
    fixedControls.reduce(
      (total, control) => total + control.getBoundingClientRect().width,
      0
    ) -
    gap * Math.max(0, fixedControls.length - 1);
  let fittedCount = 0;

  for (const item of measurementItems) {
    const nextWidth = item.getBoundingClientRect().width + gap;
    if (nextWidth > availableWidth) break;
    availableWidth -= nextWidth;
    fittedCount += 1;
  }

  visibleTopicCount.value = window.matchMedia('(max-width: 640px)').matches
    ? Math.min(3, orderedCategories.value.length)
    : fittedCount;
};

const openMenu = async () => {
  emit('update:isTopicMenuOpen', true);
  await nextTick();
  topicMenu.value?.focusSearch();
};

const closeMenu = (restoreFocus = false) => {
  emit('update:isTopicMenuOpen', false);
  topicSearchQuery.value = '';
  if (restoreFocus) nextTick(() => topicOverflowButton.value?.focus());
};

const handleOutsidePointer = (event) => {
  if (!topicFilterRow.value?.contains(event.target)) closeMenu();
};

const handleEscape = () => closeMenu(true);
const selectCategory = (category) => {
  emit('select-category', category);
  closeMenu(true);
};

let topicResizeObserver;
let isMounted = false;

watch(
  [orderedCategories, () => props.selectedCategory, () => props.searchQuery],
  () => {
    if (isMounted) measureVisibleTopicCount();
  },
  { flush: 'post' }
);

watch(
  () => props.isTopicMenuOpen,
  (isOpen) => {
    if (!isOpen) topicSearchQuery.value = '';
  }
);

onMounted(() => {
  isMounted = true;
  if (typeof ResizeObserver !== 'undefined' && topicFilterRow.value) {
    topicResizeObserver = new ResizeObserver(measureVisibleTopicCount);
    topicResizeObserver.observe(topicFilterRow.value);
  }
  measureVisibleTopicCount();
  document.addEventListener('pointerdown', handleOutsidePointer);
});

onBeforeUnmount(() => {
  topicResizeObserver?.disconnect();
  document.removeEventListener('pointerdown', handleOutsidePointer);
});
</script>

<template>
  <nav
    ref="topicFilterRow"
    class="blog-categories"
    aria-label="Article topics"
    @keydown.esc="handleEscape"
  >
    <button
      type="button"
      class="blog-category blog-category--all"
      :class="{ 'blog-category--active': !selectedCategory }"
      :aria-pressed="!selectedCategory"
      @click="emit('select-category', '')"
    >
      <span class="blog-category__label">All</span>
    </button>

    <button
      v-for="category in visibleCategories"
      :key="category"
      type="button"
      class="blog-category"
      :class="[
        topicToneClass(category),
        { 'blog-category--active': selectedCategory === category },
      ]"
      :aria-pressed="selectedCategory === category"
      :title="category"
      @click="emit('select-category', category)"
    >
      <span class="blog-category__label">{{ category }}</span>
    </button>

    <div ref="topicMeasureRow" class="blog-topic-measure" aria-hidden="true">
      <span
        v-for="category in orderedCategories"
        :key="category"
        class="blog-category blog-topic-measure__item"
        :class="topicToneClass(category)"
      >
        <span class="blog-category__label">{{ category }}</span>
      </span>
    </div>

    <button
      ref="topicOverflowButton"
      type="button"
      class="blog-category blog-category--overflow"
      :aria-expanded="isTopicMenuOpen"
      :aria-label="`Show all ${topicCount} topics`"
      aria-controls="blog-topic-menu"
      @click="isTopicMenuOpen ? closeMenu() : openMenu()"
    >
      <font-awesome-icon :icon="faTags" aria-hidden="true" />
      <span>All topics · {{ topicCount }}</span>
      <font-awesome-icon
        class="blog-category__chevron"
        :class="{ 'blog-category__chevron--open': isTopicMenuOpen }"
        :icon="faChevronDown"
        aria-hidden="true"
      />
    </button>

    <BlogTopicMenu
      v-if="isTopicMenuOpen"
      ref="topicMenu"
      :categories="popularCategories"
      :topic-count="topicCount"
      :topic-counts="topicCounts"
      :selected-category="selectedCategory"
      :search-query="topicSearchQuery"
      :topic-tone-class="topicToneClass"
      @update:search-query="topicSearchQuery = $event"
      @select="selectCategory"
      @escape="handleEscape"
    />

    <button
      v-if="selectedCategory || searchQuery"
      type="button"
      class="blog-category blog-category--reset"
      @click="
        closeMenu();
        emit('reset');
      "
    >
      <font-awesome-icon :icon="faRotateLeft" aria-hidden="true" />
      Reset
    </button>
  </nav>
</template>
