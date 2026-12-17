import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";

test("native variation selection, destination preference and currency guard reach the cart", async ({
  page,
  browser,
}) => {
  test.setTimeout(240000);
  page.setDefaultTimeout(30000);
  const access = JSON.parse(
    readFileSync("wordpress/.local-access.json", "utf8"),
  );
  const admin = await browser.newPage({ baseURL: "http://localhost:3001" });
  await admin.request.get("/wp-login.php");
  const login = await admin.request.post("/wp-login.php", {
    form: { log: access.username, pwd: access.password, testcookie: "1", redirect_to: "http://localhost:3001/wp-admin/" },
  });
  expect(new URL(login.url()).pathname).toBe("/wp-admin/");
  await admin.goto("/wp-admin/");
  const nonce = await admin.evaluate(
    () =>
      (window as unknown as { wpApiSettings: { nonce: string } }).wpApiSettings
        .nonce,
  );
  const headers = { "X-WP-Nonce": nonce };
  const suffix = Date.now();
  let parentId = 0;
  try {
    const created = await admin.request.post("/wp-json/wc/v3/products", {
      headers,
      data: {
        name: `Presentation test ${suffix}`,
        slug: `presentation-${suffix}`,
        sku: String(suffix),
        type: "variable",
        status: "publish",
        meta_data: [{ key: "_kat_blocked_countries", value: "AU" }],
        attributes: [
          { name: "Size", visible: true, variation: true, options: ["10g"] },
          {
            name: "Finish",
            visible: true,
            variation: true,
            options: ["Raw", "Roasted"],
          },
        ],
      },
    });
    expect(created.status(), await created.text()).toBe(201);
    parentId = (await created.json()).id;
    const variation = await admin.request.post(
      `/wp-json/wc/v3/products/${parentId}/variations`,
      {
        headers,
        data: {
          regular_price: "13.50",
          status: "publish",
          attributes: [
            { name: "Size", option: "10g" },
            { name: "Finish", option: "" },
          ],
          manage_stock: true,
          stock_quantity: 3,
        },
      },
    );
    expect(variation.status(), await variation.text()).toBe(201);
    const variant = await variation.json();
    await page.goto(`/products/presentation-${suffix}`);
    await page.getByRole("button", { name: "Reject optional" }).click();
    await page.locator("#delivery-country summary").click();
    await page.getByLabel("Shopping destination").selectOption("AU");
    await expect(page.locator(".delivery-indication")).toContainText(
      "Currently unavailable for delivery to Australia",
      { timeout: 45000 },
    );
    await page
      .locator(`input[name="presentation"][value="${variant.id}"]`)
      .check();
    await page
      .getByRole("combobox", { name: "Finish", exact: true })
      .selectOption("Raw");
    await expect(page.locator(".purchase-actions button")).toBeDisabled();
    await page
      .getByRole("link", { name: "Explore available products" })
      .click();
    const filter = page.getByLabel(
      "Show only products available in my country",
    );
    await expect(filter).toBeChecked();
    await page.goto(`/shop?q=${suffix}`);
    await expect(
      page.locator(`article[data-product-id="${parentId}"]`),
    ).toHaveCount(0);
    await filter.uncheck();
    await expect(
      page.locator(`article[data-product-id="${parentId}"]`),
    ).toBeVisible({ timeout: 45000 });
    await page.goto(`/products/presentation-${suffix}`);
    await page.locator("#delivery-country summary").click();
    await page.getByLabel("Shopping destination").selectOption("GB");
    await expect(page.getByLabel("Shopping destination")).toBeEnabled({
      timeout: 30000,
    });
    expect(
      (await page.context().cookies()).find(
        (cookie) => cookie.name === "katukina_destination",
      )?.value,
    ).toBe("GB");
    const presentation = page.locator(
      `input[name="presentation"][value="${variant.id}"]`,
    );
    await presentation.check();
    await expect(presentation).toBeChecked();
    await expect(
      page.getByRole("button", { name: "Choose an option", exact: true }),
    ).toBeDisabled();
    await page
      .getByRole("combobox", { name: "Finish", exact: true })
      .selectOption("Raw");
    await page.getByRole("button", { name: "Add to bag", exact: true }).click();
    await expect(
      page.locator(".purchase-actions").getByRole("status"),
    ).toContainText("Added to your bag.", {
      timeout: 30000,
    });
    const drawer = page.getByRole("dialog", { name: "Your bag" });
    await expect(drawer).toContainText("Raw");
    await drawer.getByRole("button", { name: "Undo", exact: true }).click();
    await expect(drawer).toContainText("Your bag is empty");
    await drawer.getByRole("button", { name: "Close bag" }).click();
    await page.getByRole("button", { name: "Add to bag", exact: true }).click();
    await drawer.getByRole("link", { name: "View bag", exact: true }).click();
    await expect(page.locator(".cart-line")).toContainText("Raw");
    await page
      .locator("main")
      .getByRole("link", { name: "Checkout", exact: true })
      .click();
    await expect(page.locator("main")).toContainText("Raw");
    const cart = await (await page.request.get("/api/commerce/cart")).json();
    expect(cart.items[0].id).toBe(variant.id);
    expect(cart.items[0].totals.line_total).toBe("1350");
    expect(
      cart.extensions.katukina.payment_options.some(
        (method: { id: string }) => method.id === "katukina_local_test",
      ),
    ).toBe(true);
    const currency = await page.request.post("/api/commerce/currency", {
      headers: { Origin: "http://localhost:3001" },
      data: { currency: "EUR" },
    });
    expect(currency.status()).toBe(409);
    await expect(page.getByRole("combobox", { name: "Country", exact: true })).toHaveValue("GB");
    const address = {
      first_name: "Local",
      last_name: "Test",
      email: "checkout@example.invalid",
      address_1: "1 Test Street",
      city: "Sydney",
      state: "NSW",
      postcode: "2000",
      country: "AU",
    };
    const blocked = await page.request.post("/api/commerce/checkout", {
      headers: { Origin: "http://localhost:3001" },
      data: {
        shipping_address: address,
        billing_address: address,
        expected_total: cart.totals.total_price,
        payment_method: "katukina_local_test",
        request_key: crypto.randomUUID(),
      },
    });
    expect(blocked.ok()).toBe(false);
    expect(await blocked.text()).toMatch(
      /unavailable for (this|the selected) destination/i,
    );
    await page.request.post("/api/commerce/remove", {
      headers: { Origin: "http://localhost:3001" },
      data: { key: cart.items[0].key },
    });
    await page.screenshot({
      path: "artifacts/variation-purchase-preview.png",
      fullPage: true,
    });
  } finally {
    if (parentId)
      await admin.request.delete(
        `/wp-json/wc/v3/products/${parentId}?force=true`,
        { headers },
      );
    await admin.close();
  }
});
