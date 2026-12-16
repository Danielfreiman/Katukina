import { test, expect } from "@playwright/test";
test("filters preserve the collection and mobile menu exposes all seven departments", async ({
  page,
}) => {
  test.setTimeout(120000);
  await page.goto("/collections/sananga");
  await page.getByRole("button", { name: "Reject optional" }).click();
  const toggle = page.locator(".review-filter-trigger");
  await toggle.click();
  const shortcuts = page.getByRole("navigation", {
    name: "Filters",
    exact: true,
  });
  await expect(shortcuts.getByRole("link")).toHaveCount(7);
  await expect(
    shortcuts.getByRole("link", { name: "Gift Shop" }),
  ).toHaveAttribute("href", "/collections/sananga?selection=gift-shop");
  await page.keyboard.press("Escape");
  await expect(toggle).toBeFocused();
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole("button", { name: "Open menu" }).click();
  const menu = page.getByRole("navigation", { name: "Mobile navigation" });
  await expect(
    menu.getByRole("region", { name: "Product categories" }).getByRole("link"),
  ).toHaveCount(7);
  await menu.getByRole("link", { name: "Ceremonial Tea" }).click();
  await expect(page).toHaveURL(/collections\/ceremonial-tea$/);
});
