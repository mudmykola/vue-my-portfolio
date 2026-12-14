<script setup>
import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  watch,
} from 'vue';
import PortfolioProjectModal from './PortfolioProjectModal.vue';
import AppPagination from '../shared/AppPagination.vue';
import { Check, ChevronDown, Tags, Xmark } from '@/utils/icons.js';

const props = defineProps({
  projects: {
    type: Array,
    default: () => [],
  },
  loading: {
    type: Boolean,
    default: false,
  },
  error: {
    type: String,
    default: '',
  },
  imageBase: {
    type: String,
    default: '',
  },
});

const activeFilter = ref('All');
const currentPage = ref(1);
const pageSize = 6;
const projectModal = ref(null);
const mobileFilterTrigger = ref(null);
const mobileFilterSheet = ref(null);
const mobileFilterCloseButton = ref(null);
const isMobileFilterOpen = ref(false);
let previousBodyOverflow = '';
let previousDocumentOverflow = '';
let desktopMediaQuery = null;

const filters = computed(() => [
  'All',
  ...new Set(props.projects.map((project) => project.category)),
]);

const filteredProjects = computed(() => {
  if (activeFilter.value === 'All') return props.projects;
  return props.projects.filter(
    (project) => project.category === activeFilter.value
  );
});

const filterOptions = computed(() =>
  filters.value.map((filter) => ({
    label: filter,
    count:
      filter === 'All'
        ? props.projects.length
        : props.projects.filter((project) => project.category === filter)
            .length,
  }))
);

const totalPages = computed(() =>
  Math.ceil(filteredProjects.value.length / pageSize)
);
const pageProjects = computed(() => {
  const start = (currentPage.value - 1) * pageSize;
  return filteredProjects.value.slice(start, start + pageSize);
});

