<script setup>
import { computed } from 'vue';
import { normalizeExternalHttpUrl } from '#shared/utils/externalHttpUrl.js';

const props = defineProps({
  project: { type: Object, required: true },
});

const safeProjectLink = computed(() =>
  normalizeExternalHttpUrl(props.project.link)
);
const selectedProjectDomain = computed(() => {
  try {
    return new URL(safeProjectLink.value).host;
  } catch {
    return '';
  }
});

const technologyTags = computed(() => {
  const technology = props.project.technology;
  const values = Array.isArray(technology)
    ? technology
    : String(technology || '').split(',');
  return values.map((tag) => String(tag).trim()).filter(Boolean);
});
</script>

<template>
  <div class="portfolio-modal__details">
    <div class="portfolio-modal__intro">
      <p class="portfolio-modal__category">{{ project.category }}</p>
      <h2 id="portfolio-modal-title">{{ project.name }}</h2>
      <p id="portfolio-modal-description" class="portfolio-modal__description">
        {{ project.descriptionFull || project.description }}
      </p>
    </div>

    <div v-if="technologyTags.length" class="portfolio-modal__technology">
      <h3>Technology</h3>
      <ul class="portfolio-modal__technology-list">
        <li
          v-for="tag in technologyTags"
          :key="tag"
          class="portfolio-modal__technology-chip"
        >
          {{ tag }}
        </li>
      </ul>
    </div>

    <div class="portfolio-modal__links">
      <a
        v-if="safeProjectLink"
        :href="safeProjectLink"
        target="_blank"
        rel="noopener noreferrer"
        class="portfolio-modal__open-link app-btn app-btn--primary"
      >
        Open Project
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M7 17 17 7M8 7h9v9" />
        </svg>
      </a>
      <a
        v-if="safeProjectLink"
        :href="safeProjectLink"
        target="_blank"
        rel="noopener noreferrer"
        class="portfolio-modal__domain"
      >
        {{ selectedProjectDomain }}
      </a>
    </div>
  </div>
</template>
