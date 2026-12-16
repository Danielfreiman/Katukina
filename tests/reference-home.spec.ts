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
  const categories = page.locator(".review-photos a");
  await expect(categories).toHaveCount(7);
  await expect(categories.first()).toHaveAttribute("href", "/collections/rape");
  await expect(categories.nth(1)).toHaveAttribute("href", "/collections/kuripe-and-tepi");
  await expect(categories.nth(2)).toHaveAttribute("href", "/collections/sananga");
  await expect(
    page.getByRole("link", { name: "Explore All Projects" }),
  ).toHaveAttribute("href", "https://www.conexaoancestral.org/projects");
  await expect(
    page.getByRole("link", { name: "Projects Supported by Katukina.com" }),
  ).toHaveAttribute("href", "/projects");
  const featured = page.locator("#featured-products");
  await expect(featured.locator(".rh-product").first()).toBeVisible();
  const viewAll = featured.getByRole("link", { name: "View all" });
  if (await viewAll.getAttribute("href") === "/shop") {
    await expect(featured.locator(".rh-product")).toHaveCount(6);
  } else {
    await expect(viewAll).toHaveAttribute("href", "/shop?selection=best-sellers");
    expect(await featured.locator(".rh-product").count()).toBeLessThanOrEqual(6);
  }
  await expect(page.getByRole("tablist", { name: "Product collections" })).toHaveCount(0);
  const ids = await page
    .locator(".rh-product")
    .evaluateAll((els) => els.map((el) => el.getAttribute("data-product-id")));
  expect(new Set(ids).size).toBe(ids.length);
  for (const width of [1440, 1024, 768, 701, 700, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBeTruthy();
    await expect(page.locator('main a[href="/about"]')).toHaveCount(1);
    const sections = [
      ".mh-hero", ".review-categories", "#featured-products", ".mh-banner-incense",
      '.rh-rail[aria-label="New Arrivals"]',
      ...(width <= 700 ? [".review-gift", ".review-story"] : [".review-story", ".review-gift"]),
      "#conexao-ancestral",
    ];
    const boxes = await Promise.all(sections.map(selector => page.locator(selector).boundingBox()));
    for (let i = 1; i < sections.length; i++) {
      const before = boxes[i - 1]!;
      const current = boxes[i]!;
      const sideBySide = width > 700 && sections[i] === ".review-gift";
      expect(sideBySide ? current.x - before.x - before.width : current.y - before.y - before.height,
        sections[i] + " at " + width).toBeGreaterThanOrEqual(-1);
    }
  }
});
