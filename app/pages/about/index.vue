<script setup>
import { SITE_CONTENT_KEY } from '@/composables/nuxtDataKeys.js';
import AboutComponent from '@/components/about/AboutComponent.vue';
import { usePortfolioSeo } from '../../composables/usePortfolioSeo.js';
import { routeSeo } from '../../utils/routeSeo.js';

definePageMeta({ title: routeSeo.about.title });
usePortfolioSeo(routeSeo.about);

const appConfig = useAppConfig();
const siteContent = useState(
  'shared-site-content',
  () => appConfig.content.site
);

provide(SITE_CONTENT_KEY, {
  data: siteContent,
  loading: computed(() => false),
  error: computed(() => null),
  load: async () => siteContent.value,
});
</script>

<template>
  <AboutComponent />
</template>
