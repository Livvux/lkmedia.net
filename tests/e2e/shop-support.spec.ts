import { expect, test } from '@playwright/test';

for (const [width, lang] of [[390, 'de'], [1440, 'de'], [390, 'en'], [1440, 'en']] as const) {
  test(`${lang} shop support checks the source, clears stale drafts and keeps the enquiry separate at ${width}px`, async ({ page }) => {
    const en = lang === 'en';
    const path = en ? '/en/ai-automation' : '/ki-automatisierung';
    const mismatch = en ? 'can’t reliably match' : 'nicht sicher zuordnen';
    const conflict = en ? 'records disagree' : 'widersprechen';
    const reviewed = en ? 'Reviewed by you. Nothing was sent.' : 'Von Ihnen geprüft. Es wurde nichts versendet.';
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
    await page.goto(path);
    await page.getByRole('link', { name: en ? 'Try the demo' : 'Demo ausprobieren' }).click();
    await expect(page).toHaveURL(/#demo$/);
    const demo = page.locator('#demo');
    await expect(demo).toContainText(en ? 'simulation' : 'Simulation');
    const order = demo.getByRole('combobox', { name: en ? 'Order number' : 'Bestellung', exact: true });
    const sender = demo.getByRole('combobox', { name: en ? 'Sender' : 'Absender', exact: true });
    const check = demo.getByRole('button', { name: en ? 'Check order' : 'Bestellung prüfen' });
    const result = demo.getByRole('region', { name: en ? 'Review result' : 'Ergebnis der Prüfung' });
    const review = demo.getByRole('button', { name: en ? 'Mark as reviewed' : 'Als geprüft markieren' });

    await check.press('Enter');
    await expect(result).toBeFocused();
    await expect(result).toContainText(en ? 'Shipping log · TEST-1042' : 'Versandprotokoll · TEST-1042');
    await expect(result).toContainText(en ? 'A delivery date has not been confirmed.' : 'Ein Liefertermin ist noch nicht bestätigt');
    await page.keyboard.press('Tab');
    await expect(review).toBeFocused();
    await review.press('Enter');
    await expect(result.getByText(reviewed)).toBeVisible();

    await sender.selectOption('noah@example.invalid');
    await expect(result).not.toContainText('TEST-1042');
    await expect(result.locator('#test-reply')).toBeEmpty();
    await expect(result.getByText(reviewed)).toBeHidden();
    await check.click();
    await expect(result).toContainText(mismatch);
    await expect(review).toBeHidden();
    await order.selectOption('TEST-1043');
    await check.click();
    await expect(result).toContainText(en ? 'Order summary · TEST-1043' : 'Bestellübersicht · TEST-1043');
    await expect(result).toContainText(en ? 'We don’t have confirmation of dispatch yet.' : 'Eine Versandbestätigung liegt uns noch nicht vor');

    for (const [number, from] of [['TEST-1043', ''], ['', 'mira@example.invalid'], ['TEST-9999', 'lea@example.invalid'], ['TEST-1044', 'lea@example.invalid']]) {
      await order.selectOption(number);
      await sender.selectOption(from);
      await check.click();
      await expect(result).toContainText(number === 'TEST-1044' ? conflict : mismatch);
      await expect(result).not.toContainText(/TEST-|Versand|Paketdienst|Guten Tag|Shipping log|Order summary/);
      await expect(result.locator('#test-reply')).toBeEmpty();
      await expect(review).toBeHidden();
    }

    await demo.getByRole('link', { name: en ? 'Discuss a pilot' : 'Pilotprojekt anfragen' }).click();
    await expect(page).toHaveURL(/#anfrage$/);
    const form = page.locator('#anfrage form');
    await expect(form).toHaveAttribute('action', '/api/contact');
    await expect(form.locator('select[name="service"]')).toHaveValue('ai');
    await expect(form.locator('input[name="lang"]')).toHaveValue(lang);
    await expect(form.locator('input[name="source"]')).toHaveValue(path);
    await expect(form.locator('textarea[name="message"]')).toHaveValue('');
    expect(unexpected).toEqual([]);
    expect(errors).toEqual([]);
  });
}
