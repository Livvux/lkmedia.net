import { expect, test } from "@playwright/test";

const dots = "/blog/openai-dots-chatgpt/";
const photo = "/images/blog/openai-dots-avatar.jpg";
const demo = "/images/blog/openai-dots-release-pruefung.webp";

test("both editorial images open inline and Escape/backdrop restore focus", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(dots);
  const dialog = page.getByRole("dialog", { name: "Vergrößertes Bild" });
  const first = page.locator(`a[href="${photo}"]`).filter({ has: page.locator("img") });
  const second = page.locator(`a[href="${demo}"]`).filter({ has: page.locator("img") });
  await expect(first).toHaveAttribute("aria-haspopup", "dialog");
  await first.focus();
  await page.keyboard.press("Enter");
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("img")).toHaveAttribute("src", new RegExp(`${photo}$`));
  await expect(dialog.getByRole("button")).toBeFocused();
  await expect.poll(() => dialog.getByRole("img").evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(first).toBeFocused();
  await second.click();
  await expect(dialog.getByRole("img")).toHaveAttribute("src", new RegExp(`${demo}$`));
  await page.mouse.click(4, 4);
  await expect(dialog).toBeHidden();
  await expect(second).toBeFocused();
  expect(new URL(page.url()).pathname).toBe(dots);
});

test("mobile image fits the visible viewport and the close button remains usable", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 700 });
  await page.goto(dots);
  await page.locator(`a[href="${photo}"] img`).click();
  const dialog = page.getByRole("dialog");
  const img = dialog.getByRole("img");
  await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
  const box = await img.boundingBox();
  expect(box?.x).toBeGreaterThanOrEqual(0);
  expect((box?.x ?? 0) + (box?.width ?? 0)).toBeLessThanOrEqual(390);
  expect((box?.y ?? 0) + (box?.height ?? 0)).toBeLessThanOrEqual(700);
  expect(await page.locator("html").evaluate((el) => getComputedStyle(el).overflow)).toBe("hidden");
  await dialog.getByRole("button", { name: "Vergrößertes Bild schließen" }).click();
  await expect(dialog).toBeHidden();
  expect(await page.locator("html").evaluate((el) => getComputedStyle(el).overflow)).not.toBe("hidden");
});

test("unlinked case image is enhanced but route cards and external links are not intercepted", async ({ page }) => {
  await page.goto("/cases/cleo-coaching/");
  const cover = page.locator(".case-stage .print .lightbox-trigger");
  await expect(cover).toHaveCount(1);
  await cover.click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await page.goto("/cases/patricks-fahrschule/");
  await expect(page.getByRole("link", { name: "Projektwebsite ansehen" })).not.toHaveAttribute("aria-haspopup", "dialog");
  await page.goto("/cases/");
  const card = page.locator('a[href="/cases/patricks-fahrschule"]').filter({ has: page.locator("img") });
  await expect(card).toHaveCount(1);
  await expect(card).not.toHaveAttribute("aria-haspopup", "dialog");
  await card.click();
  await expect(page).toHaveURL(/\/cases\/patricks-fahrschule\/?$/);
});

test("existing image link remains usable when JavaScript is unavailable", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  try {
    const page = await context.newPage();
    await page.goto(dots);
    const link = page.locator(`a[href="${photo}"]`).filter({ has: page.locator("img") });
    await expect(link).toBeVisible();
    await expect(link).not.toHaveAttribute("aria-haspopup", "dialog");
    if (await link.getAttribute("target") === "_blank") {
      const [tab] = await Promise.all([page.waitForEvent("popup"), link.click()]);
      await tab.waitForLoadState();
      await expect(tab).toHaveURL(new RegExp(`${photo}$`));
    } else {
      await link.click();
      await expect(page).toHaveURL(new RegExp(`${photo}$`));
    }
  } finally {
    await context.close();
  }
});

test("English home is localized and sales demo links still open their sites", async ({ page }) => {
  await page.goto("/en/");
  const cover = page.locator('#arbeit img').locator("..");
  await expect(cover).toHaveAttribute("aria-label", /^Enlarge image:/);
  await cover.click();
  const dialog = page.getByRole("dialog", { name: "Enlarged image" });
  await expect(dialog).toBeVisible();
  await dialog.getByRole("button", { name: "Close enlarged image" }).click();
  await expect(dialog).toBeHidden();
  for (const product of ["docweb", "handwerk"]) {
    await page.goto(`/${product}/`);
    const demoLink = page.locator(`a[href^='https://${product}.lkmedia.net']`).filter({ has: page.locator("img") });
    await expect(demoLink).toHaveCount(1);
    await expect(demoLink).not.toHaveAttribute("aria-haspopup", "dialog");
  }
});

test("modified clicks retain the image link's native browser behavior", async ({ page }) => {
  await page.goto(dots);
  const link = page.locator(`a[href="${photo}"]`).filter({ has: page.locator("img") });
  await expect(link).toHaveAttribute("aria-haspopup", "dialog");
  const isApple = await page.evaluate(() => navigator.platform.includes("Mac"));
  const [tab] = await Promise.all([
    page.context().waitForEvent("page"),
    link.click({ modifiers: [isApple ? "Meta" : "Control"] }),
  ]);
  await tab.waitForLoadState();
  await expect(tab).toHaveURL(new RegExp(`${photo}$`));
  await expect(page.getByRole("dialog")).toBeHidden();
  await tab.close();
});
