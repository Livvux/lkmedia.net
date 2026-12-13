import { expect, test } from '@playwright/test';

test('Winzer können denselben Besuch in beiden Entwürfen vergleichen', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/weingueter');
  await page.getByRole('link', { name: 'Entwürfe vergleichen' }).click();
  await page.getByRole('button', { name: 'Weine entdecken' }).click();
  await page.getByLabel('Wein auswählen').selectOption('Grauburgunder 2025');
  await expect(page.getByText(/Reife Birne/)).toBeVisible();
  await expect(page.getByText(/Weißer Pfirsich/)).toBeHidden();
  await page.getByRole('button', { name: 'Diesen Wein probieren' }).click();
  await page.getByLabel('Wunschtermin').selectOption('Samstag, 15 Uhr');
  await page.getByRole('combobox', { name: 'Gäste', exact: true }).selectOption('6 Personen');
  const summary = page.locator('output');
  await expect(summary).toHaveText(/6 Personen.*Samstag, 15 Uhr.*Grauburgunder 2025/);
  await expect(page.locator('main form')).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);

  await page.getByRole('radio', { name: 'lk media' }).press('ArrowLeft');
  await expect(page.getByRole('radio', { name: 'Basis-Website' })).toBeChecked();
  await expect(page.getByText(/Termin per E-Mail/)).toBeVisible();
  await expect(summary).toBeHidden();
  await page.getByRole('radio', { name: 'Basis-Website' }).press('ArrowRight');
  await expect(summary).toBeVisible();
  await expect(summary).toHaveText(/6 Personen.*Samstag, 15 Uhr.*Grauburgunder 2025/);
});

test('Entwurf und Neuentwicklung öffnen das Kontaktformular mit passender Vorauswahl', async ({ page }) => {
  await page.goto('/leistungen');
  await page.getByRole('main').getByRole('link', { name: /Websites für Weingüter/ }).click();
  await expect(page).toHaveURL(/\/weingueter$/);
  for (const [label, service] of [['Entwurf von lk media anfragen', 'winery'], ['Eigene Website besprechen', 'development']]) {
    await page.getByRole('link', { name: label }).click();
    await expect(page).toHaveURL(`/kontakt?service=${service}#anfrage`);
    await expect(page.locator('select[name="service"]')).toHaveValue(service);
    await expect(page.locator('input[name="source"]')).toHaveValue('/weingueter');
    await page.goBack();
  }
});

test('Der Vergleich bleibt ohne JavaScript bedienbar', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL, javaScriptEnabled: false });
  await page.goto('/weingueter');
  await page.getByRole('radio', { name: 'Weingut' }).press('ArrowRight');
  await expect(page.getByLabel('Wein auswählen')).toBeVisible();
  await page.getByRole('radio', { name: 'lk media' }).press('ArrowLeft');
  await expect(page.getByRole('heading', { name: 'Unsere Weinliste' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Entwurf von lk media anfragen' })).toBeVisible();
  await page.close();
});
