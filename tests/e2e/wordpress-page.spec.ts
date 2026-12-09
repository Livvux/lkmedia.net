import { expect, test } from '@playwright/test';

const pages = [
  { path: '/wordpress', lang: 'de', heading: 'WordPress-Webdesign aus Rastatt.', cta: 'WordPress-Projekt besprechen', contact: '/kontakt' },
  { path: '/en/wordpress', lang: 'en', heading: 'WordPress, built properly.', cta: 'Discuss your project', contact: '/en/contact' },
] as const;

const alternates = {
  de: 'https://lkmedia.net/wordpress',
  en: 'https://lkmedia.net/en/wordpress',
  'x-default': 'https://lkmedia.net/wordpress',
};

for (const { path, lang, heading, cta, contact } of pages) {
  test(`${path} renders headings, alternates and structured data`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.emulateMedia({ reducedMotion: 'reduce' });
    expect((await page.goto(path))?.status()).toBe(200);

    await expect(page.locator('html')).toHaveAttribute('lang', lang);
    const h1 = page.locator('h1');
    await expect(h1).toHaveCount(1);
    await expect(h1).toContainText(heading);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://lkmedia.net${path}`);
    for (const [hreflang, href] of Object.entries(alternates)) {
      await expect(page.locator(`link[rel="alternate"][hreflang="${hreflang}"]`)).toHaveAttribute('href', href);
    }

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

    if (lang === 'de') {
      await expect(page).toHaveTitle(/WordPress-Webdesign & Wartung aus Rastatt/);
      const proof = page.locator('section[aria-labelledby="sd-proof"]');
      const caseLink = proof.getByRole('link', { name: /StreamerLoft/ });
      await expect(caseLink).toHaveAttribute('href', '/cases/streamerloft');
      await expect(proof).toContainText('Unser eigenes WordPress-Projekt');
      expect((await page.request.get('/cases/streamerloft')).status()).toBe(200);
    }

    const form = page.locator('#anfrage form');
    await expect(form).toBeVisible();
    await expect(form.locator('select[name="service"]')).toHaveValue('wordpress');
    expect(errors).toEqual([]);
  });

  test(`${path} hero and header open the contact form with WordPress preselected`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(path);
    const enquiry = `${contact}?service=wordpress#anfrage`;
    await expect(page.locator('[data-site-header] .nav-cta')).toHaveAttribute('href', enquiry);
    await page.locator('main header').getByRole('link', { name: cta }).click();
    await expect(page).toHaveURL(new RegExp(`${contact}\\?service=wordpress#anfrage$`));
    const form = page.locator('#anfrage form');
    await expect(form.locator('select[name="service"]')).toHaveValue('wordpress');
    await expect(form.locator('input[name="source"]')).toHaveValue(path);
    await expect(page.locator('#anfrage h2')).toBeInViewport();
    await page.keyboard.press('Tab');
    // Erster Tab-Stopp nach dem Sprung: die direkte E-Mail, danach Termin und das erste Pflichtfeld.
    await expect(page.locator('#anfrage .contact-direct a').first()).toBeFocused();
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await expect(form.getByLabel('Name', { exact: true })).toBeFocused();
  });

  test(`${path} mobile menu contact link keeps WordPress preselected`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(path);
    await page.locator('[data-menu-toggle]').click();
    await page.locator('[data-menu-panel]').getByRole('link', { name: lang === 'en' ? 'Contact' : 'Kontakt' }).click();
    await expect(page).toHaveURL(new RegExp(`${contact}\\?service=wordpress#anfrage$`));
    await expect(page.locator('#anfrage select[name="service"]')).toHaveValue('wordpress');
  });

  for (const width of [390, 1440]) {
    test(`${path} has no horizontal overflow at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto(path);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    });
  }
}
