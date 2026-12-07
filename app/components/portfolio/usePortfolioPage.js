import { computed, getCurrentInstance, inject, ref } from 'vue';
import { remoteEndpoints } from '../../config/remoteEndpoints.js';
import { PORTFOLIO_DATA_KEY } from '../../composables/nuxtDataKeys.js';

const projects = ref([]);
const loading = ref(false);
const error = ref('');
const hasRemoteData = ref(false);
const imageBase = '/';
let loaded = false;

export function usePortfolioPage() {
  const instance = getCurrentInstance();
  const providedData = instance ? inject(PORTFOLIO_DATA_KEY, null) : null;
  const endpoint =
    instance?.appContext.config.globalProperties.$portfolioProjectsUrl ||
    remoteEndpoints.portfolioProjectsUrl;

  const load = async () => {
    if (providedData?.value?.source === 'shopify') return;
    if (loaded || loading.value) return;

    loading.value = true;
    error.value = '';

    try {
      const response = await fetch(endpoint);

      if (!response.ok) {
        throw new Error(`Failed to load portfolio: ${response.status}`);
      }

      const data = await response.json();
      projects.value = Array.isArray(data?.portfolioCard)
        ? data.portfolioCard
        : [];
      hasRemoteData.value = true;
      loaded = true;
    } catch (e) {
      console.error('Failed to load portfolio content:', e);
      error.value = 'Unable to load portfolio projects.';
    } finally {
      loading.value = false;
    }
  };

  return {
    projects: computed(() => {
      if (hasRemoteData.value) return projects.value;

      const payload = providedData?.value;
      return Array.isArray(payload?.portfolioCard)
        ? payload.portfolioCard
        : projects.value;
    }),
    loading,
    error,
    imageBase,
    load,
  };
}
