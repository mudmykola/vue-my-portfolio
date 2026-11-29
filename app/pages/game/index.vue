<script setup>
import GameComponent from '@/components/game/GameComponent.vue';
import { usePortfolioSeo } from '../../composables/usePortfolioSeo.js';
import { routeSeo } from '../../utils/routeSeo.js';

definePageMeta({ title: routeSeo.game.title });
usePortfolioSeo(routeSeo.game);
</script>

<template>
  <GameComponent />
</template>
