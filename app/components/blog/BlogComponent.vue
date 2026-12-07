<script setup>
import BlogItemComponent from '@/components/blog/BlogItemComponent.vue';
import SectionAtmosphere from '@/components/shared/SectionAtmosphere.vue';

defineProps({
  initialPosts: { type: Array, default: null },
  initialPage: { type: Number, default: null },
  initialLoading: { type: Boolean, default: false },
  initialError: { type: String, default: '' },
});
</script>

<template>
  <section class="blog-page">
    <div class="blog-layout tech-atmosphere-host">
      <SectionAtmosphere variant="right" />
      <BlogItemComponent
        :initial-posts="initialPosts"
        :initial-page="initialPage"
        :initial-loading="initialLoading"
        :initial-error="initialError"
      />
    </div>

    <section class="blog-contact tech-atmosphere-host" data-scroll-scene>
      <SectionAtmosphere variant="left" />
      <div class="blog-contact__content">
        <p class="section-eyebrow">Get in touch</p>
        <h2>Enjoyed the read?</h2>
        <p>
          Have a topic you’d like me to write about or a question to discuss?
        </p>
        <router-link to="/contact" class="app-btn app-btn--primary">
          Contact Me <span aria-hidden="true">→</span>
        </router-link>
      </div>
    </section>
  </section>
</template>

<style lang="scss" src="./style.scss"></style>
