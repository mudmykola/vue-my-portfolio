<script setup>
import { computed, ref } from 'vue';

const props = defineProps({
  project: { type: Object, required: true },
  imageBase: { type: String, default: '' },
});

const currentImageIndex = ref(0);

const imageUrl = (path) => {
  if (!path) return '';
  if (typeof path === 'string' && /^https?:\/\//.test(path))
    return encodeURI(path);

  const normalizedPath = String(path).trim();
  if (normalizedPath.startsWith('/')) return encodeURI(normalizedPath);
  return encodeURI(`${props.imageBase}${normalizedPath}`);
};

const imageFromSet = (imageEntry) => {
  if (typeof imageEntry === 'string') return imageUrl(imageEntry);
  if (imageEntry && typeof imageEntry === 'object') {
    return imageUrl(imageEntry.src || imageEntry.image || '');
  }
  return '';
};

const projectImages = computed(() => {
  const fromSet = Array.isArray(props.project.imageSet)
    ? props.project.imageSet.map((entry) => imageFromSet(entry)).filter(Boolean)
    : [];
  if (fromSet.length) return fromSet;

  const fallback = imageUrl(props.project.image);
  return fallback ? [fallback] : [];
});

const currentImage = computed(
  () => projectImages.value[currentImageIndex.value] || ''
);
const currentImageAlt = computed(() => {
  const image = props.project.imageSet?.[currentImageIndex.value];
  return (
    (typeof image === 'object' && image?.alt) ||
    props.project.imageAlt ||
    `${props.project.name || 'Project'} website screenshot ${currentImageIndex.value + 1}`
  );
});

const nextImage = () => {
  const total = projectImages.value.length;
  if (total) currentImageIndex.value = (currentImageIndex.value + 1) % total;
};

const previousImage = () => {
  const total = projectImages.value.length;
  if (total)
    currentImageIndex.value = (currentImageIndex.value - 1 + total) % total;
};
</script>

<template>
  <div class="portfolio-modal__gallery">
    <div class="portfolio-modal__viewport">
      <img
        v-if="currentImage"
        :src="currentImage"
        :alt="currentImageAlt"
        class="portfolio-modal__image"
        decoding="async"
      />
      <div v-else class="portfolio-modal__empty">Image not available</div>

      <button
        v-if="projectImages.length > 1"
        type="button"
        class="portfolio-modal__nav portfolio-modal__nav--prev app-btn app-btn--icon app-btn--ghost"
        aria-label="Previous image"
        @click.stop="previousImage"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="m15 18-6-6 6-6" />
        </svg>
      </button>
      <button
        v-if="projectImages.length > 1"
        type="button"
        class="portfolio-modal__nav portfolio-modal__nav--next app-btn app-btn--icon app-btn--ghost"
        aria-label="Next image"
        @click.stop="nextImage"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="m9 18 6-6-6-6" />
        </svg>
      </button>
    </div>

    <div
      v-if="projectImages.length > 1"
      class="portfolio-modal__thumbs"
      role="group"
      aria-label="Project screenshots"
    >
      <button
        v-for="(image, index) in projectImages"
        :key="index"
        type="button"
        class="portfolio-modal__thumb"
        :class="{ 'is-active': currentImageIndex === index }"
        :aria-label="`Open image ${index + 1}`"
        :aria-pressed="currentImageIndex === index"
        @click="currentImageIndex = index"
      >
        <img
          :src="image"
          alt=""
          width="74"
          height="50"
          loading="lazy"
          decoding="async"
        />
      </button>
    </div>
  </div>
</template>
