import { test, expect } from "@playwright/test";
test("filters preserve the collection and mobile menu exposes all seven departments", async ({
  page,
}) => {
  test.setTimeout(120000);
  await page.goto("/collections/sananga");
  await page.getByRole("button", { name: "Reject optional" }).click();
  const toggle = page.getByRole("button", { name: "Browse products" });
  await toggle.click();
  const shortcuts = page.getByRole("navigation", {
    name: "Browse products",
    exact: true,
  });
  await expect(shortcuts.getByRole("link")).toHaveCount(7);
  await expect(
    shortcuts.getByRole("link", { name: "Gift Shop" }),
  ).toHaveAttribute("href", "/collections/sananga?selection=gift-shop");
  await page.keyboard.press("Escape");
  await expect(toggle).toBeFocused();
  const rape = page.getByRole("button", { name: "Rapé", exact: true });
  await rape.click();
  await expect(page.getByRole("link", { name: "All Rapé" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(rape).toHaveAttribute("aria-expanded", "false");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole("button", { name: "Open menu" }).click();
  const menu = page.getByRole("navigation", { name: "Mobile navigation" });
  await expect(
    menu
      .getByRole("region", { name: "Product categories" })
      .locator(".mobile-department > summary"),
  ).toHaveCount(7);
  await menu
    .locator("summary")
    .filter({ hasText: /^Ceremonial Tea$/ })
    .click();
  await menu.getByRole("link", { name: "All Ceremonial Tea" }).click();
  await expect(page).toHaveURL(/collections\/ceremonial-tea$/);
});

test("department dropdown stays aligned with its navigation button", async ({ page }) => {
  await page.setViewportSize({ width: 1920, height: 940 });
  await page.goto("/collections/sananga");
  await page.getByRole("button", { name: "Reject optional" }).click();
  const trigger = page.getByRole("button", { name: "Mapacho", exact: true });
  await trigger.click();
  const panel = page.locator("#department-menu-mapacho");
  await expect(panel.getByRole("link", { name: "All Mapacho" })).toBeVisible();
  for (const width of [1920, 1280]) {
    await page.setViewportSize({ width, height: 940 });
    await expect.poll(async () => {
      const button = await trigger.boundingBox();
      const menu = await panel.boundingBox();
      if (!button || !menu) return Infinity;
      return Math.max(Math.abs(menu.x - button.x), Math.abs(menu.y - button.y - button.height));
    }).toBeLessThan(2);
  }
});
