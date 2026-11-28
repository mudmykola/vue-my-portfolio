<script setup>
import { PORTFOLIO_DATA_KEY } from '@/composables/nuxtDataKeys.js';
import HomePage from '@/views/HomePage.vue';
import { routeSeo } from '../utils/routeSeo.js';
import { usePortfolioSeo } from '../composables/usePortfolioSeo.js';

definePageMeta({ title: routeSeo.home.title });
usePortfolioSeo(routeSeo.home);

const appConfig = useAppConfig();
const { data: portfolioData } = await useAsyncData(
  'home-portfolio-projects',
  () => Promise.resolve(appConfig.content.portfolioFallback)
);

provide(PORTFOLIO_DATA_KEY, portfolioData);
</script>

<template>
  <HomePage />
</template>
