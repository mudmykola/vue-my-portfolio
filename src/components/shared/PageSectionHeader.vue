<script setup>
import { computed } from 'vue';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';

const props = defineProps({
  badge: {
    type: String,
    default: '',
  },
  title: {
    type: String,
    default: '',
  },
  visibleTitle: {
    type: String,
    default: '',
  },
  subtitle: {
    type: [String, Array],
    default: '',
  },
  icon: {
    type: Object,
    default: null,
  },
  compact: {
    type: Boolean,
    default: false,
  },
  headingTag: {
    type: String,
    default: 'h2',
  },
});

const renderedVisibleTitle = computed(() => props.visibleTitle || props.title);
const hiddenTitleSuffix = computed(() => {
  const fullTitle = (props.title || '').trim();
  const visibleTitle = renderedVisibleTitle.value.trim();

  if (!fullTitle || !visibleTitle || fullTitle === visibleTitle) return '';
  return fullTitle;
});
</script>

<template>
  <header
    class="page-section-head"
    :class="{ 'page-section-head--compact': props.compact }"
  >
    <span v-if="props.badge" class="page-badge">
      <font-awesome-icon v-if="props.icon" :icon="props.icon" />
      {{ props.badge }}
    </span>

    <component :is="props.headingTag" class="page-section-head__title">
      <span v-if="hiddenTitleSuffix" aria-hidden="true">{{
        renderedVisibleTitle
      }}</span>
      <template v-else>{{ renderedVisibleTitle }}</template>
      <span v-if="hiddenTitleSuffix" class="page-section-head__title-seo">
        {{ hiddenTitleSuffix }}
      </span>
    </component>

    <p
      v-if="typeof props.subtitle === 'string' && props.subtitle"
      class="page-section-head__subtitle"
    >
      {{ props.subtitle }}
    </p>

    <div
      v-else-if="Array.isArray(props.subtitle) && props.subtitle.length"
      class="page-section-head__chips"
    >
      <span v-for="item in props.subtitle" :key="item">{{ item }}</span>
    </div>
  </header>
</template>

<style scoped lang="scss" src="./page-section-header.scss"></style>
