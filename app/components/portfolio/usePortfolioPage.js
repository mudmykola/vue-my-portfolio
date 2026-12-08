import { computed, getCurrentInstance, inject } from 'vue';
import { PORTFOLIO_DATA_KEY } from '../../composables/nuxtDataKeys.js';

export function usePortfolioPage() {
  const instance = getCurrentInstance();
  const providedData = instance ? inject(PORTFOLIO_DATA_KEY, null) : null;
  const imageBase = '/';

  return {
    projects: computed(() =>
      Array.isArray(providedData?.value?.portfolioCard)
        ? providedData.value.portfolioCard
        : []
    ),
    imageBase,
  };
}
