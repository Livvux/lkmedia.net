import { expect, test } from '@playwright/test';

const SITE = 'https://lkmedia.net';
const pairs = [
  ...['', '/robots-txt-tester', '/robots-txt-generator', '/redirect-generator', '/llms-txt-generator'].map((slug) => ({
    de: `/tools${slug}`,
    en: `/en/tools${slug}`,
  })),
  { de: '/tools/website-rechner', en: '/en/tools/website-break-even' },
  { de: '/tools/automatisierungsrechner', en: '/en/tools/automation-calculator' },
  { de: '/tools/ki-crawler', en: '/en/tools/ai-crawlers' },
];

test('tools exist in both languages with canonical, hreflang, switch, sitemap and no script errors', async ({ page, request }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  const sitemap = await (await request.get('/sitemap-0.xml')).text();
  for (const pair of pairs) {
    for (const [lang, path] of Object.entries(pair) as ['de' | 'en', string][]) {
      const other = lang === 'de' ? 'en' : 'de';
      expect((await page.goto(path))?.status(), path).toBe(200);
      await expect(page.locator('html')).toHaveAttribute('lang', lang);
      await expect(page.locator('body')).toHaveClass(/studio-page/);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `${SITE}${path}`);
      await expect(page.locator(`link[rel="alternate"][hreflang="${other}"]`)).toHaveAttribute('href', `${SITE}${pair[other]}`);
      await expect(page.locator(`a[hreflang="${other}"][href="${pair[other]}"]`).first()).toBeAttached();
      expect(sitemap, path).toContain(`<loc>${SITE}${path}</loc>`);
    }
  }
  expect(errors).toEqual([]);
});

test('tools are linked from the footer, llms.txt and the migration guides', async ({ page, request }) => {
  await page.goto('/');
  await expect(page.locator('footer a[href="/tools"]')).toBeVisible();
  await page.goto('/en');
  await expect(page.locator('footer a[href="/en/tools"]')).toBeVisible();
  const llms = await (await request.get('/llms.txt')).text();
  expect(llms).toContain('https://lkmedia.net/tools)');
  expect(llms).toContain('https://lkmedia.net/en/tools)');
  await page.goto('/seo-rastatt');
  await expect(page.locator('main a[href="/tools/robots-txt-tester"]')).toBeVisible();
  await page.goto('/anleitungen/wordpress-zu-nextjs');
  await expect(page.locator('a[href="/tools/redirect-generator#next"]')).toBeVisible();
  await page.goto('/en/guides/wordpress-to-astro');
  await expect(page.locator('a[href="/en/tools/redirect-generator#nginx"]')).toBeVisible();
});

test('robots.txt tester evaluates pasted rules per crawler', async ({ page }) => {
  await page.goto('/tools/robots-txt-tester');
  const row = (bot: string) => page.locator(`tr[data-bot="${bot}"]`);
  // The worked example is rendered at build time and stays correct once the script runs.
  await expect(page.locator('#robots-summary')).toHaveText('18 von 20 KI-Crawlern dürfen / abrufen.');
  await expect(row('GPTBot')).toContainText('Gesperrt');
  await expect(row('GPTBot')).toContainText('Zeile 7: Disallow: / (eigene Gruppe)');

  await page.locator('#robots-text').fill('User-agent: *\nDisallow: /intern/\n\nUser-agent: ClaudeBot\nAllow: /');
  await page.locator('#robots-path').fill('https://example.com/intern/plan');
  await expect(page.locator('#robots-summary')).toHaveText('1 von 20 KI-Crawlern dürfen /intern/plan abrufen.');
  await expect(row('ClaudeBot')).toContainText('Erlaubt');
  await expect(row('ClaudeBot')).toContainText('Zeile 5: Allow: / (eigene Gruppe)');
  await expect(row('GPTBot')).toContainText('Zeile 2: Disallow: /intern/ (Gruppe *)');

  await expect(page.locator('#robots-custom')).toBeHidden();
  await page.locator('#robots-agent').fill('Googlebot');
  await expect(page.locator('#robots-custom')).toContainText('Googlebot');
  await expect(page.locator('#robots-custom')).toContainText('Gesperrt');
});

test('robots.txt generator writes the file and hands it to the tester', async ({ page }) => {
  await page.goto('/en/tools/robots-txt-generator');
  const output = page.locator('#robots-output');
  await expect(output).toHaveText('User-agent: *\nAllow: /\n');
  await page.getByRole('button', { name: 'Block AI training' }).click();
  await page.getByLabel(/WordPress/).check();
  await page.getByLabel(/Sitemap URL/).fill('not a url');
  await expect(output).toContainText('User-agent: GPTBot\nUser-agent: ClaudeBot\n');
  await expect(output).toContainText('Disallow: /\n\nUser-agent: *\nDisallow: /wp-admin/\nAllow: /wp-admin/admin-ajax.php\n');
  await expect(output).not.toContainText('OAI-SearchBot');
  await expect(output).not.toContainText('Sitemap');
  await expect(page.locator('#robots-skipped')).toContainText('not a url');
  expect(decodeURIComponent((await page.locator('#robots-save').getAttribute('href')) ?? '')).toContain('User-agent: GPTBot');

  await page.getByRole('link', { name: 'Check in the tester' }).click();
  await expect(page).toHaveURL('/en/tools/robots-txt-tester');
  await expect(page.locator('#robots-text')).toHaveValue(/User-agent: GPTBot/);
  await expect(page.locator('tr[data-bot="GPTBot"]')).toContainText('Blocked');
  await expect(page.locator('tr[data-bot="OAI-SearchBot"]')).toContainText('Allowed');
});

