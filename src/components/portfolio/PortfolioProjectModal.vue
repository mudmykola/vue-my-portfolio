<script setup>
import { nextTick, onMounted, onUnmounted, ref } from 'vue';
import PortfolioProjectDetails from './PortfolioProjectDetails.vue';
import PortfolioProjectGallery from './PortfolioProjectGallery.vue';

const props = defineProps({
  imageBase: {
    type: String,
    default: '',
  },
});

const selectedProject = ref(null);
const modalContent = ref(null);
const modalCloseButton = ref(null);
let triggerElement = null;
let previousBodyOverflow = '';
let previousBodyPaddingRight = '';

const open = (project, eventOrElement) => {
  if (!project || selectedProject.value) return;
  const target = eventOrElement?.currentTarget || eventOrElement;
  triggerElement =
    target instanceof HTMLElement ? target : document.activeElement;
  previousBodyOverflow = document.body.style.overflow;
  previousBodyPaddingRight = document.body.style.paddingRight;
  const scrollbarWidth =
    window.innerWidth - document.documentElement.clientWidth;
  if (scrollbarWidth > 0) {
    document.body.style.paddingRight = `${scrollbarWidth}px`;
  }
  document.body.style.overflow = 'hidden';
  selectedProject.value = project;
  nextTick(() => modalCloseButton.value?.focus());
};

const close = () => {
  if (!selectedProject.value) return;
  selectedProject.value = null;
  document.body.style.overflow = previousBodyOverflow;
  document.body.style.paddingRight = previousBodyPaddingRight;
  nextTick(() => {
    if (triggerElement?.isConnected) triggerElement.focus();
    triggerElement = null;
  });
};

const trapModalFocus = (event) => {
  if (!selectedProject.value) return;
  if (event.key === 'Escape') {
    event.preventDefault();
    close();
    return;
  }
  if (event.key !== 'Tab') return;

  const focusableElements = Array.from(
    modalContent.value?.querySelectorAll(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
    ) || []
  ).filter((element) => element.getClientRects().length);
  const firstElement = focusableElements[0];
  const lastElement = focusableElements.at(-1);

  if (!firstElement || !lastElement) {
    event.preventDefault();
    modalContent.value?.focus();
  } else if (event.shiftKey && document.activeElement === firstElement) {
    event.preventDefault();
    lastElement.focus();
  } else if (!event.shiftKey && document.activeElement === lastElement) {
    event.preventDefault();
    firstElement.focus();
  }
};

onMounted(() => window.addEventListener('keydown', trapModalFocus));
onUnmounted(() => {
  window.removeEventListener('keydown', trapModalFocus);
  document.body.style.overflow = previousBodyOverflow;
  document.body.style.paddingRight = previousBodyPaddingRight;
});

defineExpose({ open, close });
</script>

<template>
  <Teleport to="body">
    <div v-if="selectedProject" class="portfolio-modal" @click.self="close">
      <div
        ref="modalContent"
        class="portfolio-modal__content"
        role="dialog"
        aria-modal="true"
        aria-labelledby="portfolio-modal-title"
        aria-describedby="portfolio-modal-description"
        tabindex="-1"
      >
        <button
          ref="modalCloseButton"
          type="button"
          class="portfolio-modal__close"
          aria-label="Close project details"
          @click="close"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m6 6 12 12M18 6 6 18" />
          </svg>
        </button>

        <div class="portfolio-modal__grid">
          <PortfolioProjectGallery
            :project="selectedProject"
            :image-base="props.imageBase"
          />
          <PortfolioProjectDetails :project="selectedProject" />
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style lang="scss" src="./project-modal.scss"></style>
