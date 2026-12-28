<script setup>
import { computed, onMounted } from 'vue';
import { fallbackHomeContent } from './homeFallbackContent.js';
import HomeHeroSection from './HomeHeroSection.vue';
import HomeValuesSection from './HomeValuesSection.vue';
import HomeWorkflowSection from './HomeWorkflowSection.vue';
import HomeCtaSection from './HomeCtaSection.vue';
import HomeExpertiseSection from './HomeExpertiseSection.vue';
import HomeSelectedWorkSection from './HomeSelectedWorkSection.vue';
import HomeArtifactField from './HomeArtifactField.vue';
import { useSiteContent } from '@/composables/useSiteContent.js';
import { usePortfolioPage } from '@/components/portfolio/usePortfolioPage.js';

const { data, load } = useSiteContent();
const { projects, imageBase } = usePortfolioPage();

const homeContent = computed(() => data.value?.homePage ?? {});

const heroContent = computed(() => ({
  ...fallbackHomeContent.hero,
  ...(homeContent.value?.hero ?? {}),
}));

const heroDisplayName = computed(
  () => heroContent.value.displayName || fallbackHomeContent.hero.displayName
);

const valuesContent = computed(() => ({
  ...fallbackHomeContent.values,
  ...(homeContent.value?.values ?? {}),
  cards: homeContent.value?.values?.cards ?? fallbackHomeContent.values.cards,
}));

const workflowContent = computed(() => ({
  ...fallbackHomeContent.workflow,
  ...(homeContent.value?.workflow ?? {}),
  items:
    homeContent.value?.workflow?.items ?? fallbackHomeContent.workflow.items,
}));

const ctaContent = computed(() => ({
  ...fallbackHomeContent.cta,
  ...(homeContent.value?.cta ?? {}),
}));

const aboutContent = computed(() => ({
  avatar: data.value?.avatars?.[0] ?? data.value?.aboutAvatar?.[0],
  ...fallbackHomeContent.aboutPreview,
  ...(homeContent.value?.aboutPreview ?? {}),
}));

onMounted(() => {
  load();
});
</script>

<template>
  <section class="home-page">
    <HomeArtifactField />
    <HomeHeroSection :hero="heroContent" :full-name="heroDisplayName" />

    <HomeValuesSection
      :values="valuesContent"
      :about="aboutContent"
      :technologies="aboutContent.technologies"
    />
    <HomeExpertiseSection />
    <HomeWorkflowSection :workflow="workflowContent" />
    <HomeSelectedWorkSection :projects="projects" :image-base="imageBase" />
    <HomeCtaSection :cta="ctaContent" />
  </section>
</template>

<style lang="scss" src="./style.scss"></style>
