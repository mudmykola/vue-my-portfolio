<script setup>
import { computed, ref } from 'vue';

const props = defineProps({
  testimonials: {
    type: Array,
    default: () => [],
  },
});

const isExpanded = ref(false);
const displayedTestimonials = computed(() =>
  isExpanded.value ? props.testimonials : props.testimonials.slice(0, 3)
);
</script>

<template>
  <div v-if="props.testimonials.length" class="about-testimonials">
    <div class="about-testimonials__grid">
      <article
        v-for="testimonial in displayedTestimonials"
        :key="testimonial.id"
        class="about-testimonial"
      >
        <span class="about-testimonial__quote" aria-hidden="true">“</span>
        <p class="about-testimonial__text">{{ testimonial.text }}</p>
        <div class="about-testimonial__author">
          <img
            width="40"
            height="40"
            :src="testimonial.photo"
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
          />
          <div>
            <p>{{ testimonial.author }}</p>
            <span>{{ testimonial.company }}</span>
          </div>
        </div>
      </article>
    </div>

    <button
      v-if="props.testimonials.length > 3"
      class="about-testimonials__toggle"
      type="button"
      :aria-expanded="isExpanded"
      @click="isExpanded = !isExpanded"
    >
      {{
        isExpanded
          ? 'Show fewer testimonials'
          : `Show all ${props.testimonials.length} testimonials`
      }}
      <span aria-hidden="true">{{ isExpanded ? '↑' : '→' }}</span>
    </button>
  </div>
  <p v-else class="text-default">No testimonials yet.</p>
</template>

<style scoped lang="scss" src="./about-testimonials-component.scss"></style>
