import { test, expect } from "@playwright/test";

test("modern home uses real products and keeps rails, collections and responsive layouts working", async ({
  page,
}) => {
  test.setTimeout(120000);
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/");
  await page
    .getByRole("button", { name: "Reject optional", exact: true })
    .click();
  await expect(
    page.getByRole("heading", { name: /Find your natural rhythm/ }),
  ).toBeVisible();
  await expect(page.locator(".mh-promotions .mh-promotion-card")).toHaveCount(3);
  expect(await page.locator(".mh-category-grid > a").count()).toBeGreaterThan(
    6,
  );
  const productPaths = await page
    .locator("main .rh-product h3 a, main .mh-small-product, main .mh-stacked-campaigns a")
    .evaluateAll((links) => links.map((link) => link.getAttribute("href")));
  expect(new Set(productPaths).size).toBe(productPaths.length);
  const rail = page.getByRole("region", {
    name: "Featured products",
    exact: true,
  });
  await expect(rail.locator(".rh-product")).toHaveCount(6);
  await expect(rail.locator(".rh-arrow:visible")).toHaveCount(0);
  await expect(rail.locator(".carousel-hint")).toHaveCount(0);
  await expect(rail.getByRole("link", { name: "View all" })).toHaveAttribute("href", "/shop");
  await page.setViewportSize({ width: 390, height: 844 });
  await rail.scrollIntoViewIfNeeded();
  await rail.getByRole("button", { name: "Next Featured products" }).click();
  await expect
    .poll(() =>
      rail.locator(".rh-product-track").evaluate((el) => el.scrollLeft),
    )
    .toBeGreaterThan(200);
  await rail
    .getByRole("button", { name: "Previous Featured products" })
    .click();
  await expect
    .poll(() =>
      rail.locator(".rh-product-track").evaluate((el) => el.scrollLeft),
    )
    .toBeLessThan(2);
  await page.setViewportSize({ width: 1440, height: 1000 });
  await expect(page.getByRole("tablist", { name: "Product collections" })).toHaveCount(0);
  const articles = page.locator(".mh-arrivals-layout + .mh-journal article a");
  await expect(articles).toHaveCount(4);
  await expect(articles).toHaveText(["The Yawanawa", "Rose of Jericho", "The Apurin\u00e3", "The Nukini"]);
  await expect(page.locator(".mh-journal .mh-button")).toHaveAttribute("href", "/journal");
  const firstProduct = rail.locator(".rh-product").first();
  const target = await firstProduct
    .locator(".rh-product-cta")
    .getAttribute("href");
  expect(target).toMatch(/^\/products\//);
  const discovery = page.locator(".mh-small-grid .mh-small-product");
  const desktopIds = await discovery.evaluateAll((items) =>
    items.map((item) => item.getAttribute("data-product-id")),
  );
  expect(desktopIds).toHaveLength(6);
  for (const width of [1780, 1440, 1024, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 1000 });
    const cards = await discovery.evaluateAll((items) => items.map((item) => ({
      id: item.getAttribute("data-product-id"),
      x: item.getBoundingClientRect().left,
      visible: item.getBoundingClientRect().width > 0,
    })));
    expect(cards.filter((card) => card.visible).map((card) => card.id)).toEqual(desktopIds);
    expect(new Set(cards.map((card) => card.x)).size).toBe(2);
    await page
      .locator(".modern-home img")
      .evaluateAll((images) =>
        images
          .filter((image) => image.getBoundingClientRect().width > 0)
          .forEach((image) => ((image as HTMLImageElement).loading = "eager")),
      );
    await expect
      .poll(() =>
        page
          .locator(".modern-home img")
          .evaluateAll((images) =>
            images
              .filter((image) => image.getBoundingClientRect().width > 0)
              .every(
                (image) =>
                  (image as HTMLImageElement).complete &&
                  (image as HTMLImageElement).naturalWidth > 0,
              ),
          ),
      )
      .toBeTruthy();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBeTruthy();
    await page.evaluate(() => scrollTo(0, 0));
    await expect(
      page.getByRole("combobox", { name: "Search the collection" }),
    ).toBeVisible();
    if ([1440, 390].includes(width)) {
      await page.screenshot({
        path: `.impeccable/review/${width === 1440 ? "desktop" : "mobile"}.png`,
        fullPage: true,
      });
      await page.screenshot({ path: `artifacts/modern-home-top-${width}.png` });
    }
  }
  await page.goto(target!);
  await expect(page.locator("main h1")).toBeVisible();
  expect(errors).toEqual([]);
});
