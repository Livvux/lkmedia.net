import { expect, test } from '@playwright/test';

const guide = '/blog/openai-dots-chatgpt/';

test('German Dots guide links to every main heading and keeps its screenshot local', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  const response = await page.goto(guide);
  expect(response?.status()).toBe(200);
  const toc = page.getByRole('navigation', { name: 'Inhaltsverzeichnis' });
  const prose = page.locator('.post-prose');
  await expect(toc).toBeVisible();
  expect(await toc.evaluate((nav) => getComputedStyle(nav).position)).toBe('sticky');
  const navBox = await toc.boundingBox();
  const proseBox = await prose.boundingBox();
  expect(navBox?.x).toBeGreaterThan((proseBox?.x ?? 0) + (proseBox?.width ?? 0));

  const links = await toc.getByRole('link').evaluateAll((anchors) =>
    anchors.map((anchor) => anchor.getAttribute('href')),
  );
  expect(links).toEqual(await prose.locator('h2[id]').evaluateAll((headings) => headings.map(({ id }) => `#${id}`)));
  expect(new Set(links).size).toBe(links.length);
  expect(links.length).toBeGreaterThanOrEqual(7);

  await page.keyboard.press('Tab');
  const link = toc.getByRole('link', { name: 'Zeitplan und Ergebnisse kontrollieren' });
  await link.focus();
  await expect(link).toBeFocused();
  expect(await link.evaluate((a) => getComputedStyle(a).outlineStyle)).toBe('solid');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#zeitplan-und-ergebnisse-kontrollieren$/);

  const img = page.getByRole('img', { name: /^Nachgestelltes Beispiel, keine echte ChatGPT-Aufnahme/ });
  await expect(img).toHaveAttribute('src', '/images/blog/openai-dots-release-pruefung.webp');
  await img.scrollIntoViewIfNeeded();
  await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBe(1260);
  await expect(page.locator('figure').filter({ has: img }).locator('figcaption')).toContainText('keine echte ChatGPT-Aufnahme');
});

test('Dots guide puts its index above the article on mobile without horizontal page overflow', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(guide);
  const toc = page.getByRole('navigation', { name: 'Inhaltsverzeichnis' });
  const prose = page.locator('.post-prose');
  const navBox = await toc.boundingBox();
  const proseBox = await prose.boundingBox();
  expect(navBox?.y).toBeLessThan(proseBox?.y ?? 0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
});

test('unrelated articles do not get a table of contents by default', async ({ page }) => {
  await page.goto('/blog/kanzlei-website-kosten/');
  await expect(page.getByRole('navigation', { name: 'Inhaltsverzeichnis' })).toHaveCount(0);
  await expect(page.locator('.post-prose')).toBeVisible();
});
