import { expect, test } from '@playwright/test';
import { blockExternalRequests } from './helpers.js';

test.beforeEach(async ({ page }) => {
  await blockExternalRequests(page);
});

test('closes the mobile navigation on Escape and restores focus', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  const menu = page.getByRole('navigation', { name: 'Mobile navigation' });
  const trigger = menu.locator('.mobile-menu-trigger');
  await trigger.click();
  await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  const portfolioLink = menu.getByRole('link', { name: 'Portfolio' });
  await expect(trigger).toHaveAccessibleName('Close menu');
  await expect(portfolioLink).toBeVisible();
  await portfolioLink.focus();

  await page.keyboard.press('Escape');
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await expect(trigger).toBeFocused();
});
