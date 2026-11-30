<script setup>
import {
  faArrowRight,
  faMagnifyingGlass,
  faNewspaper,
  faTags,
} from '@fortawesome/free-solid-svg-icons';

defineProps({
  groups: { type: Array, default: () => [] },
  activeIndex: { type: Number, default: -1 },
  selectedCategory: { type: String, default: '' },
});

const emit = defineEmits(['select', 'activate']);
</script>

<template>
  <Transition name="blog-search-popover">
    <div
      v-if="groups.length"
      id="blog-search-suggestions"
      class="blog-search-suggestions"
      role="listbox"
      aria-label="Search suggestions"
    >
      <div class="blog-search-suggestions__header">
        <span>Suggestions</span>
        <span class="blog-search-suggestions__hint" aria-hidden="true">
          ↑ ↓ <span>navigate</span><kbd>ENTER</kbd>
        </span>
      </div>

      <section
        v-for="group in groups"
        :key="group.label"
        class="blog-search-suggestions__group"
        role="group"
        :aria-label="group.label"
      >
        <p class="blog-search-suggestions__label">{{ group.label }}</p>
        <button
          v-for="option in group.options"
          :id="option.optionId"
          :key="option.id"
          type="button"
          class="blog-search-suggestion"
          :class="{
            'blog-search-suggestion--active': activeIndex === option.index,
            'blog-search-suggestion--selected':
              option.type === 'topic' && selectedCategory === option.value,
            'blog-search-suggestion--action': option.type === 'search',
          }"
          role="option"
          :aria-selected="activeIndex === option.index"
          tabindex="-1"
          @mouseenter="emit('activate', option.index)"
          @mousedown.prevent
          @click="emit('select', option)"
        >
          <span class="blog-search-suggestion__icon" aria-hidden="true">
            <font-awesome-icon
              :icon="
                option.type === 'topic'
                  ? faTags
                  : option.type === 'article'
                    ? faNewspaper
                    : faMagnifyingGlass
              "
            />
          </span>
          <span class="blog-search-suggestion__copy">
            <span class="blog-search-suggestion__title">{{
              option.label
            }}</span>
            <span
              v-if="option.type === 'article'"
              class="blog-search-suggestion__detail"
            >
              {{ option.topic
              }}<template v-if="option.detail"> · {{ option.detail }}</template>
            </span>
          </span>
          <span class="blog-search-suggestion__meta">
            {{
              option.type === 'topic'
                ? option.detail
                : option.type === 'article'
                  ? 'Open'
                  : option.detail
            }}
            <font-awesome-icon
              v-if="option.type !== 'topic'"
              :icon="faArrowRight"
              aria-hidden="true"
            />
          </span>
        </button>
      </section>
    </div>
  </Transition>
</template>
