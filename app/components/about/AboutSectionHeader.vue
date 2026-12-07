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
  accentText: {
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
const titleBeforeAccent = computed(() => {
  const accent = props.accentText.trim();
  if (!accent || !props.title.endsWith(accent)) return null;
  return props.title.slice(0, -accent.length).trimEnd();
});
</script>

<template>
  <header class="about-section-head">
    <span v-if="props.badge" class="page-badge">
      <font-awesome-icon v-if="props.icon" :icon="props.icon" />
      {{ props.badge }}
    </span>

    <component :is="props.headingTag" class="about-section-head__title">
      <span v-if="hiddenTitleSuffix" aria-hidden="true">{{
        renderedVisibleTitle
      }}</span>
      <template v-else-if="titleBeforeAccent !== null">
        {{ titleBeforeAccent
        }}<span class="about-section-head__accent"
          >&nbsp;{{ props.accentText }}</span
        >
      </template>
      <template v-else>{{ renderedVisibleTitle }}</template>
      <span v-if="hiddenTitleSuffix" class="about-section-head__title-seo">
        {{ hiddenTitleSuffix }}
      </span>
    </component>

    <p
      v-if="typeof props.subtitle === 'string' && props.subtitle"
      class="about-section-head__subtitle"
    >
      {{ props.subtitle }}
    </p>

    <div
      v-else-if="Array.isArray(props.subtitle) && props.subtitle.length"
      class="about-section-head__chips"
    >
      <span v-for="item in props.subtitle" :key="item">{{ item }}</span>
    </div>
  </header>
</template>

<style scoped lang="scss" src="./about-section-header.scss"></style>
