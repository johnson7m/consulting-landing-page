import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page, baseURL }) => {
  await page.route('**/*', route => {
    const request = route.request();
    return new URL(request.url()).origin === baseURL && request.method() === 'GET'
      ? route.continue() : route.abort();
  });
});

test('service prices, scope and fictional lines are available by keyboard without data transfer', async ({ page }) => {
  await page.goto('/ai-services/', { waitUntil: 'networkidle' });
  const requests = [];
  page.on('request', request => requests.push(request.url()));
  const offers = page.locator('main .offer');
  await expect(offers.locator('summary strong')).toHaveText([
    'Workflow diagnosis', 'Automation repair', 'Workflow implementation'
  ]);
  await expect(offers.locator('.price')).toHaveText(['$250', 'From $595', 'From $1,500']);
  for (const price of await offers.locator('.price').all()) await expect(price).toBeVisible();
  const example = page.locator('.quote-example');
  await expect(example).toContainText('12 lines received · 9 ready to price · 3 to check');
  for (const summary of await page.locator('main summary').all()) {
    await expect(summary.locator('..')).not.toHaveAttribute('open', '');
    await summary.focus();
    await page.keyboard.press('Enter');
    await expect(summary.locator('..')).toHaveAttribute('open', '');
  }
  await expect(offers.first()).toContainText('one paid diagnosis');
  await expect(offers.first()).toContainText('same workflow if you approve it within 30 days of diagnosis delivery');
  await expect(offers.locator('div > strong')).toHaveText([
    'About one week from kickoff', 'About two weeks from kickoff', 'About three to four weeks from kickoff'
  ]);
  await expect(example.locator('dt')).toHaveText(['04', '07', '11']);
  await expect(example.locator('dd')).toHaveText([
    'Confirm the suffix on part CX-104B.',
    'Ask for the missing quantity on CX-107.',
    'Confirm feet per roll for CX-111 before converting units.'
  ]);
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 860 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    for (const id of await example.locator('dt, dd span').all()) {
      expect(await id.evaluate(el => {
        const range = document.createRange();
        range.selectNodeContents(el);
        return range.getClientRects().length;
      })).toBe(1);
    }
  }
  expect(requests).toEqual([]);
});

test('service intake and pilot links select the intended purpose without a submission', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Services and pricing' }).click();
  await expect(page).toHaveURL('/ai-services/');
  await page.getByRole('link', { name: 'Discuss a workflow' }).click();
  await expect(page).toHaveURL('/help-desk/');
  await expect(page.locator('form[name=systems-help]')).toBeVisible();
  await expect(page.locator('[name=issue]')).toHaveValue('Another workflow');
  await page.goto('/products/start-desk/');
  await page.getByText('Register individual interest').click();
  await expect(page.locator('select[name=interest]')).toHaveValue('Recruiter Plus pilot');
  await page.goto('/#recruiter-pilot');
  await expect(page.locator('select[name=interest]')).toHaveValue('Recruiter Plus pilot');
  await page.goto('/products/start-desk/');
  await page.getByText('Register for pilot updates').click();
  await expect(page.locator('select[name=interest]')).toHaveValue('Shared workspace pilot');
});

test('fictional comparison and counts-only preview agree without uploads or network calls', async ({ page }) => {
  await page.goto('/products/reconcile/', { waitUntil: 'networkidle' });
  const requests = [];
  page.on('request', request => requests.push(request.url()));
  await expect(page.locator('#verdict')).toContainText('ambiguous');
  await page.locator('#advance').click();
  await expect(page.locator('#verdict')).toContainText('1 matched pair');
  await page.locator('.agent-summary summary').click();
  const text = await page.locator('#summary').innerText();
  expect(text).not.toMatch(/P-17|W-72|J-41|07:00/);
  expect(JSON.parse(text).counts).toMatchObject({ unchangedPairs: 1, leftOnly: 1, missingKeyRight: 1 });
  await page.locator('#advance').click();
  await expect(page.locator('#verdict')).toContainText('2 matched pairs');
  expect(JSON.parse(await page.locator('#summary').innerText()).hasExceptions).toBe(false);
  await page.locator('#reset').click();
  await expect(page.locator('#verdict')).toContainText('ambiguous');
  expect(requests).toEqual([]);
});

