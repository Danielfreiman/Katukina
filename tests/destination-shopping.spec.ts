import { test, expect } from "@playwright/test";

test.use({ timezoneId: "Europe/Amsterdam" });

test("detected country can be changed and cleared on a product", async ({
  page,
}) => {
  test.setTimeout(180000);
  const name = page.locator("#delivery-country summary");
  const picker = page.getByLabel("Shopping destination");
  const status = page.locator(".delivery-indication");
  await page.goto("/products/yunnan-puer-gold-from-2003");
  await page.getByRole("button", { name: "Reject optional" }).click();
  await expect(name).toContainText("Netherlands");
  await expect(status).toContainText("delivery to the Netherlands", {
    timeout: 45000,
  });
  await status.getByRole("button", { name: "Change country" }).click();
  await picker.selectOption("AU");
  await expect(status).toContainText("delivery to Australia", {
    timeout: 45000,
  });
  await name.click();
  await picker.selectOption("");
  await expect(status).toContainText("Check availability in your country", {
    timeout: 45000,
  });
  await page.reload();
  await expect(name).toContainText("Choose country");
  await expect(status).toContainText("Check availability in your country");
});
