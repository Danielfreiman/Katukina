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
  await page.goto("/journal");
  await page.getByRole("button", { name: "Reject optional" }).click();
  await page.getByRole("button", { name: "Load more" }).click();
  const article = page.locator(".story-link").nth(6);
  const href = await article.getAttribute("href");
  await article.click();
  await expect(page).toHaveURL(new RegExp(href + "$"));
  await page.goBack();
  await expect(page.locator(".story-link")).toHaveCount(12);
  await expect(article).toBeFocused();
});
