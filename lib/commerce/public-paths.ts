import legacyCategories from "./legacy-categories.json";
import paths from "./legacy-product-paths.json";
const canonical = new Map<string, string>();
for (const [path, sku] of Object.entries(paths))
  if (!canonical.has(sku)) canonical.set(sku, path);
export function productPath(product: { sku: string; slug: string }) {
  return canonical.get(product.sku) ?? `/products/${product.slug}`;
}
export function legacySku(path: string) {
  return (paths as Record<string, string>)[path];
}

export function categoryPath(slug: string) {
  return legacyCategories.includes(slug)
    ? `/products/${slug}/`
    : `/collections/${slug}`;
}
