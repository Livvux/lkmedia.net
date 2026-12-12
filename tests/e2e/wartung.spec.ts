import { expect, test } from '@playwright/test';

test.use({ contextOptions: { reducedMotion: 'reduce' } });

test('/wartung renders studio layout, structured data and preselected enquiry form', async ({ page, request }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));

  const response = await page.goto('/wartung');
  expect(response?.status()).toBe(200);
  await expect(page.locator('html')).toHaveAttribute('lang', 'de');
  await expect(page.locator('body')).toHaveClass(/studio-page/);

  const h1 = page.locator('h1');
  await expect(h1).toHaveCount(1);
  await expect(h1).toContainText('WordPress-Wartung');
  await expect(page).toHaveTitle('WordPress-Wartung & Wartungsvertrag ab 90 €/Monat · lkmedia');
  await expect(page.locator('main')).toContainText('ab 90 € im Monat zzgl. USt.');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://lkmedia.net/wartung');
  await expect(page.locator('link[rel="alternate"][hreflang]')).toHaveCount(0);

  const types = await page.locator('script[type="application/ld+json"]').evaluateAll((scripts) =>
    scripts.flatMap((script) => {
      const parsed: unknown = JSON.parse(script.textContent ?? '{}');
      return (Array.isArray(parsed) ? parsed : [parsed]).map((entity) =>
        typeof entity === 'object' && entity !== null && '@type' in entity ? entity['@type'] : null,
      );
    }),
  );
  expect(types).toContain('Service');
  expect(types).toContain('FAQPage');
  expect(types).toContain('BreadcrumbList');

  const form = page.locator('#anfrage form');
  await expect(form.locator('select[name="service"]')).toHaveValue('maintenance');
  await expect(form.locator('input[name="source"]')).toHaveValue('/wartung');

  let posted: URLSearchParams | undefined;
  await page.route('**/api/contact', async (route) => {
    posted = new URLSearchParams(route.request().postData() ?? '');
    await route.fulfill({ status: 303, headers: { location: '/danke' }, body: '' });
  });
  await form.getByLabel('Name', { exact: true }).fill('Wartung Test');
  await form.getByLabel('E-Mail', { exact: true }).fill('wartung@example.test');
  await form.getByLabel('Nachricht', { exact: true }).fill('WordPress-Updates für unsere Firmenwebsite.');
  await form.getByRole('button', { name: 'Projektanfrage senden' }).click();
  await expect(page).toHaveURL(/\/danke$/);
  expect(posted?.get('service')).toBe('maintenance');
  expect(posted?.get('source')).toBe('/wartung');

  expect(await (await request.get('/sitemap-0.xml')).text()).toContain('https://lkmedia.net/wartung');
  expect(await (await request.get('/llms.txt')).text()).toContain('https://lkmedia.net/wartung');
  expect(errors).toEqual([]);
});

for (const width of [320, 390, 1440]) {
  test(`/wartung has no horizontal overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/wartung');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  });
}
