import "server-only";
import { cookies } from "next/headers";
import { setTimeout as delay } from "node:timers/promises";
import { wordpressOrigin } from "./origin.mjs";
const origin = wordpressOrigin();
// Allow additional time for development requests to the remote backend.
const requestTimeout = process.env.NODE_ENV === "development" ? 30000 : 12000;
export async function wordpressGet<T>(
  path: string,
  query: Record<string, string | number> = {},
  includeUnavailable = false,
) {
  if (!path.startsWith("/wp-json/"))
    throw new Error("Invalid WordPress API path");
  const url = new URL(path, origin);
  Object.entries(query).forEach(([key, value]) =>
    url.searchParams.set(key, String(value)),
  );
  const preferences = await cookies();
  const preference = preferences.get("katukina_destination")?.value ||
    preferences.get("katukina_estimated_destination")?.value || "";
  const destination = preference === "none" ? "" : preference;
  const fullCatalog = includeUnavailable || preferences.get("katukina_catalog")?.value === "all" ||
    Boolean(query.slug || query.sku || query.type === "variation");
  const currency = preferences.get("katukina_currency")?.value || "";
  const signal = AbortSignal.timeout(requestTimeout);
  const options: RequestInit = {
    headers: {
      Accept: "application/json",
      "X-Katukina-Channel": process.env.KATUKINA_CHANNEL || "",
      "X-Katukina-Destination": destination,
      "X-Katukina-Catalog": fullCatalog ? "all" : "available",
      "X-Katukina-Currency": currency,
    },
    cache: "no-store",
    signal,
    redirect: "error",
  };
  let response = await fetch(url, options);
  // Retry temporary gateway/service failures on these read-only requests.
  // Share one timeout across attempts so an outage cannot keep a page waiting.
  for (
    let attempt = 0;
    attempt < 2 && [502, 503, 504].includes(response.status);
    attempt++
  ) {
    await response.body?.cancel();
    await delay(500 * 2 ** attempt, undefined, { signal });
    response = await fetch(url, options);
  }
  if (!response.ok)
    throw new Error(`WordPress API unavailable (${response.status})`);
  return {
    data: (await response.json()) as T,
    total: Number(response.headers.get("x-wp-total") || 0),
    pages: Number(response.headers.get("x-wp-totalpages") || 0),
  };
}
