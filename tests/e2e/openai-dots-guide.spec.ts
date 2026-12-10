import { expect, test } from '@playwright/test';

const guide = '/blog/openai-dots-chatgpt/';

test('German Dots guide links to every main heading and keeps its screenshot local', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  const response = await page.goto(guide);
  expect(response?.status()).toBe(200);
  const toc = page.getByRole('navigation', { name: 'Inhaltsverzeichnis' });
  const prose = page.locator('.post-prose');
  await expect(toc).toBeVisible();
  expect(await toc.evaluate((nav) => getComputedStyle(nav.parentElement as Element).position)).toBe('sticky');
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
  // Eingeklappt, damit der Artikel auf dem ersten Bildschirm beginnt; ein Tipp öffnet die Liste.
  await expect(toc.getByRole('link').first()).toBeHidden();
  expect(proseBox?.y ?? 0).toBeLessThan(844);
  await toc.locator('summary').click();
  await expect(toc.getByRole('link').first()).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
});

test('long articles get the index, the active section and the topic offer beside the text', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/blog/kanzlei-website-kosten/');
  const toc = page.getByRole('navigation', { name: 'Inhaltsverzeichnis' });
  await expect(toc).toBeVisible();
  await expect(page.locator('.post-side .side-offer')).toHaveAttribute('href', '/anwaelte');
  const second = page.locator('.post-prose h2[id]').nth(1);
  const id = await second.getAttribute('id');
  // Wie nach einem Klick im Verzeichnis: die Überschrift landet an ihrem scroll-margin.
  await second.evaluate((el) => el.scrollIntoView({ block: 'start', behavior: 'instant' }));
  await expect(toc.locator(`a[href="#${id}"]`)).toHaveAttribute('aria-current', 'true');
  await expect(toc.locator('a[aria-current]')).toHaveCount(1);
});
