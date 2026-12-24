import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';

const pages = ['/', '/ai-services/', '/products/reconcile/', '/start-desk/', '/help-desk/', '/assessment/'];
const receipts = ['/assessment-thank-you/', '/field-notes-requested/', '/branch-request-received/'];
const production = 'https://visiblegap.com';

test.beforeEach(async ({ page, baseURL }) => {
  await page.route('**/*', route => {
    const req = route.request();
    return new URL(req.url()).origin === baseURL && req.method() === 'GET'
      ? route.continue() : route.abort();
  });
});

test('production output has the correct indexing, canonical URLs, assets and header policy', async ({ page }) => {
  const headers = readFileSync('dist/_headers', 'utf8');
  expect(headers).not.toMatch(/noindex/i);
  expect(headers).toContain("form-action 'self'");
  expect(headers).toContain('X-Content-Type-Options: nosniff');
  const sitemap = readFileSync('dist/sitemap.xml', 'utf8');
  const urls = Array.from(sitemap.matchAll(/<loc>(.*?)<\/loc>/g), m => m[1]);
  expect(new Set(urls).size).toBe(12);
  for (const path of pages) expect(urls).toContain(production + path);
  for (const url of urls) {
    const { origin, pathname } = new URL(url);
    expect(origin).toBe(production);
    expect((await page.goto(pathname)).status()).toBe(200);
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', url);
    await expect(page.locator('meta[name=robots][content*=noindex]')).toHaveCount(0);
    await expect(page.locator('a[href*="stripe.com"],script[src*="googletagmanager"]')).toHaveCount(0);
    if (pathname === '/privacy/') continue;
    const image = await page.locator('meta[property="og:image"]').getAttribute('content');
    expect(new URL(image).origin).toBe(production);
    expect(readFileSync('dist' + new URL(image).pathname).length).toBeGreaterThan(0);
  }
  for (const path of receipts) {
    expect(urls).not.toContain(production + path);
    await page.goto(path);
    await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', 'noindex');
  }
});

test('direct loads and reloads fit both narrow and wide screens', async ({ page }) => {
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  for (const width of [390, 1440]) {
    await page.setViewportSize({width, height: 900});
    for (const path of pages) {
      for (const load of [() => page.goto(path), () => page.reload()]) {
        expect((await load()).status()).toBe(200);
        await expect(page.locator('main').first()).toBeVisible();
        await page.evaluate(() => document.fonts.ready);
        expect(await page.evaluate(() => document.documentElement.scrollWidth), path).toBeLessThanOrEqual(width);
      }
    }
  }
  expect(errors).toEqual([]);
});

for (const [name, path, receipt] of [
  ['systems-help', '/help-desk/#ai-review', receipts[2]],
  ['contact', '/consulting/', receipts[2]],
  ['branch-interest', '/products/start-desk/#contact', receipts[2]],
  ['field-notes', '/guides/', receipts[1]],
  ['assessment', '/assessment/', receipts[0]],
]) {
  test(name + ': a single in-flight POST, recoverable error and correct receipt', async ({page, baseURL}) => {
    const posts = [];
    const wait = Promise.withResolvers();
    await page.route(baseURL + '/', async route => {
      const req = route.request();
      if (req.method() !== 'POST') return route.fallback();
      posts.push(new URLSearchParams(req.postData()));
      if (posts.length === 1) {
        await wait.promise;
        return route.fulfill({status: 503});
      }
      return route.fulfill({status: 200, body: 'synthetic'});
    });
    await page.goto(path);
    await page.locator('[data-analytics-choice=no]').click();
    if (name === 'assessment') {
      for (const q of await page.locator('.question').all()) await q.getByRole('radio').first().check();
      await expect(page.locator('.result h2')).toContainText('Grade');
      expect(posts).toHaveLength(0);
    }
    const form = page.locator('form[name="' + name + '"]:visible');
    await form.locator('[name=email]').fill('sample@example.invalid');
    for (const field of await form.locator('input[required]:not([type]),textarea[required]').all()) {
      await field.fill('Synthetic review');
    }
    if (name === 'systems-help') await form.locator('[name=frequency]').selectOption('Weekly');
    if (name === 'field-notes') await form.locator('[name=emailOptIn]').check();
    const submit = form.locator('button[type=submit]');
    await submit.click();
    await expect(submit).toBeDisabled();
    await form.evaluate(el => el.requestSubmit());
    await expect.poll(() => posts.length).toBe(1);
    wait.resolve();
    await expect(form).toContainText('couldn’t confirm');
    await expect(page).toHaveURL(path);
    await expect(form.locator('[name=email]')).toHaveValue('sample@example.invalid');
    await expect(submit).toBeEnabled();
    await submit.click();
    await expect(page).toHaveURL(receipt);
    expect(posts).toHaveLength(2);
    for (const post of posts) {
      expect(post.getAll('form-name')).toEqual([name]);
      expect(post.get('email')).toBe('sample@example.invalid');
      expect(post.has('answerSummary')).toBe(name === 'assessment');
      expect(post.has('emailOptIn')).toBe(name === 'field-notes');
    }
  });
}
