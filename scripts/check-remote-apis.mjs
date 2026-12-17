import { wordpressOrigin } from "../lib/wordpress/origin.mjs";

const required = ["WOO_URL", "WOO_CK", "WOO_CS", "WP_USER", "WP_PASS"];
const missing = required.filter((name) => !process.env[name]?.trim());
if (missing.length) throw new Error(`Missing configuration: ${missing.join(", ")}`);
const origin = wordpressOrigin();
const { WP_USER, WP_PASS, WOO_CK, WOO_CS } = process.env;
for (const [label, path, credentials] of [
  ["WordPress", "wp/v2/users/me?_fields=id", [WP_USER, WP_PASS]],
  ["WooCommerce REST", "wc/v3/products?per_page=1&_fields=id", [WOO_CK, WOO_CS]],
  ["WooCommerce Store", "wc/store/v1/products?per_page=1&_fields=id"],
  ["Katukina", "katukina/v1/commerce/config"],
]) {
  const response = await fetch(`${origin}/wp-json/${path}`, {
    headers: credentials ? { Authorization: `Basic ${Buffer.from(credentials.join(":")).toString("base64")}` } : {},
    redirect: "error",
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok || !response.headers.get("content-type")?.includes("application/json"))
    throw new Error(`${label}: unexpected response (HTTP ${response.status})`);
  await response.json();
  console.log(`${label} OK (${origin})`);
}
