import { expect, test } from '@playwright/test';

test('built contact form sends with runtime keys and redirects directly to /danke', async ({ page, request }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.route('**/*', route => new URL(route.request().url()).origin === 'http://localhost:4327' ? route.continue() : route.abort());
  await page.goto('/anwaelte');
  await page.getByRole('main').getByRole('link', { name: 'Projekt starten', exact: true }).first().click();
  await expect(page).toHaveURL(/\/kontakt\?service=development#anfrage$/);
  await expect(page.locator('form[action="/api/contact"] select[name="service"]')).toHaveValue('development');
  await expect(page.locator('input[name="source"]')).toHaveValue('/anwaelte');
  await expect(page.locator('.cf-turnstile')).toHaveAttribute('data-sitekey', 'local_public_fixture');
  await expect(page.locator('script[src="https://challenges.cloudflare.com/turnstile/v0/api.js"]')).toHaveCount(1);
  await page.locator('[name="name"]').fill('Contact fixture');
  await page.locator('[name="email"]').fill('contact@example.test');
  await expect(page.locator('[name="discovery"]')).toBeHidden();
  await page.getByText('Weitere Angaben (optional)').click();
  await page.getByLabel('Wie haben Sie uns gefunden? (optional)').selectOption('chatgpt');
  await page.locator('[name="message"]').fill('Isolated runtime delivery check');
  await page.locator('form[action="/api/contact"]').evaluate(form => {
    const input = document.createElement('input');
    input.type = 'hidden'; input.name = 'cf-turnstile-response'; input.value = 'local_captcha_token';
    form.append(input);
  });
  const response = page.waitForResponse(r => r.url().endsWith('/api/contact'));
  await page.locator('#contact-submit').click();
  expect((await response).status()).toBe(303);
  await expect(page).toHaveURL('http://localhost:4327/danke');
  const state = await (await request.get('http://localhost:4328/state')).json();
  expect(state.mail).toContainEqual(expect.objectContaining({ subject: 'Projektanfrage: Contact fixture ()', text: expect.stringContaining('Isolated runtime delivery check') }));
  expect(state.mail).toContainEqual(expect.objectContaining({ text: expect.stringMatching(/^Anfrage-ID: [a-f0-9]{12}\nAngebotsseite: \/anwaelte/) }));
  expect(state.mail).toContainEqual(expect.objectContaining({ text: expect.stringContaining('Angebotsseite: /anwaelte') }));
  expect(state.mail).toContainEqual(expect.objectContaining({ text: expect.stringContaining('Herkunft (Selbstauskunft): ChatGPT') }));
  expect(errors).toEqual([]);
});

test('English service page preselects its service and lands on /en/thanks', async ({ page, request }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.route('**/*', route => new URL(route.request().url()).origin === 'http://localhost:4327' ? route.continue() : route.abort());
  await page.goto('/en/wordpress');
  const form = page.locator('form[action="/api/contact"]');
  await expect(form.locator('select[name="service"]')).toHaveValue('wordpress');
  await form.locator('[name="name"]').fill('English fixture');
  await form.locator('[name="email"]').fill('english@example.test');
  await form.locator('[name="message"]').fill('English runtime delivery check');
  await form.evaluate(element => {
    const input = document.createElement('input');
    input.type = 'hidden'; input.name = 'cf-turnstile-response'; input.value = 'local_captcha_token';
    element.append(input);
  });
  const response = page.waitForResponse(r => r.url().endsWith('/api/contact'));
  await page.locator('#contact-submit').click();
  expect((await response).status()).toBe(303);
  await expect(page).toHaveURL('http://localhost:4327/en/thanks');
  const state = await (await request.get('http://localhost:4328/state')).json();
  const mail = expect.objectContaining({ text: expect.stringMatching(/Angebotsseite: \/en\/wordpress\nAnliegen: WordPress\nSprache: en[\s\S]*English runtime delivery check/) });
  expect(state.mail).toContainEqual(mail);
  expect(errors).toEqual([]);
});

test('Anfrage zum Weingut-Entwurf enthält Angebotsseite und Entwurfsnamen', async ({ request, baseURL }) => {
  const response = await request.post('/api/contact', {
    headers: { Origin: new URL(baseURL!).origin },
    form: {
      name: 'Weingut Test', email: 'weingut@example.test', message: 'Anpassung für unser Weingut',
      source: '/weingueter', service: 'winery', 'cf-turnstile-response': 'local_captcha_token',
    },
    maxRedirects: 0,
  });
  expect(response.status()).toBe(303);
  const state = await (await request.get('http://localhost:4328/state')).json();
  expect(state.mail).toContainEqual(expect.objectContaining({
    text: expect.stringContaining('Angebotsseite: /weingueter\nAnliegen: Weingut – Entwurf „Kalkrain“ anpassen'),
  }));
});

test('Anfrage zur Fahrschule enthält Paket und Angebotsseite in der Testmail', async ({ request, baseURL }) => {
  const response = await request.post('/api/contact', {
    headers: { Origin: new URL(baseURL!).origin },
    form: {
      name: 'Fahrschule Test', email: 'filiale@example.test', message: 'Wie hinterlegen wir die Theoriezeiten?',
      source: '/fahrschule-webdesign', service: 'fahrschulweb', 'cf-turnstile-response': 'local_captcha_token',
    },
    maxRedirects: 0,
  });
  expect(response.status()).toBe(303);
  const state = await (await request.get('http://localhost:4328/state')).json();
  expect(state.mail).toContainEqual(expect.objectContaining({
    text: expect.stringContaining('Angebotsseite: /fahrschule-webdesign\nAnliegen: Fahrschul-Paket'),
  }));
});
