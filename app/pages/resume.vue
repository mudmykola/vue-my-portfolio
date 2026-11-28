<script setup>
import { RESUME_DATA_KEY } from '@/composables/nuxtDataKeys.js';
import ResumePage from '@/views/resume/ResumePage.vue';
import { usePortfolioSeo } from '../composables/usePortfolioSeo.js';
import { routeSeo } from '../utils/routeSeo.js';

definePageMeta({ title: routeSeo.resume.title });
usePortfolioSeo(routeSeo.resume);

const appConfig = useAppConfig();
const { data: resumeData } = await useAsyncData('resume-timeline', () =>
  Promise.resolve(appConfig.content.resume)
);

provide(RESUME_DATA_KEY, resumeData);
</script>

<template>
  <ResumePage />
</template>
