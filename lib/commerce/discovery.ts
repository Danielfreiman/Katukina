import "server-only";
import { cache } from "react";
import { getProducts, getCategories } from "./catalog";
import type { Category, Product } from "./product";
import { wordpressGet } from "@/lib/wordpress/client";
import { isSelection } from "./departments";

export const selectionIds = cache(async (name: string) => {
  const { data } = await wordpressGet<number[]>(
    `/wp-json/katukina/v1/storefront/selection/${name}`,
  );
  return data;
});
export async function getSelectionProducts(
  name: "best-sellers" | "new-arrivals",
  limit: number,
) {
  const ids = await selectionIds(name).catch(() => []);
  if (!ids.length) return [];
  return (
    await getProducts({
      include: ids.slice(0, limit).join(","),
      orderby: "include",
      per_page: limit,
    })
  ).data;
}
const normalize = (text: string) =>
  text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
export function searchTerms(input: string) {
  const words = normalize(input)
    .replace(/\bpu[ -]?erh?\b/g, "puer")
    .replace(/\bhuni kuin\b/g, "kaxinawa")
    .trim()
    .split(/\s+/);
  const category = words.some((w) => ["rape", "hape", "rapeh"].includes(w))
    ? "rape"
    : words.includes("puer")
      ? "puer-teas"
      : "";
  const rest = words.filter(
    (w) => !["rape", "hape", "rapeh", "puer"].includes(w),
  );
  return { category, text: Array.from(new Set(rest)).join(" ") };
}
async function idsForCategory(slug: string, categories: Category[]) {
  const cat = categories.find((c) => c.slug === slug);
  if (!cat) return [];
  const args = { category: cat.id, per_page: 100, _fields: "id" };
  const first = await getProducts(args);
  const rest = await Promise.all(
    Array.from({ length: Math.max(0, first.pages - 1) }, (_, i) =>
      getProducts({ ...args, page: i + 2 }),
    ),
  );
  return [first, ...rest].flatMap((result) => result.data.map((p) => p.id));
}
export async function discoveryQuery(
  q: string,
  selection: string,
  categories: Category[],
  category?: Category,
) {
  const terms = searchTerms(q);
  const query: Record<string, string | number> = {};
  let ids: number[] | undefined;
  const intersect = (other: number[]) => {
    const found = new Set(other);
    ids = ids ? ids.filter((id) => found.has(id)) : other;
  };
  if (category) query.category = category.id;
  if (terms.category && terms.category !== category?.slug) {
    const match = categories.find((c) => c.slug === terms.category);
    if (!match) intersect([]);
    else if (!category) query.category = match.id;
    else intersect(await idsForCategory(terms.category, categories));
  }
  let variation = 0;
  if (/^\d+(?:-\d+)?$/.test(terms.text)) {
    const { data } = await wordpressGet<{ id?: number; variation?: number }>(
      `/wp-json/katukina/v1/storefront/sku/${terms.text}`,
    );
    intersect(data.id ? [data.id] : []);
    variation = data.variation || 0;
  } else if (terms.text) query.search = terms.text;
  if (isSelection(selection)) {
    if (selection === "in-stock") query["stock_status[0]"] = "instock";
    else if (selection === "special-offers") query.on_sale = "true";
    else if (selection === "gift-shop")
      intersect(await idsForCategory("giftshop", categories));
    else intersect(await selectionIds(selection));
  }
  if (ids) query.include = ids.length ? ids.join(",") : "0";
  return {
    query,
    empty: ids?.length === 0,
    category: terms.category,
    variation,
  };
}
export const facetNames: Record<string, string[]> = {
  botanicals: ["Product Form", "Origin"],
  "sacred-arts": ["Origin", "Tribe / Artist", "Material"],
  rape: ["Ingredient", "Strength", "Intention", "Origin"],
  mapacho: ["Origin", "Weight / Volume"],
  "sacred-incense": ["Intention"],
};
export function facetValues(product: Product, field: string) {
  return (product.attributes ?? [])
    .filter((a) => normalize(a.name) === normalize(field))
    .flatMap((a) => a.terms.map((t) => t.name));
}
export async function categoryFacets(
  category: Category,
  fields: string[],
  selected: URLSearchParams,
) {
  const args = {
    category: category.id,
    per_page: 100,
    _fields: "id,attributes",
  };
  const first = await getProducts(args);
  const rest = await Promise.all(
    Array.from({ length: Math.max(0, first.pages - 1) }, (_, i) =>
      getProducts({ ...args, page: i + 2 }),
    ),
  );
  const products = [first, ...rest].flatMap((page) => page.data);
  const options = Object.fromEntries(
    fields.map((field) => [
      field,
      Array.from(
        new Set(products.flatMap((p) => facetValues(p, field))),
      ).sort(),
    ]),
  );
  const filters = Array.from(selected).filter(([field]) =>
    fields.includes(field),
  );
  const ids = filters.length
    ? products
        .filter((p) =>
          filters.every(([field, value]) =>
            facetValues(p, field).includes(value),
          ),
        )
        .map((p) => p.id)
    : undefined;
  return { options, ids };
}
export async function suggestions(q: string) {
  const categories = await getCategories();
  const resolved = await discoveryQuery(q, "", categories);
  const result = resolved.empty
    ? { data: [], total: 0 }
    : await getProducts({ ...resolved.query, per_page: 6 });
  return {
    ...result,
    category: categories.find((c) => c.slug === resolved.category),
    variation: resolved.variation,
  };
}
