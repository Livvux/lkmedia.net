import { expect, test } from '@playwright/test';

test.use({ contextOptions: { reducedMotion: 'reduce' } });

for (const path of ['/fahrschule-webdesign', '/fahrschule-webdesign/agb', '/fahrschule-webdesign/danke', '/fahrschule-webdesign/onboarding']) {
  test(`${path} renders`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response?.ok()).toBe(true);
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
  });
}

test('onboarding without paid session shows no form', async ({ page }) => {
  await page.goto('/fahrschule-webdesign/onboarding?session_id=cs_test_unknown');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Bestellung nicht gefunden.');
  await expect(page.locator('form#onboarding')).toHaveCount(0);
});

test('package section is reachable from the hero and links to checkout and AGB', async ({ page }) => {
  await page.goto('/fahrschule-webdesign');
  await page.getByRole('link', { name: /Paket ansehen/ }).first().click();
  await expect(page).toHaveURL(/#preis$/);
  const preis = page.locator('#preis');
  await expect(preis.getByRole('heading', { level: 2 })).toBeInViewport();
  await expect(preis.getByRole('link', { name: /Weiter zur Zahlung bei Stripe|Gespräch vereinbaren/ })).toHaveAttribute(
    'href',
    /^(https:\/\/buy\.stripe\.com\/|\/kontakt#termin$)/,
  );
  await expect(preis.getByRole('link', { name: /AGB/ })).toHaveAttribute('href', '/fahrschule-webdesign/agb');
});

test('phone visitors can book a first call from the hero and still see the reference', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/fahrschule-webdesign');
  const booking = page.locator('.hero').getByRole('link', { name: /Erstgespräch buchen/ });
  await expect(booking).toBeInViewport();
  await expect(page.locator('.hero figcaption a[href="/cases/patricks-fahrschule"]')).toBeInViewport();
  await booking.click();
  await expect(page).toHaveURL(/\/kontakt#termin$/);
  await expect(page.locator('#termin [data-contact-calendar]')).toBeInViewport();
  await expect(page.locator('input[name=source]')).toHaveValue('/fahrschule-webdesign');
});

test('the driving school reference opens an enquiry for the driving school package', async ({ page }) => {
  await page.goto('/cases/patricks-fahrschule');
  const links = page.locator('main a', { hasText: 'Projekt anfragen' });
  await expect(links).toHaveCount(2);
  for (const link of await links.all()) {
    await expect(link).toHaveAttribute('href', '/kontakt?service=fahrschulweb#anfrage');
  }
  await links.first().click();
  await expect(page.locator('select[name=service]')).toHaveValue('fahrschulweb');
  await expect(page.locator('#anfrage h2')).toHaveText('Frage zum Fahrschul-Paket');
});

test('Mehrsprachigkeit ist überall als Extra beschrieben', async ({ page }) => {
  await page.goto('/fahrschule-webdesign');
  const kachel = page.locator('h3', { hasText: 'Mehrsprachig' }).locator('..');
  await expect(kachel).toContainText('Extra');
  const faq = page.locator('details', { hasText: 'Was kostet eine Website für eine Fahrschule?' });
  await expect(faq).toContainText('zusätzlich');
});

test('Demo-Link und Änderungsweg stehen auf der Seite', async ({ page }) => {
  await page.goto('/fahrschule-webdesign');
  await expect(page.getByRole('link', { name: /Demo ansehen/ }).first()).toHaveAttribute('href', 'https://fahrschule.lkmedia.net');
  const faq = page.locator('details', { hasText: 'später ändern?' });
  await expect(faq).toContainText('Änderungs-Link');
  await expect(faq).toContainText('Status');
  await expect(faq).toContainText('ohne Passwort');
});
