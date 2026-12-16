import { plainText } from "@/lib/wordpress/text";
const sizes: Record<string, string> = {
  "2108-4956": "7 g · 10 ml bottle",
  "2108-4957": "15 g · 25 ml bottle",
  "2108-4958": "40 g · 60 ml jar",
};
export function packageLabel(sku: string | undefined, fallback: string) {
  return sizes[sku ?? ""] || plainText(fallback);
}
export function cartPackage(item: {
  sku?: string;
  variation?: { attribute: string; value: string }[];
}) {
  return packageLabel(
    item.sku,
    (item.variation ?? []).map((v) => v.value).join(" · "),
  );
}
