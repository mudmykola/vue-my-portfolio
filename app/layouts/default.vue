<script setup>
import { SITE_CONTENT_KEY } from '@/composables/nuxtDataKeys.js';
import MainLayoutComponent from '@/components/layout/MainLayoutComponent.vue';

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
  <MainLayoutComponent>
    <slot />
  </MainLayoutComponent>
</template>
