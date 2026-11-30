<script setup>
import { computed, ref } from 'vue';

const props = defineProps({
  descriptions: {
    type: Array,
    default: () => [],
  },
});

const isExpanded = ref(false);
const additionalDescriptions = computed(() => props.descriptions.slice(1));
const canToggle = computed(() => props.descriptions.length > 1);

const expand = (element, done) => {
  element.style.height = '0px';
  element.style.opacity = '0';
  const complete = (event) => {
    if (event.propertyName !== 'height') return;
    element.removeEventListener('transitionend', complete);
    element.removeEventListener('transitioncancel', complete);
    element.style.height = 'auto';
    done();
  };
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    element.style.height = 'auto';
    element.style.opacity = '1';
    done();
    return;
  }
  element.addEventListener('transitionend', complete);
  element.addEventListener('transitioncancel', complete);
  requestAnimationFrame(() => {
    element.style.height = `${element.scrollHeight}px`;
    element.style.opacity = '1';
  });
};

const collapse = (element, done) => {
  element.style.height = `${element.scrollHeight}px`;
  element.style.opacity = '1';
  const complete = (event) => {
    if (event.propertyName !== 'height') return;
    element.removeEventListener('transitionend', complete);
    element.removeEventListener('transitioncancel', complete);
    done();
  };
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    done();
    return;
  }
  element.addEventListener('transitionend', complete);
  element.addEventListener('transitioncancel', complete);
  requestAnimationFrame(() => {
    element.style.height = '0px';
    element.style.opacity = '0';
  });
};
</script>

<template>
  <div class="about-intro-copy">
    <p v-if="descriptions[0]" class="about-intro-copy__lead">
      {{ descriptions[0] }}
    </p>

    <Transition @enter="expand" @leave="collapse">
      <div
        v-show="isExpanded"
        id="about-intro-copy-more"
        class="about-intro-copy__more"
      >
        <p
          v-for="(item, index) in additionalDescriptions"
          :key="`${index}-${item.slice(0, 16)}`"
        >
          {{ item }}
        </p>
      </div>
    </Transition>

    <button
      v-if="canToggle"
      type="button"
      class="about-intro-copy__toggle"
      :aria-expanded="isExpanded"
      :aria-controls="canToggle ? 'about-intro-copy-more' : undefined"
      @click="isExpanded = !isExpanded"
    >
      {{ isExpanded ? 'Show less' : 'Read more' }}
      <span aria-hidden="true">→</span>
    </button>
  </div>
</template>

<style scoped lang="scss" src="./about-info-component.scss"></style>
