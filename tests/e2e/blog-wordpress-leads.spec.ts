import { expect, test } from '@playwright/test';

const articles = [
  { path: '/blog/wordpress-betreuung-wechseln/', title: 'WordPress-Betreuung wechseln', cta: 'Technik-Check für Ihre WordPress-Website anfragen' },
  { path: '/blog/kontaktformular-sendet-nicht/', title: 'Kontaktformular sendet nicht', cta: 'Formularprüfung anfragen' },
];

for (const article of articles) {
  test(`${article.title} reaches the right enquiry form and preserves the source`, async ({ page, request }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    const response = await page.goto(article.path);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole('heading', { level: 1 })).toContainText(article.title);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', new RegExp(`^https://lkmedia\\.net${article.path}?$`));
    const sitemap = await (await request.get('/sitemap-0.xml')).text();
    expect(sitemap).toContain(`https://lkmedia.net${article.path.replace(/\/$/, '')}`);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    await page.getByRole('link', { name: article.cta, exact: true }).click();
    await expect(page.locator('#anfrage select[name="service"]')).toHaveValue('maintenance');
    await expect(page.locator('#anfrage input[name="source"]')).toHaveValue(article.path.replace(/\/$/, ''));
  });
}

test('the maintenance service links both practical guides', async ({ page }) => {
  await page.goto('/wartung');
  const panel = page.getByRole('complementary', { name: 'Ratgeber für bestehende Websites' });
  for (const article of articles) await expect(panel.locator(`a[href="${article.path}"]`)).toBeVisible();
});
