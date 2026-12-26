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
  const firstPageCount = await cards.count();
  const totalProjects = Number(
    (await page.locator('.portfolio-toolbar__count').innerText()).match(
      /\d+/
    )?.[0]
  );
  await expect(secondPage).toBeVisible();
  await secondPage.click();
  await expect(secondPage).toHaveAttribute('aria-current', 'page');
  await expect(cards).toHaveCount(totalProjects - firstPageCount);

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

test('filters projects through the compact mobile category sheet', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 780 });
  await page.goto('/portfolio');

  const trigger = page.locator('.portfolio-filter-trigger');
  await expect(trigger).toBeVisible();
  await expect(trigger).toHaveAttribute('aria-label', 'Filter projects: All');
  await expect(page.locator('.portfolio-filter')).toBeHidden();

  const pagination = page.getByRole('navigation', {
    name: 'Portfolio pagination',
  });
  const nextPage = pagination.getByRole('button', { name: 'Next' });
  await expect(nextPage).toBeVisible();
  await nextPage.click();
  await expect(pagination.locator('.app-pagination__status')).toContainText(
    'Page 2 / 2'
  );

  const dialog = page.getByRole('dialog', { name: 'Filter projects' });
  await trigger.click();
  await expect(dialog).toBeVisible();
  await expect(page.locator('body')).toHaveCSS('overflow', 'hidden');
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth)
  ).toBeLessThanOrEqual(320);

  const categoryOptions = dialog.getByRole('group', {
    name: 'Project categories',
  });
  const closeButton = dialog.getByRole('button', {
    name: 'Close project filters',
  });
  const lastCategoryOption = categoryOptions.getByRole('button').last();
  await page.keyboard.press('Shift+Tab');
  await expect(lastCategoryOption).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(closeButton).toBeFocused();

  const categoryOption = categoryOptions.getByRole('button').nth(1);
  const selectedCategory = await categoryOption
    .locator('.portfolio-filter-sheet__option-label')
    .innerText();
  const selectedCategoryCount = await categoryOption
    .locator('.portfolio-filter-sheet__option-meta > span')
    .innerText();
  await expect(categoryOption).toHaveAttribute('aria-pressed', 'false');
  await categoryOption.click();

  await expect(dialog).toBeHidden();
  await expect(trigger).toHaveAttribute(
    'aria-label',
    `Filter projects: ${selectedCategory}`
  );
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await expect(trigger).toBeFocused();
  await expect(page.locator('body')).not.toHaveCSS('overflow', 'hidden');
  await expect(page.locator('.portfolio-toolbar__count')).toHaveText(
    `${selectedCategoryCount} ${selectedCategoryCount === '1' ? 'project' : 'projects'}`
  );
  if (await pagination.isVisible()) {
    await expect(pagination.locator('.app-pagination__status')).toContainText(
      'Page 1 /'
    );
  }

  const visibleCategories = await page
    .locator('.portfolio-card__category')
    .allTextContents();
  expect(visibleCategories.length).toBeGreaterThan(0);
  expect(visibleCategories.map((category) => category.trim())).toEqual(
    visibleCategories.map(() => selectedCategory)
  );
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth)
  ).toBeLessThanOrEqual(320);

  await page.setViewportSize({ width: 390, height: 844 });
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth)
  ).toBeLessThanOrEqual(390);

  await trigger.click();
  await expect(dialog).toBeVisible();
  await dialog.getByRole('button', { name: 'Close project filters' }).click();
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();

  await trigger.click();
  await expect(dialog).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();

  await trigger.click();
  await page
    .locator('.portfolio-filter-sheet__backdrop')
    .click({ position: { x: 160, y: 40 } });
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});
