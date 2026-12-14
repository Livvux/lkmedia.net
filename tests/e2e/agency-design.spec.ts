import { expect, test } from '@playwright/test';

test('homepage connects hero, services, work evidence and the project enquiry', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('.nav-brand-name')).toContainText('lk media');
  await expect(page.locator('.nav-logo')).toBeVisible();
  const hero = page.locator('main header.hero');
  await expect(hero.getByRole('heading', { level: 1 })).toHaveText('Webdesign aus Rastatt.');
  await hero.getByRole('link', { name: 'Leistungen ansehen' }).click();
  await expect(page.locator('#services-title')).toBeInViewport();
  await page.getByRole('link', { name: 'Website-Pakete und Preise' }).click();
  await expect(page).toHaveURL(/#pakete$/);
  await expect(page.locator('#pakete h2')).toBeInViewport();
  await expect(hero.locator('.credit')).toHaveAttribute('href', '/cases/klavierbau-milde');
  await expect(page.locator('#arbeiten article')).toHaveCount(3);
  await expect(page.locator('#arbeiten a[href="/cases"]')).toBeVisible();

  const services = page.locator('#leistungen');
  for (const [name, href] of [
    ['WordPress', '/wordpress'],
    ['WordPress-Wartung', '/wartung'],
    ['KI-Automatisierung', '/ki-automatisierung'],
    ['Webentwicklung', '/webentwicklung'],
    ['SEO & Optimierung', '/seo-rastatt'],
  ]) {
    await expect(services.getByRole('link', { name, exact: true })).toHaveAttribute('href', href);
  }
  await services.getByRole('link', { name: 'SEO & Optimierung', exact: true }).click();
  await expect(page).toHaveURL(/\/seo-rastatt$/);

  await page.goto('/');
  await page.locator('.nav-cta').click();
  await expect(page).toHaveURL(/\/kontakt#anfrage$/);
  await expect(page.locator('#anfrage h2')).toBeInViewport();
  await page.goto('/#vorhaben');
  await page.getByRole('button', { name: 'KI & Automation' }).click();
  await page.getByRole('link', { name: /KI-Ablauf besprechen/ }).click();
  await expect(page.locator('select[name=service]')).toHaveValue('ai');
  await expect(page).toHaveURL(/\/kontakt\?service=ai#anfrage$/);
  await expect(page.locator("#anfrage h2")).toBeInViewport();
  await page.goto('/');
  await page.locator('main section[aria-labelledby="close-title"]').getByRole('link', { name: '15-Minuten-Call buchen' }).click();
  await expect(page).toHaveURL(/\/kontakt#termin$/);
});

test('English homepage mirrors the German one without German-only offers', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const response = await page.goto('/en');
  expect(response?.status()).toBe(200);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Web design in Rastatt.');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://lkmedia.net/en');
  await expect(page.locator('#leistungen a[href="/en/ai-automation"]')).toHaveCount(1);
  await expect(page.locator('main a[href="/leistungen"]')).toHaveCount(0);
  // Case-Seiten sind deutsch und als solche markiert.
  const caseLinks = page.locator('#arbeiten article a[href^="/cases/"]');
  await expect(caseLinks).toHaveCount(3);
  await expect(caseLinks.first()).toHaveAttribute('hreflang', 'de');
  await expect(caseLinks.first()).toContainText('(in German)');
  await expect(page.locator('.nav-cta')).toHaveAttribute('href', '/en/contact#anfrage');
});

test('English WordPress enquiry opens with the chosen service', async ({ page }) => {
  await page.goto('/en#vorhaben');
  await page.getByRole('link', { name: /Discuss a WordPress project/ }).click();
  await expect(page).toHaveURL(/\/en\/contact\?service=wordpress#anfrage$/);
  await expect(page.locator('select[name=service]')).toHaveValue('wordpress');
});

test('the featured project follows the scroll position and rests with reduced motion', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  const image = page.locator('#arbeit img');
  const scale = () => image.evaluate(el => new DOMMatrix(getComputedStyle(el).transform).a);
  // Die Scroll-Timeline greift erst mit dem ersten Frame nach dem Laden.
  await expect.poll(scale).toBeGreaterThan(1);
  const start = await scale();
  await image.evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await expect.poll(scale).toBeLessThan(start);
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
  await expect.poll(scale).toBeCloseTo(start, 3);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(image).toHaveCSS('transform', 'none');
});

for (const { path, first } of [
  { path: '/', first: 'Sie schildern kurz Ziel und Ausgangslage.' },
  { path: '/en', first: 'You tell us briefly what you need.' },
]) {
  test(`${path} names the client proof once and fills the WordPress tab with the next steps`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(path);
    await expect(page.locator('#arbeiten blockquote')).toContainText('Wünsche, Änderungen und Fragen');
    await expect(page.locator('main blockquote')).toHaveCount(1);
    const steps = page.locator('#choice-wp .flow li');
    await expect(steps).toHaveCount(4);
    await expect(steps.first()).toHaveText(first);
    await expect(page.locator('#choice-wp .flow a')).toHaveAttribute('href', path === '/' ? '/wordpress' : '/en/wordpress');
  });
}

for (const path of ['/', '/en']) {
  test(`${path} shows the enquiry and studio visual in the first mobile screen`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator('.nav-cta')).toBeInViewport();
    await expect(page.locator('.credit')).toBeInViewport({ ratio: 0.99 });
    const image = page.locator('.hero picture img');
    await expect(image).toHaveJSProperty('complete', true);
    expect(await image.evaluate((img: HTMLImageElement) => img.currentSrc)).toContain('klavierbau-portrait.webp');
    await page.setViewportSize({ width: 1440, height: 900 });
    await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.currentSrc)).toContain('klavierbau-hero.webp');
    await expect(page.locator('.credit')).toBeInViewport({ ratio: 0.99 });
    await page.locator('.credit').click();
    await expect(page).toHaveURL(/\/cases\/klavierbau-milde$/);
  });
}

for (const { path, contact, links, label } of [
  { path: '/', contact: '/kontakt', links: ['/wordpress', '/ki-automatisierung', '/webentwicklung'], label: 'Web-Apps' },
  { path: '/en', contact: '/en/contact', links: ['/en/wordpress', '/en/ai-automation', '/en/web-development'], label: 'Web apps' },
]) {
  test(`${path} gives direct service links and keeps web app enquiries selected`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(path);
    for (const href of links) {
      await expect(page.locator(`#leistungen a[href="${href}"]`).first()).toBeVisible();
    }
    const choice = page.getByRole('button', { name: label, exact: true });
    await choice.click();
    await expect(choice).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('#choice-wp')).toBeHidden();
    await page.locator('#choice-dev .btn').click();
    await expect(page).toHaveURL(`${contact}?service=development#anfrage`);
    await expect(page.locator('select[name=service]')).toHaveValue('development');
    const company = page.locator('input[name=company]');
    await expect(company).toBeHidden();
    await page.locator('.extras summary').press('Enter');
    await expect(company).toBeVisible();
  });
}

test('narrow screens keep the menu button and brand in one row above the open menu', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  for (const width of [320, 361, 375, 390]) {
    await page.setViewportSize({ width, height: 760 });
    await page.locator('[data-menu-toggle]').click();
    const header = await page.locator('[data-site-header]').boundingBox();
    const menu = page.locator('[data-menu-panel]');
    await expect(menu).toBeVisible();
    await expect.poll(async () => (await menu.boundingBox())?.y, { message: `menu at ${width}px` }).toBe(header?.height);
    await page.keyboard.press('Escape');
  }
});
