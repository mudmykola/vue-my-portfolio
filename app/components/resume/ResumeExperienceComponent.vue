<script setup>
import { computed, ref } from 'vue';
import PageSectionHeader from '@/components/shared/PageSectionHeader.vue';
import { faChevronDown } from '@fortawesome/free-solid-svg-icons';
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
const initialEntryCount = 2;
const { expanded, visibleEntries, showToggle, toggleExpanded } =
  useResumeExperienceMeasurement({
    entries,
    sectionRef: experienceSection,
    measureTimelineRef: measureTimeline,
    initialEntryCount,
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
