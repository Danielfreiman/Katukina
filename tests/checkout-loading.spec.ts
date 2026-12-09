import { expect, test } from "@playwright/test";
import type { Address, Cart, CommerceConfig } from "../lib/commerce/types";

const scenarios = [
  { bundled: true, gateway: "katukina_local_test" },
  { bundled: false, gateway: "katukina_local_test" },
  { bundled: true, gateway: "katukina_wise" },
  { bundled: true, gateway: "katukina_worldpay_try" },
];
for (const { bundled, gateway } of scenarios) {
  test(`checkout reviews details and handles ${gateway} (bundled: ${bundled})`, async ({
    page,
  }) => {
    const emptyAddress: Address = {
      first_name: "",
      last_name: "",
      address_1: "",
      city: "",
      state: "",
      postcode: "",
      country: "GB",
      email: "",
    };
    const config: CommerceConfig = {
      destination: "GB",
      currencies: ["GBP"],
      local_checkout: gateway === "katukina_local_test",
      countries: { GB: "United Kingdom" },
      currency: "GBP",
      payment_method: gateway === "katukina_local_test" ? gateway : null,
      notices: {},
    };
    const cart: Cart = {
      extensions: {
        katukina: {
          payment_options: [
            {
              id: gateway,
              title: gateway,
              description: "No payment",
            },
          ],
        },
      },
      items: [
        {
          key: "fixture",
          id: 1,
          name: "Local fixture",
          quantity: 1,
          quantity_limits: { minimum: 1, maximum: 10 },
          images: [],
          totals: {
            line_total: "1000",
            currency_code: "GBP",
            currency_minor_unit: 2,
          },
        },
      ],
      items_count: 1,
      coupons: [],
      needs_shipping: false,
      shipping_rates: [],
      errors: [],
      shipping_address: emptyAddress,
      billing_address: emptyAddress,
      totals: {
        currency_code: "GBP",
        currency_minor_unit: 2,
        total_items: "1000",
        total_discount: "0",
        total_shipping: "0",
        total_tax: "0",
        total_price: "1000",
      },
    };
    if (bundled) cart.extensions!.katukina!.checkout_config = config;
    const hostedUrl = "https://payments.worldpay.com/app/hpp/integration/transaction/browser-fixture";
    let checkoutAttempts = 0;
    await page.route(hostedUrl, (route) => route.fulfill({ body: "Hosted test page" }));
    let configRequests = 0;
    let cartRequests = 0;
    let submitted:
      { shipping_address: Address; billing_address: Address } | undefined;
    await page.route("**/api/commerce/*", async (route) => {
      const action = new URL(route.request().url()).pathname.split("/").pop();
      if (action === "config") {
        configRequests++;
        await new Promise((resolve) => setTimeout(resolve, 250));
        await route.fulfill({ json: config });
      } else if (action === "cart") {
        cartRequests++;
        await new Promise((resolve) => setTimeout(resolve, 250));
        await route.fulfill({ json: cart });
      } else if (action === "address") {
        submitted = route.request().postDataJSON();
        await route.fulfill({ json: cart });
      } else if (action === "checkout") {
        checkoutAttempts++;
        expect(route.request().postDataJSON().payment_method).toBe(gateway);
        await route.fulfill({ json: {
          order_id: 123, status: "pending",
          payment_result: { redirect_url: checkoutAttempts === 1 ? "https://wrong.example.invalid/" : hostedUrl },
        } });
      } else {
        await route.fulfill({
          status: 400,
          json: { message: "Unexpected test operation" },
        });
      }
    });
    await page.goto("/checkout");
    await expect(
      page.getByRole("heading", { name: "Contact and delivery" }),
    ).toBeVisible();
    expect(configRequests).toBe(bundled ? 0 : 1);
    expect(cartRequests).toBe(1);
    const details = {
      Email: "checkout-regression@example.invalid",
      "First name": "Local",
      "Last name": "Test",
      "Street address": "1 Test Street",
      City: "London",
      Postcode: "SW1A 1AA",
    };
    for (const [label, value] of Object.entries(details)) {
      await page.getByLabel(label, { exact: true }).fill(value);
    }
    for (const [label, value] of Object.entries(details)) {
      await expect(page.getByLabel(label, { exact: true })).toHaveValue(value);
    }
    await page
      .getByRole("button", { name: "Review address and totals", exact: true })
      .click();
    const place = page.getByRole("button", {
      name: gateway === "katukina_local_test" ? "Place local test order — no payment" : "Place order",
      exact: true,
    });
    await expect(place).toBeEnabled();
    expect(submitted?.billing_address.email).toBe(details.Email);
    expect(submitted?.shipping_address).toMatchObject({
      first_name: "Local",
      last_name: "Test",
      address_1: "1 Test Street",
      city: "London",
      postcode: "SW1A 1AA",
    });
    if (gateway === "katukina_wise") {
      await place.click();
      await expect(page.getByText("Your order is awaiting a Wise transfer.", { exact: false })).toBeVisible();
    }
    if (gateway === "katukina_worldpay_try") {
      await place.click();
      await expect(page.getByText("Worldpay did not return a valid payment link.")).toBeVisible();
      await place.click();
      await expect(page).toHaveURL(hostedUrl);
      await expect(page.getByText("Hosted test page")).toBeVisible();
    }
  });
}
