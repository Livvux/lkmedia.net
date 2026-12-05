import { test, expect } from '@playwright/test';

test('home renders', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle('SEO-Agentur & Webdesign Rastatt: WordPress & KI · lkmedia');
  await page.goto('/en');
  await expect(page).toHaveTitle('Websites, WordPress & AI systems for growing businesses');
});
