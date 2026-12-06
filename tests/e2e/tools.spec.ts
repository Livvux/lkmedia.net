import { expect, test } from '@playwright/test';

const SITE = 'https://lkmedia.net';
const pairs = ['', '/robots-txt-tester', '/robots-txt-generator', '/redirect-generator'].map((slug) => ({
  de: `/tools${slug}`,
  en: `/en/tools${slug}`,
}));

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
