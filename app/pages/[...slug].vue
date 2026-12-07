<script setup>
import NotFoundPage from '@/components/errors/NotFoundPage.vue';
import { usePortfolioSeo } from '../composables/usePortfolioSeo.js';
import { routeSeo } from '../utils/routeSeo.js';

definePageMeta({ title: routeSeo.notFound.title });
usePortfolioSeo(routeSeo.notFound);

if (import.meta.server) setResponseStatus(404);
</script>

<template>
  <NotFoundPage />
</template>