test('company, product and intake pages fit small screens', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  for (const path of ['/', '/products/reconcile/', '/products/start-desk/', '/ai-services/', '/help-desk/#ai-review']) {
    await page.goto(path);
    const menu = page.getByRole('button', { name: 'Menu' });
    await menu.click();
    await page.locator('.products-menu summary').click();
    await expect(page.getByRole('navigation', {name:'Main navigation'}).getByText('Matching example')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('.products-menu')).not.toHaveAttribute('open');
    await expect(page.locator('.products-menu summary')).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(menu).toHaveAttribute('aria-expanded', 'false');
    await expect(menu).toBeFocused();
    expect(await page.evaluate(() => document.documentElement.scrollWidth), path).toBeLessThanOrEqual(320);
  }
});

test('desk deep links, CSV imports and analytics preferences preserve saved starts', async ({ page }) => {
  await page.goto('/start-desk/#my-desk');
  await page.getByRole('button', { name: 'Import / export' }).click();
  const file = page.locator('input[type=file]');
  const csv = site => ({
    name: 'fictional.csv', mimeType: 'text/csv',
    buffer: Buffer.from('ref,site,start\nTEST-17,' + site + ',2026-12-10T07:00'),
  });
  await file.setInputFiles(csv('Dock A'));
  await expect(page.getByText(/1 imported/).first()).toBeVisible();
  await file.setInputFiles(csv('Changed site'));
  await expect(page.getByText(/1 existing references skipped/).first()).toBeVisible();
  for (const [hash, text] of [['worked-shift', 'Shift handoff'], ['tour', 'Start Desk quick tour'], ['closeout', 'Worked week · Friday']]) {
    await page.goto('/');
    await page.goto('/start-desk/#' + hash);
    await expect(page.getByText(text, { exact: true }).first()).toBeVisible();
  }
  await page.goto('/privacy/');
  await page.locator('[data-analytics-choice=no]').click();
  await page.locator('[data-analytics-settings]').first().click();
  await page.locator('[data-analytics-choice=yes]').click();
  await expect(page.locator('script[src*="googletagmanager"]')).toHaveCount(0);
  await page.goto('/start-desk/');
  await expect(page.getByLabel('Edit TEST-17')).toBeVisible();
  await expect(page.getByText('Dock A', { exact: true })).toBeVisible();
  expect(await page.evaluate(() => localStorage.getItem('visiblegap.start-desk.v1'))).toContain('TEST-17');
  await page.getByRole('button', { name: 'Import / export' }).click();
  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Export CSV' }).click();
  let content = '';
  for await (const chunk of await (await download).createReadStream()) content += chunk;
  expect(content).toContain('TEST-17');
  expect(content).toContain('Dock A');
});

test('the existing assessment still shows scores without sharing them', async ({ page }) => {
  const posts = [];
  page.on('request', request => { if (request.method() === 'POST') posts.push(request.url()); });
  await page.goto('/assessment/');
  await page.locator('[data-analytics-choice=no]').click();
  const questions = page.locator('.question');
  await expect(questions).toHaveCount(8);
  for (const question of await questions.all()) await question.getByRole('radio').first().check();
  await expect(page.locator('.result h2')).toContainText('Grade');
  await expect(page.locator('.result .lead')).toContainText('/100');
  expect(posts).toEqual([]);
});

test('legacy homepage anchors still reach the desk journey', async ({ page }) => {
  for (const id of ['workflow', 'pricing', 'contact']) {
    await page.goto('/#' + id);
    await expect(page).toHaveURL('/products/start-desk/#' + id);
    await expect(page.locator('#' + id)).toBeVisible();
  }
});

