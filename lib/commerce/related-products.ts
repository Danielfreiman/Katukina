import "server-only";
import { getProducts, type Category, type Product } from "./catalog";
import { categoryTrail } from "./product";

export async function relatedPage(category: number, exclude: number, page: number) {
  const result = await getProducts({
    category,
    exclude: String(exclude),
    page,
    per_page: 6,
    orderby: "title",
    order: "asc",
    _fields: "id,slug,sku,name,type,images,categories,prices,variations,on_sale,is_in_stock,is_on_backorder,is_purchasable,sold_individually,add_to_cart,extensions,average_rating,review_count",
  });
  // Cards only use the cover. Some products have dozens of gallery images.
  const data = result.data.filter((item) => item.id !== exclude).map((item) => ({
    ...item,
    images: item.images.slice(0, 1),
    categories: [item.categories.find((c) => c.id === category) ?? item.categories[0]].filter(Boolean),
  }));
  return { ...result, data };
}

export function productCategories(product: Product, categories: Category[], requested: string) {
  // A collection can include products assigned to a child category.
  const choices = new Map<number, Category>();
  for (const item of product.categories) {
    const category = categories.find((c) => c.id === item.id) ?? item;
    for (const entry of categoryTrail(category, categories).reverse()) {
      if (entry.slug !== "uncategorized") choices.set(entry.id, entry);
    }
  }
  const available = [...choices.values()];
  const first = available.find((c) => c.slug === requested) ??
    available.find((c) => ["teaware", "puer-tea-accessories", "puer-teas"].includes(c.slug));
  return first ? [first, ...available.filter((c) => c.id !== first.id)] : available;
}

export async function firstRelatedPage(categories: Category[], exclude: number) {
  for (const category of categories) {
    const result = await relatedPage(category.id, exclude, 1);
    if (result.data.length) return { category, result };
  }
  return null;
}
