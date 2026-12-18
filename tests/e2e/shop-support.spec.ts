import { expect, test } from '@playwright/test';

for (const width of [390, 1440]) {
  test(`shop support checks the source, clears stale drafts and keeps the enquiry separate at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const errors: string[] = [];
    const unexpected: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('request', (request) => {
      if (request.method() !== 'GET' || /TEST-10|example\.invalid/.test(request.url())) {
        unexpected.push(request.method());
      }
    });
    await page.goto('/ki-automatisierung');
    await page.getByRole('link', { name: 'Demo ausprobieren' }).click();
    await expect(page).toHaveURL(/#demo$/);
    const demo = page.locator('#demo');
    await expect(demo).toContainText('Simulation');
    const order = demo.getByRole('combobox', { name: 'Bestellung', exact: true });
    const sender = demo.getByRole('combobox', { name: 'Absender', exact: true });
    const check = demo.getByRole('button', { name: 'Bestellung prüfen' });
    const result = demo.getByRole('region', { name: 'Ergebnis der Prüfung' });
    const review = demo.getByRole('button', { name: 'Als geprüft markieren' });

    await check.press('Enter');
    await expect(result).toBeFocused();
    await expect(result).toContainText('Versandprotokoll · TEST-1042');
    await expect(result).toContainText('Ein Liefertermin ist noch nicht bestätigt');
    await page.keyboard.press('Tab');
    await expect(review).toBeFocused();
    await review.press('Enter');
    await expect(result).toContainText('Von Ihnen geprüft. Es wurde nichts versendet.');

    await sender.selectOption('noah@example.invalid');
    await expect(result).not.toContainText('TEST-1042');
    await expect(result.getByText(/Von Ihnen geprüft/)).toBeHidden();
    await check.click();
    await expect(result).toContainText('nicht sicher zuordnen');
    await expect(review).toBeHidden();
    await order.selectOption('TEST-1043');
    await check.click();
    await expect(result).toContainText('Bestellübersicht · TEST-1043');
    await expect(result).toContainText('Eine Versandbestätigung liegt uns noch nicht vor');

    for (const [number, from] of [['TEST-1043', ''], ['', 'mira@example.invalid'], ['TEST-9999', 'lea@example.invalid'], ['TEST-1044', 'lea@example.invalid']]) {
      await order.selectOption(number);
      await sender.selectOption(from);
      await check.click();
      await expect(result).toContainText(number === 'TEST-1044' ? 'widersprechen' : 'nicht sicher zuordnen');
      await expect(result).not.toContainText(/TEST-|Versand|Paketdienst|Guten Tag/);
      await expect(review).toBeHidden();
    }

    await demo.getByRole('link', { name: 'Pilotprojekt anfragen' }).click();
    await expect(page).toHaveURL(/#anfrage$/);
    const form = page.locator('#anfrage form');
    await expect(form).toHaveAttribute('action', '/api/contact');
    await expect(form.locator('select[name="service"]')).toHaveValue('ai');
    await expect(form.locator('input[name="source"]')).toHaveValue('/ki-automatisierung');
    await expect(form.locator('textarea[name="message"]')).toHaveValue('');
    expect(unexpected).toEqual([]);
    expect(errors).toEqual([]);
  });
}