const selectFilter = (filter) => {
  activeFilter.value = filter;
  currentPage.value = 1;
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

const openMobileFilter = async () => {
  if (isMobileFilterOpen.value) return;

  lockPageScroll();
  isMobileFilterOpen.value = true;
  await nextTick();
  mobileFilterCloseButton.value?.focus();
};

const closeMobileFilter = async (restoreFocus = true) => {
  if (!isMobileFilterOpen.value) return;

  isMobileFilterOpen.value = false;
  restorePageScroll();
  if (!restoreFocus) return;

  await nextTick();
  mobileFilterTrigger.value?.focus();
};

const selectMobileFilter = async (filter) => {
  selectFilter(filter);
  await closeMobileFilter();
};

const trapMobileFilterFocus = (event) => {
  if (event.key !== 'Tab' || !mobileFilterSheet.value) return;

  const focusable = [
    ...mobileFilterSheet.value.querySelectorAll(
      'button:not([disabled]), [tabindex]:not([tabindex="-1"])'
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

const closeMobileFilterOnDesktop = (event) => {
  if (event.matches && isMobileFilterOpen.value) closeMobileFilter(false);
};

onMounted(() => {
  desktopMediaQuery = window.matchMedia('(min-width: 641px)');
  desktopMediaQuery.addEventListener('change', closeMobileFilterOnDesktop);
});

onBeforeUnmount(() => {
  desktopMediaQuery?.removeEventListener('change', closeMobileFilterOnDesktop);
  if (isMobileFilterOpen.value) restorePageScroll();
});

watch(totalPages, (pages) => {
  if (currentPage.value > pages) currentPage.value = Math.max(1, pages);
});

const imageUrl = (path) => {
  if (!path) return '';
  if (typeof path === 'string' && /^https?:\/\//.test(path))
    return encodeURI(path);

  const normalizedPath = String(path).trim();
  if (normalizedPath.startsWith('/')) {
    return encodeURI(normalizedPath);
  }

  return encodeURI(`${props.imageBase}${normalizedPath}`);
};

const imageFromSet = (imageEntry) => {
  if (typeof imageEntry === 'string') return imageUrl(imageEntry);
  if (imageEntry && typeof imageEntry === 'object') {
    return imageUrl(imageEntry.image || imageEntry.src || '');
  }

  return '';
};

const cardImageUrl = (imageEntry, width = 1200) => {
  const source = imageFromSet(imageEntry);
  if (!source) return '';

  try {
    const url = new URL(source);
    if (url.hostname === 'cdn.shopify.com') {
      url.searchParams.set('width', String(width));
      return url.toString();
    }
  } catch {
    // Local and relative assets keep their original URL.
  }

  return source;
};

const cardImageSrcset = (imageEntry) => {
  const source = imageFromSet(imageEntry);
  if (!source) return '';

  try {
    const url = new URL(source);
    if (url.hostname !== 'cdn.shopify.com') return '';

    return [480, 768, 1200]
      .map((width) => {
        const candidate = new URL(url);
        candidate.searchParams.set('width', String(width));
        return `${candidate.toString()} ${width}w`;
      })
      .join(', ');
  } catch {
    return '';
  }
};

const projectDomain = (link) => {
  if (!link) return '';

  const value = String(link).trim();
  try {
    const normalized = /^https?:\/\//i.test(value) ? value : `https://${value}`;
    return new URL(normalized).hostname.replace(/^www\./i, '');
  } catch {
    return '';
  }
};

const technologyTags = (project) => {
  const technology = project?.technology;
  const values = Array.isArray(technology)
    ? technology
    : String(technology || '').split(',');

  return values.map((tag) => String(tag).trim()).filter(Boolean);
};

const visibleTechnologyTags = (project) => technologyTags(project).slice(0, 3);
const remainingTechnologyCount = (project) =>
  Math.max(technologyTags(project).length - 3, 0);

const showModal = (project, event) => {
  projectModal.value?.open(project, event);
};
</script>

<template>
  <section
    class="portfolio-list home-section section-selected-work"
    data-scroll-scene
    :aria-busy="loading"
  >
    <div v-if="loading" class="portfolio-loading">
      <div
        class="portfolio-loading__status"
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        <span class="portfolio-loading__spinner" aria-hidden="true" />
        <span class="portfolio-loading__copy">
          <strong>Loading selected work</strong>
          <span>Fetching project details</span>
        </span>
        <span class="portfolio-loading__meta" aria-hidden="true"
          >PORTFOLIO / SYNC</span
        >
      </div>

      <div class="portfolio-loading__toolbar" aria-hidden="true">
        <div class="portfolio-loading__filters">
          <span
            v-for="filter in 4"
            :key="filter"
            class="portfolio-loading__filter"
            :class="`portfolio-loading__filter--${filter}`"
          />
        </div>
        <span class="portfolio-loading__count" />
      </div>

      <div class="portfolio-loading__grid" aria-hidden="true">
        <article v-for="card in 6" :key="card" class="portfolio-loading__card">
          <div class="portfolio-loading__preview">
            <div class="portfolio-loading__chrome">
              <span v-for="dot in 3" :key="dot" />
            </div>
            <div class="portfolio-loading__screen">
              <span />
              <span />
            </div>
          </div>
          <div class="portfolio-loading__body">
            <div class="portfolio-loading__heading">
              <span />
              <span />
            </div>
            <span class="portfolio-loading__description" />
            <div class="portfolio-loading__tags">
              <span v-for="tag in 3" :key="tag" />
            </div>
          </div>
        </article>
      </div>
    </div>
    <p v-else-if="error" class="portfolio-state" role="alert">{{ error }}</p>

    <template v-else>
      <div class="portfolio-toolbar">
        <div class="portfolio-filter" role="group" aria-label="Filter projects">
          <button
            v-for="filter in filters"
            :key="filter"
            type="button"
            class="app-btn app-btn--sm"
            :class="
              activeFilter === filter ? 'app-btn--primary' : 'app-btn--ghost'
            "
            :aria-pressed="activeFilter === filter"
            @click="selectFilter(filter)"
          >
            {{ filter }}
          </button>
        </div>
        <button
          ref="mobileFilterTrigger"
          class="portfolio-filter-trigger"
          type="button"
          aria-haspopup="dialog"
          :aria-expanded="isMobileFilterOpen"
          :aria-controls="
            isMobileFilterOpen ? 'portfolio-filter-sheet' : undefined
          "
          :aria-label="`Filter projects: ${activeFilter}`"
          @click="openMobileFilter"
        >
          <AppIcon :icon="Tags" aria-hidden="true" />
          <span class="portfolio-filter-trigger__label">Filter</span>
          <span class="portfolio-filter-trigger__value">{{
            activeFilter
          }}</span>
          <AppIcon :icon="ChevronDown" aria-hidden="true" />
        </button>
        <span class="portfolio-toolbar__count" aria-live="polite">
          {{ filteredProjects.length }}
          {{ filteredProjects.length === 1 ? 'project' : 'projects' }}
        </span>
      </div>

      <p v-if="!filteredProjects.length" class="portfolio-state" role="status">
        No projects are available right now.
      </p>

      <div v-if="pageProjects.length" class="portfolio-grid">
        <article
          v-for="(project, index) in pageProjects"
          :key="project.id"
          class="portfolio-card"
          role="button"
          tabindex="0"
          aria-haspopup="dialog"
          :aria-label="`View case study: ${project.name}`"
          @click="showModal(project, $event)"
          @keydown.enter.prevent="showModal(project, $event)"
          @keydown.space.prevent="showModal(project, $event)"
        >
          <div class="portfolio-card__media">
            <span
              v-if="project.category"
              class="portfolio-card__category"
              aria-label="Project type"
            >
              {{ project.category }}
            </span>
            <div class="portfolio-preview-window">
              <div class="portfolio-preview-window__chrome" aria-hidden="true">
                <span />
                <span />
                <span />
                <span
                  v-if="projectDomain(project.link)"
                  class="portfolio-preview-window__domain"
                >
                  {{ projectDomain(project.link) }}
                </span>
              </div>
              <img
                v-if="imageFromSet(project.image)"
                class="portfolio-preview-window__image"
                :src="cardImageUrl(project.image)"
                :srcset="cardImageSrcset(project.image) || undefined"
                sizes="(max-width: 768px) calc(100vw - 2rem), (max-width: 1100px) calc((100vw - 4rem) / 2), calc((100vw - 8rem) / 3)"
                :alt="project.imageAlt || project.name"
                :loading="index === 0 ? 'eager' : 'lazy'"
                :fetchpriority="index === 0 ? 'high' : 'auto'"
                decoding="async"
              />
              <div
                v-else
                class="portfolio-preview-window__empty"
                aria-hidden="true"
              >
                Preview unavailable
              </div>
            </div>
          </div>

          <div class="portfolio-card__body">
            <h2 class="portfolio-card__title">{{ project.name }}</h2>
            <span class="portfolio-card__cta" aria-hidden="true"> + </span>
            <p class="portfolio-card__desc">{{ project.description }}</p>
            <div
              v-if="technologyTags(project).length"
              class="portfolio-card__technologies"
            >
              <span
                v-for="tag in visibleTechnologyTags(project)"
                :key="tag"
                class="portfolio-card__technology"
              >
                {{ tag }}
              </span>
              <span
                v-if="remainingTechnologyCount(project)"
                class="portfolio-card__technology portfolio-card__technology--more"
              >
                +{{ remainingTechnologyCount(project) }}
              </span>
            </div>
          </div>
        </article>
      </div>

      <AppPagination
        v-if="totalPages > 1"
        v-model:current-page="currentPage"
        :total-pages="totalPages"
        mode="numbered"
        label="Portfolio pagination"
      />
    </template>

    <PortfolioProjectModal ref="projectModal" :image-base="imageBase" />

    <Teleport to="body">
      <Transition name="portfolio-filter-sheet">
        <div
          v-if="isMobileFilterOpen"
          class="portfolio-filter-sheet"
          @click.self="closeMobileFilter"
        >
          <div
            class="portfolio-filter-sheet__backdrop"
            aria-hidden="true"
            @click="closeMobileFilter"
          />
          <section
            id="portfolio-filter-sheet"
            ref="mobileFilterSheet"
            class="portfolio-filter-sheet__panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="portfolio-filter-sheet-title"
            tabindex="-1"
            @keydown.esc.stop.prevent="closeMobileFilter"
            @keydown.tab="trapMobileFilterFocus"
          >
            <div class="portfolio-filter-sheet__header">
              <div>
                <p class="portfolio-filter-sheet__eyebrow">PROJECT TYPE</p>
                <h2 id="portfolio-filter-sheet-title">Filter projects</h2>
              </div>
              <button
                ref="mobileFilterCloseButton"
                class="portfolio-filter-sheet__close"
                type="button"
                aria-label="Close project filters"
                @click="closeMobileFilter"
              >
                <AppIcon :icon="Xmark" aria-hidden="true" />
              </button>
            </div>

            <div
              class="portfolio-filter-sheet__options"
              role="group"
              aria-label="Project categories"
            >
              <button
                v-for="option in filterOptions"
                :key="option.label"
                class="portfolio-filter-sheet__option"
                :class="{
                  'portfolio-filter-sheet__option--active':
                    activeFilter === option.label,
                }"
                type="button"
                :aria-pressed="activeFilter === option.label"
                @click="selectMobileFilter(option.label)"
              >
                <span class="portfolio-filter-sheet__option-label">
                  {{ option.label }}
                </span>
                <span class="portfolio-filter-sheet__option-meta">
                  <span>{{ option.count }}</span>
                  <AppIcon
                    v-if="activeFilter === option.label"
                    :icon="Check"
                    aria-hidden="true"
                  />
                </span>
              </button>
            </div>
          </section>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>

<style lang="scss" scoped src="./style.scss"></style>
