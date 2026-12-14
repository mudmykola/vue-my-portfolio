import { expect, test } from '@playwright/test';
import { blockExternalRequests, E2E_BASE_URL } from './helpers.js';

test.beforeEach(async ({ page }) => {
  await blockExternalRequests(page);
});

test('uses an accessible topic sheet on narrow Blog layouts', async ({
  page,
}) => {
  for (const width of [320, 390]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('/blog');

    const search = page.getByRole('combobox', {
      name: 'Search articles and topics',
    });
    const sort = page.getByRole('combobox', { name: 'Sort articles' });
    const topicTrigger = page.locator('.blog-category--overflow');
    await expect(search).toBeVisible();
    await expect(sort).toBeVisible();
    await expect(topicTrigger).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    const searchBox = await page.locator('.blog-search-control').boundingBox();
    expect(searchBox.width).toBeGreaterThan(width - 50);
    await expect
      .poll(async () => {
        const [currentSortBox, currentTopicBox] = await Promise.all([
          page.locator('.blog-sort').boundingBox(),
          topicTrigger.boundingBox(),
        ]);
        const sortCenter = currentSortBox.y + currentSortBox.height / 2;
        const topicCenter = currentTopicBox.y + currentTopicBox.height / 2;
        return Math.abs(sortCenter - topicCenter);
      })
      .toBeLessThan(2);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth
      )
    ).toBeLessThanOrEqual(0);

    await topicTrigger.click();
    const sheet = page.getByRole('dialog', { name: 'All topics' });
    await expect(sheet).toBeVisible();
    await expect(page.locator('body')).toHaveCSS('overflow', 'hidden');
    await expect(
      sheet.getByRole('button', { name: /All topics\s+\d+/ })
    ).toBeVisible();
    await expect(
      sheet.getByRole('button', { name: /Shopify\s+\d+/ })
    ).toBeVisible();
    await expect(
      sheet.getByRole('searchbox', { name: 'Search topics' })
    ).toBeFocused();
    const topicSearch = sheet.getByRole('searchbox', { name: 'Search topics' });
    await topicSearch.fill('Shopify');
    await expect(
      sheet.getByRole('button', { name: /Shopify\s+\d+/ })
    ).toBeVisible();
    await expect(
      sheet.getByRole('button', { name: /Cloudflare\s+\d+/ })
    ).toHaveCount(0);
    await topicSearch.fill('');

    await page.keyboard.press('Shift+Tab');
    await expect(
      sheet.getByRole('button', { name: 'Close topic filters' })
    ).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(sheet).toBeHidden();
    await expect(page.locator('body')).not.toHaveCSS('overflow', 'hidden');
    await expect(topicTrigger).toBeFocused();

    await topicTrigger.click();
    const reopenedSheet = page.getByRole('dialog', { name: 'All topics' });
    const shopifyTopic = reopenedSheet.getByRole('button', {
      name: /Shopify\s+\d+/,
    });
    await shopifyTopic.click();
    await expect(reopenedSheet).toBeHidden();
    await expect(page.getByRole('status')).toContainText('posts found');

    await topicTrigger.click();
    const filteredSheet = page.getByRole('dialog', { name: 'All topics' });
    await expect(
      filteredSheet.getByRole('button', { name: /Shopify\s+\d+/ })
    ).toHaveAttribute('aria-pressed', 'true');
    const clearFilters = filteredSheet.getByRole('button', {
      name: 'Clear filters',
    });
    await clearFilters.focus();
    await page.keyboard.press('Tab');
    await expect(
      filteredSheet.getByRole('button', { name: 'Close topic filters' })
    ).toBeFocused();
    await page.keyboard.press('Shift+Tab');
    await expect(clearFilters).toBeFocused();
    await clearFilters.click();
    await expect(filteredSheet).toBeHidden();
    await expect(page.getByRole('status')).toContainText('posts found');

    await topicTrigger.click();
    await page
      .locator('.blog-topic-sheet__backdrop')
      .click({ position: { x: 4, y: 4 } });
    await expect(page.getByRole('dialog', { name: 'All topics' })).toBeHidden();
    await expect(page.locator('body')).not.toHaveCSS('overflow', 'hidden');
  }
});

test('clears a search-only filter from the mobile topic sheet', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/blog?q=container+units');

  const search = page.getByRole('combobox', {
    name: 'Search articles and topics',
  });
  await expect(search).toHaveValue('container units');

  await page.locator('.blog-category--overflow').click();
  const sheet = page.getByRole('dialog', { name: 'All topics' });
  const clearFilters = sheet.getByRole('button', { name: 'Clear filters' });
  await expect(clearFilters).toBeEnabled();
  await clearFilters.click();

  await expect(sheet).toBeHidden();
  await expect(search).toHaveValue('');
  await expect(page.getByRole('status')).toContainText('posts found');
});

test('respects reduced motion when opening the mobile topic sheet', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/blog');

  await page.locator('.blog-category--overflow').click();
  const sheet = page.getByRole('dialog', { name: 'All topics' });
  await expect(sheet).toBeVisible();

  const activeAnimations = await page
    .locator('.blog-topic-sheet')
    .evaluate((container) => {
      const panel = container.querySelector('.blog-topic-menu');
      return [...container.getAnimations(), ...panel.getAnimations()].length;
    });
  expect(activeAnimations).toBe(0);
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
