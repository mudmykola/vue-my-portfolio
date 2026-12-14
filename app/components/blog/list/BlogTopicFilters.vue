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
  topicCounts: { type: Map, default: () => new Map() },
  allPostCount: { type: Number, default: 0 },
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
const isMobileViewport = ref(false);
const visibleTopicCount = ref(3);
let viewportMediaQuery;
let previousBodyOverflow = '';
let previousDocumentOverflow = '';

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
  if (props.isTopicMenuOpen) return;
  if (isMobileViewport.value) lockPageScroll();
  emit('update:isTopicMenuOpen', true);
  await nextTick();
  topicMenu.value?.focusSearch();
};

const lockPageScroll = () => {
  previousBodyOverflow = document.body.style.overflow;
  previousDocumentOverflow = document.documentElement.style.overflow;
  document.body.style.overflow = 'hidden';
  document.documentElement.style.overflow = 'hidden';
};

const restorePageScroll = () => {
  document.body.style.overflow = previousBodyOverflow;
  document.documentElement.style.overflow = previousDocumentOverflow;
};

const closeMenu = async (restoreFocus = false) => {
  if (!props.isTopicMenuOpen) return;
  emit('update:isTopicMenuOpen', false);
  topicSearchQuery.value = '';
  if (isMobileViewport.value) restorePageScroll();
  if (restoreFocus) {
    await nextTick();
    topicOverflowButton.value?.focus();
  }
};

const handleOutsidePointer = (event) => {
  if (
    isMobileViewport.value ||
    topicFilterRow.value?.contains(event.target) ||
    topicMenu.value?.$el?.contains(event.target)
  ) {
    return;
  }
  closeMenu();
};

const handleEscape = () => closeMenu(true);
const selectCategory = (category) => {
  emit('select-category', category);
  closeMenu(true);
};

const handleReset = () => {
  emit('reset');
  closeMenu(true);
};

const trapMenuFocus = (event) => {
  if (event.key !== 'Tab' || !isMobileViewport.value || !topicMenu.value?.$el)
    return;

  const focusable = [
    ...topicMenu.value.$el.querySelectorAll(
      'button:not([disabled]), input:not([disabled])'
    ),
  ].filter((element) => element.getClientRects().length);
  const first = focusable[0];
  const last = focusable.at(-1);
  if (!first || !last) return;

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
};

const closeMenuOnDesktop = (event) => {
  isMobileViewport.value = !event.matches;
  if (props.isTopicMenuOpen) {
    if (event.matches) {
      restorePageScroll();
      emit('update:isTopicMenuOpen', false);
    } else {
      lockPageScroll();
    }
  }
  measureVisibleTopicCount();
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
    if (!isOpen) {
      topicSearchQuery.value = '';
      if (isMobileViewport.value) restorePageScroll();
    }
  }
);

onMounted(() => {
  isMounted = true;
  viewportMediaQuery = window.matchMedia('(min-width: 641px)');
  isMobileViewport.value = !viewportMediaQuery.matches;
  viewportMediaQuery.addEventListener('change', closeMenuOnDesktop);
  if (typeof ResizeObserver !== 'undefined' && topicFilterRow.value) {
    topicResizeObserver = new ResizeObserver(measureVisibleTopicCount);
    topicResizeObserver.observe(topicFilterRow.value);
  }
  measureVisibleTopicCount();
  document.addEventListener('pointerdown', handleOutsidePointer);
  document.addEventListener('keydown', trapMenuFocus);
});

onBeforeUnmount(() => {
  topicResizeObserver?.disconnect();
  document.removeEventListener('pointerdown', handleOutsidePointer);
  document.removeEventListener('keydown', trapMenuFocus);
  viewportMediaQuery?.removeEventListener('change', closeMenuOnDesktop);
  if (props.isTopicMenuOpen && isMobileViewport.value) restorePageScroll();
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
      :aria-haspopup="isMobileViewport ? 'dialog' : undefined"
      aria-controls="blog-topic-menu"
      :class="{ 'blog-category--overflow-active': selectedCategory }"
      @click="isTopicMenuOpen ? closeMenu() : openMenu()"
    >
      <AppIcon :icon="Tags" aria-hidden="true" />
      <span class="blog-category--overflow__label">
        {{ selectedCategory || 'All topics' }}
      </span>
      <span class="blog-category--overflow__desktop-label">
        All topics · {{ topicCount }}
      </span>
      <span class="blog-category--overflow__count">{{ topicCount }}</span>
      <AppIcon
        class="blog-category__chevron"
        :class="{ 'blog-category__chevron--open': isTopicMenuOpen }"
        :icon="ChevronDown"
        aria-hidden="true"
      />
    </button>

    <BlogTopicMenu
      v-if="isTopicMenuOpen && !isMobileViewport"
      ref="topicMenu"
      :categories="popularCategories"
      :topic-count="topicCount"
      :topic-counts="topicCounts"
      :all-post-count="allPostCount"
      :has-active-filters="Boolean(selectedCategory || searchQuery)"
      :selected-category="selectedCategory"
      :search-query="topicSearchQuery"
      :topic-tone-class="topicToneClass"
      @update:search-query="topicSearchQuery = $event"
      @select="selectCategory"
      @reset="handleReset"
      @escape="handleEscape"
    />

    <Teleport to="body">
      <Transition name="blog-topic-sheet">
        <div
          v-if="isTopicMenuOpen && isMobileViewport"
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
            :topic-counts="topicCounts"
            :all-post-count="allPostCount"
            :has-active-filters="Boolean(selectedCategory || searchQuery)"
            :selected-category="selectedCategory"
            :search-query="topicSearchQuery"
            :topic-tone-class="topicToneClass"
            :is-modal="true"
            @update:search-query="topicSearchQuery = $event"
            @select="selectCategory"
            @reset="handleReset"
            @close="closeMenu(true)"
            @escape="handleEscape"
          />
        </div>
      </Transition>
    </Teleport>

    <button
      v-if="selectedCategory || searchQuery"
      type="button"
      class="blog-category blog-category--reset"
      @click="handleReset"
    >
      <AppIcon :icon="RotateLeft" aria-hidden="true" />
      Reset
    </button>
  </nav>
</template>
