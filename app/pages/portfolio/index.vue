<script setup>
import { PORTFOLIO_DATA_KEY } from '@/composables/nuxtDataKeys.js';
import { usePortfolioData } from '@/composables/usePortfolioData.js';
import PortfolioComponent from '@/components/portfolio/PortfolioComponent.vue';
import { usePortfolioSeo } from '../../composables/usePortfolioSeo.js';
import { routeSeo } from '../../utils/routeSeo.js';

definePageMeta({ title: routeSeo.portfolio.title });
usePortfolioSeo(routeSeo.portfolio);

const { data: portfolioData } = await usePortfolioData();

provide(PORTFOLIO_DATA_KEY, portfolioData);
</script>

<template>
  <PortfolioComponent />
</template>
