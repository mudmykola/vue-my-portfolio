<script setup>
import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  watch,
} from 'vue';
import { ChevronDown, RotateLeft, Tags } from '@/utils/icons.js';
import { topicPostCount } from '@/utils/blogSearch.js';
import { topicToneClass } from '@/utils/blogPresentation.js';
import BlogTopicMenu from './BlogTopicMenu.vue';

const props = defineProps({
  categories: { type: Array, default: () => [] },
  totalPostCount: { type: Number, default: 0 },
  topicCounts: { type: Map, default: () => new Map() },
  selectedCategory: { type: String, default: '' },
  searchQuery: { type: String, default: '' },
  isTopicMenuOpen: { type: Boolean, default: false },
});

const emit = defineEmits([
  'select-category',
  'reset',
  'clear-filters',
  'update:isTopicMenuOpen',
]);

const topicFilterRow = ref(null);
const topicOverflowButton = ref(null);
const topicMeasureRow = ref(null);
const topicMenu = ref(null);
const topicSearchQuery = ref('');
const visibleTopicCount = ref(3);
const isMobileSheet = ref(false);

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

const openMenu = () => emit('update:isTopicMenuOpen', true);

const closeMenu = (restoreFocus = false) => {
  emit('update:isTopicMenuOpen', false);
  topicSearchQuery.value = '';
  if (restoreFocus) nextTick(() => topicOverflowButton.value?.focus());
};

const handleOutsidePointer = (event) => {
  if (event.target.closest?.('.blog-topic-sheet')) return;
  if (!topicFilterRow.value?.contains(event.target)) closeMenu();
};

const handleEscape = () => closeMenu(true);
const selectCategory = (category) => {
  emit('select-category', category);
  closeMenu(true);
};
const clearFilters = () => {
  emit('clear-filters');
  closeMenu(true);
};

let previousBodyOverflow = '';
let previousDocumentOverflow = '';
let hasBodyScrollLock = false;
const syncBodyScrollLock = () => {
  const shouldLock = props.isTopicMenuOpen && isMobileSheet.value;
  if (shouldLock && !hasBodyScrollLock) {
    previousBodyOverflow = document.body.style.overflow;
    previousDocumentOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    hasBodyScrollLock = true;
    return;
  }

  if (!shouldLock && hasBodyScrollLock) {
    document.body.style.overflow = previousBodyOverflow;
    document.documentElement.style.overflow = previousDocumentOverflow;
    hasBodyScrollLock = false;
  }
};

const updateViewportMode = () => {
  isMobileSheet.value = window.matchMedia('(max-width: 640px)').matches;
  syncBodyScrollLock();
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
  async (isOpen) => {
    if (!isOpen) topicSearchQuery.value = '';
    syncBodyScrollLock();
    if (isOpen) {
      await nextTick();
      topicMenu.value?.focusSearch();
    }
  }
);

onMounted(() => {
  isMounted = true;
  if (typeof ResizeObserver !== 'undefined' && topicFilterRow.value) {
    topicResizeObserver = new ResizeObserver(measureVisibleTopicCount);
    topicResizeObserver.observe(topicFilterRow.value);
  }
  measureVisibleTopicCount();
  updateViewportMode();
  window.addEventListener('resize', updateViewportMode, { passive: true });
  document.addEventListener('pointerdown', handleOutsidePointer);
});

onBeforeUnmount(() => {
  topicResizeObserver?.disconnect();
  window.removeEventListener('resize', updateViewportMode);
  document.removeEventListener('pointerdown', handleOutsidePointer);
  if (hasBodyScrollLock) {
    document.body.style.overflow = previousBodyOverflow;
    document.documentElement.style.overflow = previousDocumentOverflow;
    hasBodyScrollLock = false;
  }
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
      :aria-label="
        selectedCategory
          ? `Filter topics, selected ${selectedCategory}`
          : `Show all ${topicCount} topics`
      "
      :aria-haspopup="isMobileSheet ? 'dialog' : undefined"
      aria-controls="blog-topic-menu"
      @click="isTopicMenuOpen ? closeMenu() : openMenu()"
    >
      <AppIcon
        class="blog-category__topic-icon"
        :icon="Tags"
        aria-hidden="true"
      />
      <span class="blog-category__topic-label">All topics</span>
      <span class="blog-category__topic-current">
        {{ selectedCategory || 'All topics' }}
      </span>
      <span class="blog-category__topic-count">
        {{
          selectedCategory ? topicPostCountFor(selectedCategory) : topicCount
        }}
      </span>
      <AppIcon
        class="blog-category__chevron"
        :class="{ 'blog-category__chevron--open': isTopicMenuOpen }"
        :icon="ChevronDown"
        aria-hidden="true"
      />
    </button>

    <BlogTopicMenu
      v-if="isTopicMenuOpen && !isMobileSheet"
      ref="topicMenu"
      :categories="popularCategories"
      :topic-count="topicCount"
      :total-post-count="totalPostCount"
      :topic-counts="topicCounts"
      :selected-category="selectedCategory"
      :search-query="topicSearchQuery"
      :topic-tone-class="topicToneClass"
      @update:search-query="topicSearchQuery = $event"
      @select="selectCategory"
      @escape="handleEscape"
    />

    <Teleport to="body">
      <Transition name="blog-topic-sheet">
        <div
          v-if="isTopicMenuOpen && isMobileSheet"
          class="blog-topic-sheet"
          @click.self="closeMenu(true)"
        >
          <button
            type="button"
            class="blog-topic-sheet__backdrop"
            aria-label="Close topic filters"
            @click="closeMenu(true)"
          />
          <BlogTopicMenu
            ref="topicMenu"
            :categories="popularCategories"
            :topic-count="topicCount"
            :total-post-count="totalPostCount"
            :topic-counts="topicCounts"
            :selected-category="selectedCategory"
            :search-query="topicSearchQuery"
            :topic-tone-class="topicToneClass"
            :mobile="true"
            :has-active-filters="Boolean(selectedCategory || searchQuery)"
            @update:search-query="topicSearchQuery = $event"
            @select="selectCategory"
            @escape="handleEscape"
            @close="closeMenu(true)"
            @clear-filters="clearFilters"
          />
        </div>
      </Transition>
    </Teleport>

    <button
      v-if="selectedCategory || searchQuery"
      type="button"
      class="blog-category blog-category--reset"
      @click="
        closeMenu();
        emit('reset');
      "
    >
      <AppIcon :icon="RotateLeft" aria-hidden="true" />
      Reset
    </button>
  </nav>
</template>