test('Netlify intake names, fields, receipts and consent remain available without submitting', async ({ page }) => {
  for (const [path, name, fields] of [
    ['/products/start-desk/#contact', 'branch-interest', 'email agency interest'],
    ['/consulting/', 'contact', 'name company email painPoints challenge'],
    ['/help-desk/', 'systems-help', 'email agency issue summary tools frequency timing'],
    ['/guides/', 'field-notes', 'noticeVersion email emailOptIn'],
    ['/assessment/', 'assessment', 'name company email businessType teamSize currentTools score grade gradeLabel topWeaknesses answerSummary'],
  ]) {
    await page.goto(path);
    const form = page.locator('form[name="' + name + '"]').first();
    await expect(form).toHaveCount(1);
    expect(await form.evaluate(el => el.hasAttribute('netlify') || el.dataset.netlify === 'true')).toBe(true);
    for (const key of fields.split(' ')) await expect(form.locator('[name="' + key + '"]')).toHaveCount(1);
    if (name === 'assessment') continue;
    const notes = name === 'field-notes';
    await expect(form).toHaveAttribute('action', notes ? '/field-notes-requested/' : '/branch-request-received/');
    await expect(form.locator('[name="form-name"]')).toHaveValue(name);
    if (notes) {
      const consent = form.locator('[name=emailOptIn]');
      await expect(consent).not.toBeChecked();
      await expect(consent).toHaveAttribute('required', '');
    }
  }
});

test('both workflow links lead to the same intake, validate and stay local', async ({ page }) => {
  await page.goto('/');
  const path = '/help-desk/#ai-review';
  await expect(page.getByRole('link', { name: 'Talk to us' })).toHaveAttribute('href', path);
  await page.getByRole('link', { name: 'Discuss a workflow' }).click();
  await expect(page).toHaveURL(path);
  const form = page.locator('form[name=systems-help]');
  await expect(form.locator('[name=issue]')).toHaveValue('AI workflow review');
  await form.getByRole('button').click();
  await expect(form.getByLabel('Work email')).toBeFocused();
  await form.getByLabel('Work email').fill('test@example.com');
  await form.getByLabel('Organization name').fill('Fictional');
  await form.locator('textarea').fill('Two lists disagree.');
  await form.getByRole('button').click();
  await expect(form.getByLabel('Tools involved')).toBeFocused();
  await form.getByLabel('Tools involved').fill('Excel and a client portal');
  await form.getByLabel('How often?').selectOption('Weekly');
  await form.getByRole('button').click();
  await expect(form.getByRole('status')).toContainText(
    process.env.VG_TEST_BUILT === '1' ? 'couldn’t confirm' : 'no request was sent'
  );
});

test('roster evidence and contact remain accessible without JavaScript', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ javaScriptEnabled: false });
  await page.goto(baseURL);
  await expect(page.locator('[data-roster=status]')).toHaveText('1 mismatch');
  await expect(page.locator('[data-roster=agencyStatus]')).toHaveText('Active');
  await expect(page.locator('#run-sample')).toBeHidden();
  await page.getByRole('link', { name: 'Discuss a workflow' }).click();
  await expect(page.locator('form[name=systems-help]')).toBeVisible();
  await page.close();
});

test('roster can be corrected and reset by keyboard, without movement or data transfer', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/', { waitUntil: 'networkidle' });
  await page.locator('[data-analytics-choice=no]').click();
  const button = page.locator('#run-sample');
  const line = page.locator('#moving-line');
  const original = await line.getAttribute('d');
  const requests = [];
  page.on('request', request => requests.push(request.url()));
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 860 });
    await page.getByRole('link', { name: 'See an example' }).focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('#roster')).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(button).toBeFocused();
    const pos = await button.boundingBox();
    const offset = await page.evaluate(() => window.scrollY);
    await page.keyboard.press('Enter');
    await expect(button).toBeFocused();
    await expect(button).toHaveAccessibleName('Reset example');
    await expect(page.locator('#result')).toContainText('24 of 24 aligned');
    await expect(page.locator('[data-roster=agencyStatus]')).toHaveText('Ended');
    await expect(line).not.toHaveAttribute('d', original);
    expect(await button.boundingBox()).toEqual(pos);
    expect(await page.evaluate(() => window.scrollY)).toEqual(offset);
    await page.keyboard.press('Space');
    await expect(line).toHaveAttribute('d', original);
    await expect(page.locator('#result')).toContainText('1 mismatch');
    await expect(button).toHaveAccessibleName('Run corrected sample');
  }
  expect(requests).toEqual([]);
});
