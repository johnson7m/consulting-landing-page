import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('homepage, sample, intake and product pages pass automated accessibility checks', async ({ page, baseURL }) => {
  await page.route('**/*', route => {
    const request = route.request();
    return new URL(request.url()).origin === baseURL && request.method() === 'GET'
      ? route.continue() : route.abort();
  });
  await page.setViewportSize({width: 390, height: 844});
  for (const path of ['/', '/ai-services/', '/products/start-desk/', '/products/reconcile/', '/help-desk/#ai-review', '/guides/', '/assessment/']) {
    await page.goto(path);
    if (path === '/ai-services/') {
      for (const summary of await page.locator('main summary').all()) await summary.click();
    }
    const { violations } = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
    expect(violations, path).toEqual([]);
  }
});

test('homepage reflows with a doubled root font size', async ({ page }) => {
  await page.goto('/');
  await page.addStyleTag({content: ':root { font-size: 200% }'});
  await page.evaluate(() => document.fonts.ready);
  for (const width of [320, 390, 640, 768, 1024, 1440]) {
    await page.setViewportSize({width, height: 900});
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    await expect(page.locator('.menu-switch')).toBeVisible();
    await expect(page.locator('.desk-link')).toBeVisible();
  }
});
