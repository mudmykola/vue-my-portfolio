<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import PageSectionHeader from '@/components/shared/PageSectionHeader.vue';
import { faChevronDown } from '@fortawesome/free-solid-svg-icons';

const props = defineProps({
  title: { type: String, default: 'Professional experience' },
  subtitle: { type: String, default: '' },
  items: { type: Array, default: () => [] },
});

const entries = computed(() =>
  props.items.map((item) => ({
    ...item,
    points: String(item.description || '')
      .split(/\n+/)
      .map((point) => point.trim())
      .filter(Boolean),
  }))
);

const experienceSection = ref(null);
const measureTimeline = ref(null);
const expanded = ref(true);
const overflowsSidebar = ref(false);
const hasManualState = ref(false);
const initialEntryCount = 2;
const visibleEntries = computed(() =>
  expanded.value ? entries.value : entries.value.slice(0, initialEntryCount)
);
const showToggle = computed(
  () =>
    entries.value.length > initialEntryCount &&
    (overflowsSidebar.value || hasManualState.value)
);

let resizeObserver;
let measureFrame = 0;

const measureExperience = () => {
  if (measureFrame) {
    cancelAnimationFrame(measureFrame);
  }

  measureFrame = requestAnimationFrame(() => {
    measureFrame = 0;

    const section = experienceSection.value;
    const timeline = measureTimeline.value;
    const sidebar = section
      ?.closest('.resume-content-grid')
      ?.querySelector('.resume-sidebar');
    const heading = section?.querySelector('.page-section-head');

    if (!section || !timeline || !sidebar || !heading) {
      return;
    }

    const sectionStyle = getComputedStyle(section);
    const headingStyle = getComputedStyle(heading);
    const fullHeight =
      Number.parseFloat(sectionStyle.paddingTop) +
      Number.parseFloat(sectionStyle.borderTopWidth) +
      heading.getBoundingClientRect().height +
      Number.parseFloat(headingStyle.marginBottom) +
      timeline.getBoundingClientRect().height +
      Number.parseFloat(sectionStyle.paddingBottom) +
      Number.parseFloat(sectionStyle.borderBottomWidth);
    const fitsBesideSidebar =
      fullHeight <= sidebar.getBoundingClientRect().height + 1;

    overflowsSidebar.value = !fitsBesideSidebar;

    if (!hasManualState.value) {
      expanded.value = fitsBesideSidebar;
    }
  });
};

const toggleExpanded = () => {
  hasManualState.value = true;
  expanded.value = !expanded.value;
};

watch(entries, measureExperience, { flush: 'post' });

onMounted(() => {
  measureExperience();

  if (typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(measureExperience);

    const section = experienceSection.value;
    const sidebar = section
      ?.closest('.resume-content-grid')
      ?.querySelector('.resume-sidebar');

    if (section) resizeObserver.observe(section);
    if (sidebar) resizeObserver.observe(sidebar);
    if (measureTimeline.value) resizeObserver.observe(measureTimeline.value);
  }
});

onBeforeUnmount(() => {
  resizeObserver?.disconnect();

  if (measureFrame) {
    cancelAnimationFrame(measureFrame);
  }
});
</script>

<template>
  <section ref="experienceSection" class="resume-section resume-experience">
    <PageSectionHeader
      badge="Experience"
      :title="props.title"
      :subtitle="props.subtitle"
      compact
    />

    <ol
      id="resume-experience-timeline"
      class="resume-timeline"
      aria-label="Professional experience"
    >
      <li
        v-for="entry in visibleEntries"
        :key="entry.id"
        class="resume-timeline__item"
      >
        <span class="resume-timeline__date">{{ entry.year }}</span>
        <span class="resume-timeline__marker" aria-hidden="true"></span>
        <div class="resume-timeline__content">
          <h3>{{ entry.title }}</h3>
          <p class="resume-timeline__institution">{{ entry.institution }}</p>
          <ul v-if="entry.points.length" class="resume-timeline__details">
            <li v-for="(point, index) in entry.points" :key="index">
              {{ point }}
            </li>
          </ul>
        </div>
      </li>
    </ol>

    <ol
      ref="measureTimeline"
      class="resume-timeline resume-timeline--measure"
      aria-hidden="true"
      inert
    >
      <li
        v-for="entry in entries"
        :key="entry.id"
        class="resume-timeline__item"
      >
        <span class="resume-timeline__date">{{ entry.year }}</span>
        <span class="resume-timeline__marker" aria-hidden="true"></span>
        <div class="resume-timeline__content">
          <h3>{{ entry.title }}</h3>
          <p class="resume-timeline__institution">{{ entry.institution }}</p>
          <ul v-if="entry.points.length" class="resume-timeline__details">
            <li v-for="(point, index) in entry.points" :key="index">
              {{ point }}
            </li>
          </ul>
        </div>
      </li>
    </ol>

    <button
      v-if="showToggle"
      type="button"
      class="resume-experience__toggle app-btn app-btn--ghost"
      :aria-expanded="expanded"
      aria-controls="resume-experience-timeline"
      @click="toggleExpanded"
    >
      {{
        expanded ? 'Show latest 2 roles' : `Show all ${entries.length} roles`
      }}
      <font-awesome-icon :icon="faChevronDown" aria-hidden="true" />
    </button>
  </section>
</template>

<style scoped lang="scss" src="./resume-experience-component.scss"></style>
