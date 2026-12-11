import { expect, test } from '@playwright/test';
import { blockExternalRequests } from './helpers.js';

test.beforeEach(async ({ page }) => {
  await blockExternalRequests(page);
});

test('filters, paginates, opens the gallery modal, and restores focus', async ({
  page,
}) => {
  await page.goto('/portfolio');

  const cards = page.getByRole('button', { name: /View case study:/ });
  await expect(cards.first()).toBeVisible();

  const filters = page.getByRole('group', { name: 'Filter projects' });
  const categoryFilter = filters.getByRole('button').nth(1);
  const selectedCategory = (await categoryFilter.innerText()).trim();
  await categoryFilter.click();
  await expect(categoryFilter).toHaveAttribute('aria-pressed', 'true');
  const visibleCategories = await page
    .locator('.portfolio-card__category')
    .allTextContents();
  expect(visibleCategories.length).toBeGreaterThan(0);
  expect(visibleCategories.map((category) => category.trim())).toEqual(
    visibleCategories.map(() => selectedCategory)
  );
  await filters.getByRole('button', { name: 'All', exact: true }).click();

  const pagination = page.getByRole('navigation', {
    name: 'Portfolio pagination',
  });
  const secondPage = pagination.getByRole('button', { name: 'Page 2' });
  await expect(secondPage).toBeVisible();
  await secondPage.click();
  await expect(secondPage).toHaveAttribute('aria-current', 'page');
  await expect(cards).toHaveCount(3);

  const closeButton = page.getByRole('button', {
    name: 'Close project details',
  });
  let galleryProjectIndex = -1;
  const cardCount = await cards.count();
  for (let index = 0; index < cardCount; index += 1) {
    await cards.nth(index).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    if (await page.getByRole('button', { name: 'Next image' }).count()) {
      galleryProjectIndex = index;
      break;
    }
    await closeButton.click();
  }

  expect(galleryProjectIndex).toBeGreaterThanOrEqual(0);
  const projectWithGallery = cards.nth(galleryProjectIndex);
  const dialog = page.getByRole('dialog');
  await expect(closeButton).toBeFocused();

  await page.getByRole('button', { name: 'Next image' }).click();
  await expect(
    page.getByRole('button', { name: 'Open image 2' })
  ).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('button', { name: 'Previous image' }).click();
  await expect(
    page.getByRole('button', { name: 'Open image 1' })
  ).toHaveAttribute('aria-pressed', 'true');

  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(projectWithGallery).toBeFocused();
});
