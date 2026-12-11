export const E2E_BASE_URL = process.env.E2E_BASE_URL || 'http://127.0.0.1:4174';

export async function blockExternalRequests(page) {
  const allowedOrigin = new URL(E2E_BASE_URL).origin;

  await page.route('**/*', async (route) => {
    const requestOrigin = new URL(route.request().url()).origin;
    if (requestOrigin === allowedOrigin) {
      await route.continue();
      return;
    }

    await route.abort('blockedbyclient');
  });
}
