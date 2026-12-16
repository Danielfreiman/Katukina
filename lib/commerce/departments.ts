import taxonomy from "@/wordpress/plugins/katukina-core/data/departments.json";
export const departments = taxonomy.groups;
export const producers = taxonomy.producers;
export const selections = {
  "best-sellers": "Best Sellers",
  "new-arrivals": "New Arrivals",
  "in-stock": "In Stock",
  "back-in-stock": "Back in Stock",
  "special-offers": "Special Offers",
  "gift-shop": "Gift Shop",
} as const;
export type Selection = keyof typeof selections;
export function isSelection(value: string): value is Selection {
  return Object.hasOwn(selections, value);
}
