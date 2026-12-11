import { expect, test } from '@playwright/test';
import { blockExternalRequests } from './helpers.js';

test.beforeEach(async ({ page }) => {
  await blockExternalRequests(page);
});

test('shows validation errors without submitting invalid contact data', async ({
  page,
}) => {
  let contactRequests = 0;
  page.on('request', (request) => {
    if (request.url().endsWith('/api/contact')) contactRequests += 1;
  });

  await page.goto('/contact');
  await page.getByRole('button', { name: 'Send message' }).click();

  await expect(page.getByLabel('Full name')).toHaveAttribute(
    'aria-invalid',
    'true'
  );
  await expect(page.locator('input[name="email"]')).toHaveAttribute(
    'aria-invalid',
    'true'
  );
  await expect(page.getByLabel('Message')).toHaveAttribute(
    'aria-invalid',
    'true'
  );
  expect(contactRequests).toBe(0);
});

test('shows the mocked contact success state', async ({ page }) => {
  await page.route('**/api/contact', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ success: true }),
    })
  );

  await page.goto('/contact');
  await page.getByLabel('Full name').fill('E2E Test User');
  await page.locator('input[name="email"]').fill('e2e@example.test');
  await page.getByLabel('Message').fill('Synthetic contact form test.');
  await page.getByRole('button', { name: 'Send message' }).click();

  await expect(
    page.getByRole('dialog', { name: 'Message sent' })
  ).toBeVisible();
  await expect(page.getByLabel('Full name')).toHaveValue('');
});

test('shows the mocked contact error state', async ({ page }) => {
  await page.route('**/api/contact', (route) =>
    route.fulfill({
      status: 503,
      contentType: 'application/json',
      body: JSON.stringify({ error: 'Temporary test failure.' }),
    })
  );

  await page.goto('/contact');
  await page.getByLabel('Full name').fill('E2E Test User');
  await page.locator('input[name="email"]').fill('e2e@example.test');
  await page.getByLabel('Message').fill('Synthetic contact form test.');
  await page.getByRole('button', { name: 'Send message' }).click();

  await expect(
    page.getByRole('alertdialog', { name: 'Something went wrong' })
  ).toBeVisible();
  await expect(page.getByText('Temporary test failure.')).toBeVisible();
});
