import Link from "next/link";
import { getProducts } from "@/lib/commerce/catalog";
import { getCollectionBannerCopy } from "@/lib/collection-banner-copy";
import { publicImageUrl } from "@/lib/public-image";
import type { Category } from "@/lib/commerce/product";
import { catalogHref, type CatalogQuery } from "@/lib/commerce/catalog-query";
import { plainText } from "@/lib/wordpress/text";
import { CatalogImage } from "./catalog-image";
import { CategoryRail } from "./category-rail";

export async function CategoryCampaign({ category }: { category: Category }) {
  const bannerSlugs: Record<string, string> = {
    "ceremonial-tea": "herbal-teas",
    mapacho: "raw-tabaco",
    botanicals: "plant-extracts",
    "sacred-arts": "shipibo-art",
  };
  const bannerFile = /^[a-z0-9][a-z0-9_-]*$/.test(category.slug)
    ? `${bannerSlugs[category.slug] ?? category.slug}.webp`
    : null;
  const copy = getCollectionBannerCopy(category);
  const [desktop, mobile, shipiboBanner] = await Promise.all([
    bannerFile &&
      publicImageUrl(`/images/collections/banners/desktop/${bannerFile}`),
    bannerFile &&
      publicImageUrl(`/images/collections/banners/mobile/${bannerFile}`),
    category.slug === "shipibo-art" &&
      publicImageUrl("/images/collections/banners/desktop/shipibo-art-collection.webp"),
  ]);
  const name = plainText(category.name);
  const banner = shipiboBanner || desktop || mobile;
  return (
    <section className="category-campaign page-banner" data-collection={banner ? category.slug : undefined} aria-label={`${name} collection`}>
      {banner && (
        <picture>
          <img
            src={banner}
            alt=""
            width={desktop ? 2880 : 1080}
            height={desktop ? 640 : 1080}
          />
        </picture>
      )}
      <div className="category-campaign-copy">
        <h2>{copy.heading}</h2>
        <p>{copy.description}</p>
        {category.slug === "sacred-incense" && (
          <Link className="category-campaign-cta" href="/collections/ceremonial-objects">Explore Ceremonial Objects</Link>
        )}
      </div>
    </section>
  );
}

export async function CategoryDiscovery({
  category,
  categories,
  query,
}: {
  category: Category;
  categories: Category[];
  query: CatalogQuery;
}) {
  const children = categories.filter(
    (item) => item.parent === category.id && item.count > 0,
  );
  const related = children.length
    ? children
    : categories.filter(
        (item) =>
          item.parent === category.parent &&
          item.id !== category.id &&
          item.count > 0,
      );
  const cards = await Promise.all(
    related.slice(0, 12).map(async (item) => {
      const image =
        item.image?.src ||
        (await getProducts({ category: item.id, per_page: 1 })
          .then((result) => result.data[0]?.images[0]?.src)
          .catch(() => undefined));
      return { ...item, image };
    }),
  );
  if (!cards.length) return null;
  return (
    <CategoryRail
      className="category-discovery"
      label={
        children.length ? "Explore subcategories" : "Explore related categories"
      }
    >
      {cards.map((item) => (
        <Link
          key={item.id}
          href={catalogHref(`/collections/${item.slug}`, query, {
            category: "",
            page: 1,
          })}
        >
          <span className="category-discovery-photo">
            <CatalogImage
              src={item.image || "/images/brand/katukina-tree.svg"}
              alt=""
              width={120}
              height={120}
              loading="lazy"
            />
          </span>
          <span>{plainText(item.name)}</span>
        </Link>
      ))}
    </CategoryRail>
  );
}
