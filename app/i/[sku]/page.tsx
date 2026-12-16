import { notFound, permanentRedirect } from "next/navigation";
import { getProducts } from "@/lib/commerce/catalog";
import { productPath } from "@/lib/commerce/public-paths";

export default async function LegacyItem({
  params,
}: {
  params: Promise<{ sku: string }>;
}) {
  const { sku } = await params;
  if (!/^\d+$/.test(sku)) notFound();
  const { data } = await getProducts({ sku, per_page: 1 });
  const product = data.find((item) => item.sku === sku);
  if (!product) notFound();
  permanentRedirect(productPath(product));
}
