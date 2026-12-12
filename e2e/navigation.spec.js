import { expect, test } from '@playwright/test';
import { blockExternalRequests } from './helpers.js';

test.beforeEach(async ({ page }) => {
  await blockExternalRequests(page);
});

test('closes the mobile More sheet on Escape and restores focus', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  const navigation = page.getByRole('navigation', {
    name: 'Primary navigation',
  });
  const trigger = navigation.getByRole('button', { name: 'More' });
  await trigger.click();
  await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  const sheet = page.getByRole('dialog', { name: 'More' });
  await expect(sheet).toBeVisible();
  await expect(sheet.getByRole('link', { name: 'Resume' })).toBeVisible();

  await page.keyboard.press('Escape');
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await expect(sheet).toBeHidden();
  await expect(trigger).toBeFocused();
});
