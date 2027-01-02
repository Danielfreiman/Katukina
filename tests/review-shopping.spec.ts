import { test, expect } from "@playwright/test";
test("legacy product and SKU search expose the exact package and its stock status", async ({
  page,
  request,
}) => {
  test.setTimeout(160000);
  for (const q of ["4956", "2108-4956"]) {
    const data = await (
      await request.get("/api/search/products?q=" + q)
    ).json();
    expect(data.products[0].name).toBe("Katukina Menta");
    expect(data.products[0].href).toContain("?variation=");
  }
  const result = await (
    await request.get("/api/search/products?q=Rapeh%20Menta")
  ).json();
  expect(
    result.products.some((p: { name: string }) => p.name === "Katukina Menta"),
  ).toBeTruthy();
  await page.goto("/products/rape/katukina-menta");
  await page.getByRole("button", { name: "Reject optional" }).click();
  await page
    .getByRole("radio", { name: "7 g · 10 ml bottle", exact: true })
    .check();
  const summary = page.getByRole("region", { name: "Purchase summary" });
  await expect(summary).toContainText("7 g · 10 ml bottle");
  const selected = page
    .locator("label")
    .filter({
      has: page.getByRole("radio", { name: "7 g · 10 ml bottle", exact: true }),
    });
  if ((await selected.textContent())?.includes("Out of stock")) {
    await expect(
      summary.getByRole("button", { name: "Currently unavailable" }),
    ).toBeDisabled();
  } else {
    await expect(
      summary.getByRole("button", { name: "Add to bag" }),
    ).toBeEnabled();
  }
});
test("Journal back restores loaded articles and keyboard focus", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/journal");
  await page.getByRole("button", { name: "Reject optional" }).click();
  const stories = page.locator(".story-link");
  const hrefs = () =>
    stories.evaluateAll((links: HTMLAnchorElement[]) => links.map(link => link.href));
  await expect(stories).toHaveCount(8);
  await page.evaluate(() => document.fonts.ready.then(() => undefined));

  async function checkReturn(position: number) {
    const before = await hrefs();
    const article = stories.nth(position - 1);
    const y = await article.evaluate(link => {
      link.scrollIntoView({ block: "center", behavior: "instant" });
      return window.scrollY;
    });
    expect(y).toBeGreaterThan(0);
    await article.click();
    await expect(page).toHaveURL(before[position - 1]);
    await expect(page.locator("main h1").first()).toBeVisible();
    await page.goBack();
    await expect(page).toHaveURL("/journal");
    await expect.poll(hrefs).toEqual(before);
    await expect(article).toBeFocused();
    // Check after scrolling settles, not just the first restored frame.
    const settledY = await page.evaluate(async () => {
      let last = window.scrollY;
      for (let stable = 0; stable < 5; ) {
        await new Promise(requestAnimationFrame);
        stable = window.scrollY === last ? stable + 1 : 0;
        last = window.scrollY;
      }
      return last;
    });
    expect(settledY).toBe(y);
  }

  for (const count of [16, 24]) {
    await page.getByRole("button", { name: "Load more" }).click();
    await expect(stories).toHaveCount(count);
    await checkReturn(7);
  }
  await checkReturn(17);
});
