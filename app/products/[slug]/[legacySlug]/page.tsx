import { notFound } from "next/navigation";
import { cache } from "react";
import ProductPage, { generateMetadata as productMetadata } from "../page";
import { getProducts } from "@/lib/commerce/catalog";
import { legacySku } from "@/lib/commerce/public-paths";
import type { SearchParams } from "@/lib/commerce/catalog-query";
type Props = {
  params: Promise<{ slug: string; legacySlug: string }>;
  searchParams: Promise<SearchParams>;
};
const resolve = cache(async (category: string, slug: string) => {
  const sku = legacySku(`/products/${category}/${slug}`);
  if (!sku) notFound();
  const { data } = await getProducts({ sku, per_page: 1 });
  if (!data[0]) notFound();
  return { slug: data[0].slug };
});
async function props(input: Props) {
  const { slug, legacySlug } = await input.params;
  return {
    params: resolve(slug, legacySlug),
    searchParams: input.searchParams.then((query) => ({ category: slug, ...query })),
  };
}
export async function generateMetadata(input: Props) {
  return productMetadata(await props(input));
}
export default async function LegacyProduct(input: Props) {
  return ProductPage(await props(input));
}
