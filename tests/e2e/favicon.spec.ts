import { expect, test } from '@playwright/test';

test('LK Media advertises one square brand icon on all public layouts', async ({ page, request }) => {
  for (const path of ['/', '/en', '/cases/eichhoernchenberger']) {
    expect((await page.goto(path))?.status()).toBe(200);
    const icon = page.locator('head link[rel~="icon"]');
    await expect(icon).toHaveCount(1);
    await expect(icon).toHaveAttribute('href', '/favicon.png');
    await expect(icon).toHaveAttribute('sizes', '96x96');
    await expect(icon).toHaveAttribute('type', 'image/png');
  }

  const png = await request.get('/favicon.png');
  expect(png.ok()).toBe(true);
  expect(png.headers()['content-type']).toMatch(/^image\/png/);
  const data = await png.body();
  expect(data.subarray(0, 8).toString('hex')).toBe('89504e470d0a1a0a');
  expect(data.readUInt32BE(16)).toBe(96);
  expect(data.readUInt32BE(20)).toBe(96);

  const ico = await request.get('/favicon.ico');
  expect(ico.ok()).toBe(true);
  const fallback = await ico.body();
  expect(fallback.subarray(0, 4).toString('hex')).toBe('00000100');
  expect(fallback.readUInt16LE(4)).toBeGreaterThan(1);
});
