import { expect, test } from '@playwright/test';
import { blockExternalRequests, E2E_BASE_URL } from './helpers.js';

test.beforeEach(async ({ page }) => {
  await blockExternalRequests(page);
});

test('keeps page two stable after reload and returns from an article', async ({
  page,
}) => {
  await page.goto('/blog?page=2');

  const pagination = page.getByRole('navigation', { name: 'Blog pagination' });
  await expect(pagination).toContainText('Page 2 /');

  const firstArticle = page
    .getByRole('link', { name: /Read article:/ })
    .first();
  await expect(firstArticle).toBeVisible();
  const originalHref = await firstArticle.getAttribute('href');
  expect(new URL(originalHref, E2E_BASE_URL).searchParams.get('fromPage')).toBe(
    '2'
  );

  await page.reload();
  await expect(page).toHaveURL(/\/blog\?page=2$/);
  await expect(pagination).toContainText('Page 2 /');
  await expect(
    page.getByRole('link', { name: /Read article:/ }).first()
  ).toHaveAttribute('href', originalHref);

  await page
    .getByRole('link', { name: /Read article:/ })
    .first()
    .click();
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page).toHaveURL(/\/blog\/[^?]+(\?fromPage=2)?$/);

  const breadcrumb = page.getByRole('navigation', { name: 'Breadcrumb' });
  const returnLink = breadcrumb.getByRole('link', { name: 'blog / page 2' });
  await expect(returnLink).toBeVisible();
  await returnLink.click();

  await expect(page).toHaveURL(/\/blog\?page=2$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'What’s New in Technology'
  );
  await expect(
    page.getByRole('navigation', { name: 'Blog pagination' })
  ).toContainText('Page 2 /');
  await expect(
    page.locator(`a.blog-row[href="${originalHref}"]`)
  ).toBeVisible();
});

test('restores topic and sort filters when returning from an article', async ({
  page,
}) => {
  await page.goto('/blog');
  await expect(
    page.getByRole('link', { name: /Read article:/ }).first()
  ).toBeVisible();

  const topics = page.getByRole('navigation', { name: 'Article topics' });
  const shopifyTopic = topics.getByRole('button', { name: /Shopify/ }).first();
  await shopifyTopic.click();
  await expect(shopifyTopic).toHaveAttribute('aria-pressed', 'true');
  await page
    .getByRole('combobox', { name: 'Sort articles' })
    .selectOption('title');

  await page
    .getByRole('link', { name: /Read article:/ })
    .first()
    .click();
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

  const breadcrumb = page.getByRole('navigation', { name: 'Breadcrumb' });
  const returnLink = breadcrumb.getByRole('link', { name: 'blog' });
  await expect(returnLink).toHaveAttribute(
    'href',
    /topic=Shopify.*sort=title|sort=title.*topic=Shopify/
  );
  await returnLink.click();

  await expect(page).toHaveURL(
    /\/blog\?topic=Shopify&sort=title|\/blog\?sort=title&topic=Shopify/
  );
  await expect(
    page.getByRole('combobox', { name: 'Sort articles' })
  ).toHaveValue('title');
  await expect(
    page
      .getByRole('navigation', { name: 'Article topics' })
      .getByRole('button', { name: /Shopify/ })
      .first()
  ).toHaveAttribute('aria-pressed', 'true');
  const visibleTopics = await page
    .locator('.blog-row__meta .blog-story-meta__category')
    .allTextContents();
  expect(visibleTopics.length).toBeGreaterThan(0);
  expect(visibleTopics.map((topic) => topic.trim())).toEqual(
    visibleTopics.map(() => 'Shopify')
  );
});

test('preserves the sort filter from the featured article title', async ({
  page,
}) => {
  await page.goto('/blog?sort=title');
  await expect(
    page.getByRole('combobox', { name: 'Sort articles' })
  ).toHaveValue('title');

  const featuredTitleLink = page.locator('.blog-featured__title a');
  await expect(featuredTitleLink).toBeVisible();
  await expect(featuredTitleLink).toHaveAttribute('href', /fromSort=title/);
  await featuredTitleLink.click();

  const breadcrumb = page.getByRole('navigation', { name: 'Breadcrumb' });
  const returnLink = breadcrumb.getByRole('link', { name: 'blog' });
  await expect(returnLink).toHaveAttribute('href', /sort=title/);
  await returnLink.click();

  await expect(page).toHaveURL(/\/blog\?sort=title/);
  await expect(
    page.getByRole('combobox', { name: 'Sort articles' })
  ).toHaveValue('title');
});

test('preserves search text and filtered results when returning from an article', async ({
  page,
}) => {
  await page.goto('/blog?q=container+units');
  const search = page.getByRole('combobox', {
    name: 'Search articles and topics',
  });
  await expect(search).toHaveValue('container units');
  await expect(page.getByRole('status')).toContainText('1 post found');

  const matchingArticle = page.getByRole('link', {
    name: /Read article: Mastering Container Units in CSS/,
  });
  await expect(matchingArticle).toBeVisible();
  await matchingArticle.click();

  const breadcrumb = page.getByRole('navigation', { name: 'Breadcrumb' });
  const returnLink = breadcrumb.getByRole('link', { name: 'blog' });
  await expect(returnLink).toHaveAttribute('href', /q=container\+units/);
  await returnLink.click();

  await expect(page).toHaveURL(/\/blog\?q=container\+units/);
  await expect(
    page.getByRole('combobox', { name: 'Search articles and topics' })
  ).toHaveValue('container units');
  await expect(page.getByRole('status')).toContainText('1 post found');
  await expect(matchingArticle).toBeVisible();
});
