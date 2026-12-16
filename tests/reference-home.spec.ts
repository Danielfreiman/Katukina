import { test, expect } from "@playwright/test";
test("reviewed homepage links, responsive order and unique products", async ({
  page,
}) => {
  test.setTimeout(150000);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.getByRole("button", { name: "Reject optional" }).click();
  await expect(page.locator(".mh-hero-copy h1")).toHaveText(
    "Indigenous Rapé from Brazil",
  );
  for (const [index, title, href] of [
    ["1", "Indigenous Rapé from Brazil", "rape"],
    ["2", "Sacred Incense & Ceremonial Objects", "sacred-incense"],
    ["3", "The Spirit of Sananga", "sananga"],
  ]) {
    await page
      .getByRole("button", { name: "Show banner " + index, exact: true })
      .click();
    await expect(page.locator(".mh-hero-copy h1")).toHaveText(title);
    await expect(page.locator(".mh-hero-copy a")).toHaveAttribute(
      "href",
      "/collections/" + href,
    );
  }
  await expect(page.locator(".review-photos a")).toHaveCount(6);
  await expect(
    page.getByRole("link", { name: "Explore All Projects" }),
  ).toHaveAttribute("href", "https://www.conexaoancestral.org/projects");
  await expect(
    page.getByRole("link", { name: "Projects Supported by Katukina.com" }),
  ).toHaveAttribute("href", "/projects");
  expect(await page.locator("#featured-products .rh-product").count()).toBeLessThanOrEqual(6);
  await expect(page.getByRole("tablist", { name: "Product collections" })).toHaveCount(0);
  const ids = await page
    .locator(".rh-product")
    .evaluateAll((els) => els.map((el) => el.getAttribute("data-product-id")));
  expect(new Set(ids).size).toBe(ids.length);
  for (const width of [1440, 1024, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBeTruthy();
    await expect(
      page.locator(width <= 700 ? ".review-story-mobile" : ".review-story"),
    ).toBeVisible();
  }
});
