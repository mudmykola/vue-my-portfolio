<script setup>
import { computed, ref } from 'vue';
import PageSectionHeader from '@/components/shared/PageSectionHeader.vue';
import { ChevronDown } from '@/utils/icons.js';
import { useResumeExperienceMeasurement } from '@/composables/resume/useResumeExperienceMeasurement.js';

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
const measureCompactTimeline = ref(null);
const initialEntryCount = 2;
const {
  expanded,
  measurementReady,
  collapsedEntryCount,
  isStackedLayout,
  visibleEntries,
  showToggle,
  hasManualState,
  toggleExpanded,
} = useResumeExperienceMeasurement({
  entries,
  sectionRef: experienceSection,
  measureTimelineRef: measureTimeline,
  measureCompactTimelineRef: measureCompactTimeline,
  initialEntryCount,
});
</script>

<template>
  <section
    ref="experienceSection"
    class="resume-section resume-experience"
    :class="{
      'resume-experience--measured': measurementReady,
      'resume-experience--interactive': hasManualState,
      'resume-experience--expanded': expanded,
      'resume-experience--collapsed': !expanded,
    }"
  >
    <PageSectionHeader
      badge="Experience"
      :title="props.title"
      :subtitle="props.subtitle"
      compact
    />

    <TransitionGroup
      id="resume-experience-timeline"
      tag="ol"
      name="resume-experience-list"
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
          <Transition name="resume-experience-details">
            <ul v-if="entry.points.length" class="resume-timeline__details">
              <li v-for="(point, index) in entry.points" :key="index">
                {{ point }}
              </li>
            </ul>
          </Transition>
        </div>
      </li>
    </TransitionGroup>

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

    <ol
      ref="measureCompactTimeline"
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
        </div>
      </li>
    </ol>

    <button
      v-if="showToggle"
      type="button"
      class="resume-experience__toggle app-btn app-btn--ghost"
      :aria-expanded="measurementReady ? expanded : false"
      aria-controls="resume-experience-timeline"
      @click="toggleExpanded"
    >
      {{
        !measurementReady
          ? `Show all ${entries.length} roles`
          : expanded
            ? isStackedLayout
              ? 'Show concise experience'
              : `Show latest ${collapsedEntryCount} roles`
            : `Show all ${entries.length} roles`
      }}
      <AppIcon :icon="ChevronDown" aria-hidden="true" />
    </button>
  </section>
</template>

<style scoped lang="scss" src="./resume-experience-component.scss"></style>
