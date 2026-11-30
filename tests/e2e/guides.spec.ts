import { expect, test } from '@playwright/test';

const SITE = 'https://lkmedia.net';
const pairs = [
  { de: '/anleitungen', en: '/en/guides' },
  { de: '/anleitungen/astro-oder-nextjs', en: '/en/guides/astro-or-nextjs' },
  { de: '/anleitungen/wordpress-zu-astro', en: '/en/guides/wordpress-to-astro' },
  { de: '/anleitungen/wordpress-zu-nextjs', en: '/en/guides/wordpress-to-nextjs' },
];

test('guides exist in both languages with matching canonical, hreflang, switch and sitemap', async ({ page, request }) => {
  const sitemap = await (await request.get('/sitemap-0.xml')).text();
  for (const pair of pairs) {
    for (const [lang, path] of Object.entries(pair) as ['de' | 'en', string][]) {
      const other = lang === 'de' ? 'en' : 'de';
      expect((await page.goto(path))?.status(), path).toBe(200);
      await expect(page.locator('html')).toHaveAttribute('lang', lang);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `${SITE}${path}`);
      await expect(page.locator(`link[rel="alternate"][hreflang="${other}"]`)).toHaveAttribute('href', `${SITE}${pair[other]}`);
      await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveAttribute('href', `${SITE}${pair.de}`);
      await expect(page.locator(`a[hreflang="${other}"][href="${pair[other]}"]`).first()).toBeAttached();
      expect(sitemap, path).toContain(`<loc>${SITE}${path}</loc>`);
    }
  }
});

test('unknown guide URLs stay 404 instead of redirecting', async ({ request }) => {
  for (const path of ['/en/guides/unknown', '/anleitungen/unbekannt']) {
    const response = await request.get(path, { maxRedirects: 0 });
    expect(response.status(), path).toBe(404);
  }
});

test('migration guides show the logo row with accessible names', async ({ page }) => {
  await page.goto('/anleitungen/wordpress-zu-astro');
  await expect(page.getByRole('img', { name: 'WordPress → Astro' })).toBeVisible();
  await page.goto('/en/guides/astro-or-nextjs');
  await expect(page.getByRole('img', { name: 'Astro / Next.js' })).toBeVisible();
});