test('redirect generator writes each target and reports rejected lines', async ({ page }) => {
  await page.goto('/tools/redirect-generator#next');
  const output = page.locator('#redirect-output');
  await expect(page.getByLabel('Next.js')).toBeChecked();
  await expect(output).toContainText("{ source: '/ueber-uns', destination: '/ueber', permanent: true },");
  await expect(page.locator('[data-note="next"]')).toBeVisible();
  await expect(page.locator('[data-note="apache"]')).toBeHidden();

  await page.locator('textarea[name="pairs"]').fill('/a/ /b\n/a;} /c\n/b /a');
  await page.getByLabel('nginx').check();
  await expect(page.locator('#redirect-count')).toHaveText('Noch kein gültiges Paar.');
  await expect(output).toHaveText('');
  await expect(page.locator('#redirect-problems')).toContainText('Zeile 1: Diese Weiterleitung führt im Kreis');
  await expect(page.locator('#redirect-problems')).toContainText('Zeile 2: Erwartet werden genau zwei Spalten');

  await page.locator('textarea[name="pairs"]').fill('/alt.html\t/neu');
  await expect(output).toHaveText('location = /alt.html { return 301 /neu; }\nlocation = /alt.html/ { return 301 /neu; }');
  await page.getByLabel('Apache (.htaccess)').check();
  await expect(output).toHaveText('RedirectMatch 301 "^/alt\\.html/?$" "/neu"');
});

test('tool enquiries preselect the service and keep the tool as lead source', async ({ page }) => {
  await page.goto('/tools/robots-txt-tester');
  await page.getByRole('link', { name: 'Website prüfen lassen' }).click();
  await expect(page).toHaveURL(/\/kontakt\?service=seo#anfrage$/);
  await expect(page.locator('select[name="service"]')).toHaveValue('seo');
  await expect(page.locator('input[name="source"]')).toHaveValue('/tools/robots-txt-tester');
});

test('AI crawler list shows every token with its source and deep-link anchor', async ({ page }) => {
  await page.goto('/en/tools/ai-crawlers#oai-searchbot');
  await expect(page.locator('tr[data-bot]')).toHaveCount(20);
  const row = page.locator('tr#oai-searchbot');
  await expect(row).toContainText('not shown in ChatGPT search answers');
  await expect(row.locator('a[href="https://developers.openai.com/api/docs/bots"]')).toHaveText('OpenAI');
  await expect(page.locator('tr#perplexity-user')).toContainText('may be bypassed');
  await expect(page.getByText('Runs in your browser')).toHaveCount(0);
  await page.goto('/tools/ki-crawler');
  await expect(page.locator('tr#gptbot')).toContainText('wird beachtet');
});

test('llms.txt generator writes a valid file and the validator flags broken lines', async ({ page }) => {
  await page.goto('/tools/llms-txt-generator');
  const output = page.locator('#llms-output');
  await expect(output).toContainText('# Beispiel Bäckerei\n\n> Brot und Gebäck');
  await expect(page.locator('#llms-build-summary')).toHaveText('Gültig. Abschnitte: 2, Links: 3, Hinweise: 0.');
  // The build-time example shows one error and two notes before the script runs.
  await expect(page.locator('#llms-check-summary')).toHaveText('Fehler: 1, Hinweise: 2.');
  await expect(page.locator('#llms-check-problems')).toContainText('Zeile 7: Listeneinträge in H2-Abschnitten');

  await page.getByLabel(/Name der Website/).fill('');
  await page.locator('textarea[name="links"]').fill('Start | https://example.com/\nkaputt | /relativ');
  await expect(page.locator('#llms-build-summary')).toHaveText('Fehler: 1, Hinweise: 0.');
  await expect(page.locator('#llms-build-problems')).toContainText('Links-Zeile 2 nicht übernommen');

  await page.getByLabel(/Name der Website/).fill('Neu');
  await page.getByRole('link', { name: 'Unten prüfen' }).click();
  await expect(page.locator('#llms-text')).toHaveValue(/^# Neu/);
  await expect(page.locator('#llms-check-summary')).toHaveText('Gültig. Abschnitte: 1, Links: 1, Hinweise: 0.');

  await page.locator('#llms-text').fill('Kein Titel');
  await expect(page.locator('#llms-check-summary')).toHaveAttribute('data-ok', 'false');
});

for (const [service, path, result, interest] of [
  ['/ki-automatisierung', '/tools/automatisierungsrechner', '16', 'ai'],
  ['/webentwicklung', '/tools/website-rechner', '4', 'development'],
] as const) {
  test(`${path} calculates locally and attributes the inquiry`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(service);
    await page.locator(`main a[href="${path}"]`).click();
    await expect(page.locator('#total')).toHaveText(result);
    const field = page.locator('#calculator input').first();
    await field.fill('0');
    await expect(page.locator('#total')).toHaveText('–');
    await field.fill(interest === 'ai' ? '60' : '3000');
    await expect(page.locator('#total')).toHaveText(interest === 'ai' ? '8' : '2');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
    await page.locator('#calculator a').click();
    await expect(page.locator('select[name="service"]')).toHaveValue(interest);
    await expect(page.locator('input[name="source"]')).toHaveValue(path);
  });
}
