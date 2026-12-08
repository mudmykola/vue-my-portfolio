export const PORTFOLIO_ASYNC_DATA_KEY = 'portfolio-projects';

export async function fetchPortfolioPageData(fetchImpl, fallback) {
  try {
    const data = await fetchImpl('/api/portfolio');
    return Array.isArray(data?.portfolioCard) ? data : fallback;
  } catch {
    return fallback;
  }
}

export function usePortfolioData() {
  const fallback = useAppConfig().content.portfolioFallback;

  return useAsyncData(
    PORTFOLIO_ASYNC_DATA_KEY,
    () => fetchPortfolioPageData($fetch, fallback),
    { default: () => fallback }
  );
}
