<script setup>
import { PORTFOLIO_DATA_KEY } from '@/composables/nuxtDataKeys.js';
import { usePortfolioData } from '@/composables/usePortfolioData.js';
import HomeComponent from '@/components/home-content/HomeComponent.vue';
import { routeSeo } from '../utils/routeSeo.js';
import { usePortfolioSeo } from '../composables/usePortfolioSeo.js';

definePageMeta({ title: routeSeo.home.title });
usePortfolioSeo(routeSeo.home);

const { data: portfolioData } = await usePortfolioData();

provide(PORTFOLIO_DATA_KEY, portfolioData);
</script>

<template>
  <div class="home">
    <HomeComponent />
  </div>
</template>

<style src="./index.scss" lang="scss" scoped></style>
