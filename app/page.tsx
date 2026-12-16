import { existsSync } from "node:fs";
import path from "node:path";
import { productPath } from "@/lib/commerce/public-paths";
import Link from "next/link";
import { getHomeHeroSlides } from "@/lib/home-hero-media";
import { HomeHeroSlider } from "@/components/home/hero-slider";
import {
  HomeRail,
  type HomeProduct,
} from "@/components/home/reference-widgets";
import { ConexaoAncestral } from "@/components/home/conexao-ancestral";
import { getVariations } from "@/lib/commerce/catalog";
import { packageLabel } from "@/lib/commerce/package-label";
import { getSelectionProducts } from "@/lib/commerce/discovery";
import {
  productName,
  productPrice,
  formatPrice,
  canPurchase,
  quantityLimits,
  type Product,
} from "@/lib/commerce/product";
import { plainText } from "@/lib/wordpress/text";
import "./modern-home.css";
import "./review-home.css";

export const dynamic = "force-dynamic";
const campaigns = [
  [
    "02",
    "Indigenous Rapé from Brazil",
    "Here you’ll find Rapé made by our tribal and non-tribal partners, alongside Katukina’s own house blends.",
    "Explore Rapé",
    "rape",
  ],
  [
    "01",
    "Sacred Incense & Ceremonial Objects",
    "Sometimes a ceremony begins with a single leaf of sage, a sliver of Palo Santo or a few grains of myrrh.",
    "Explore the Collection",
    "sacred-incense",
  ],
  [
    "03",
    "The Spirit of Sananga",
    "Discover Sananga from the Matsés, Nukini and Kuntanawa tribes, as well as our own Katukina range.",
    "Explore Sananga",
    "sananga",
  ],
] as const;
const categories = [
  ["Rapé", "rape", "/images/home/promotion-cards/01-rape.webp"],
  [
    "Kuripe & Tepi",
    "kuripe-and-tepi",
    "/images/home/promotion-cards/02-kuripe-tepi.webp",
  ],
  [
    "Ceremonial Tea",
    "ceremonial-tea",
    "/images/home/promotion-cards/03-herbal-teas.webp",
  ],
  ["Mapacho", "mapacho", "/images/collections/banners/desktop/raw-tabaco.webp"],
  [
    "Sacred Incense",
    "sacred-incense",
    "/images/collections/banners/desktop/sacred-incense.webp",
  ],
  [
    "Botanicals",
    "botanicals",
    "/images/collections/banners/desktop/plant-extracts.webp",
  ],
] as const;

async function card(product: Product): Promise<HomeProduct> {
  const options = (await getVariations(product)).filter(canPurchase);
  const direct = options.every(
    (o) => !o.choices?.length && quantityLimits(o).min === 1,
  );
  const single = direct && options.length === 1 ? options[0] : undefined;
  return {
    id: product.id,
    choices:
      direct && options.length > 1
        ? options.map((o) => ({
            id: o.id,
            label: packageLabel(o.sku, o.optionLabel),
            price: productPrice(o) || "",
          }))
        : undefined,
    quickId:
      single?.id ??
      (product.type === "simple" &&
      canPurchase(product) &&
      quantityLimits(product).min === 1
        ? product.id
        : undefined),
    name: productName(product),
    href: productPath(product),
    image: product.images[0]?.src || null,
    price: productPrice(single ?? product) || "View details",
    regular:
      product.type === "simple" &&
      product.on_sale &&
      product.prices.regular_price &&
      Number(product.prices.regular_price) > Number(product.prices.price)
        ? formatPrice(
            product.prices.regular_price,
            product.prices.currency_code,
            product.prices.currency_minor_unit,
          )
        : null,
    inStock: product.is_in_stock,
    rating: Number(product.average_rating) || 0,
    reviews: product.review_count || 0,
    category: plainText(product.categories[0]?.name || "Katukina"),
    sku: product.sku,
    summary: plainText(product.short_description).replace(/\s+/g, " ").trim(),
    variable: product.type === "variable",
    optionCount: product.variations?.length || 0,
    onSale: !!product.on_sale,
    backorder: !!product.is_on_backorder,
  };
}

export default async function Home() {
  const [slides, best, arrivals] = await Promise.all([
    getHomeHeroSlides(),
    getSelectionProducts("best-sellers", 6),
    getSelectionProducts("new-arrivals", 12),
  ]);
  const featuredIds = new Set(best.map((product) => product.id));
  const [featuredCards, arrivalCards] = await Promise.all([
    Promise.all(best.map(card)),
    Promise.all(
      arrivals
        .filter((p) => !featuredIds.has(p.id))
        .slice(0, 6)
        .map(card),
    ),
  ]);
  const content = Object.fromEntries(
    campaigns.map(([id, title, description, action, slug]) => [
      id,
      <div className="mh-wrap mh-hero-inner" key={id}>
        <div className="mh-hero-copy">
          <h1 id="mh-hero-title">{title}</h1>
          <p>{description}</p>
          <Link className="mh-cta-lift" href={`/collections/${slug}`}>
            <span className="mh-button mh-button-primary">{action}</span>
          </Link>
        </div>
      </div>,
    ]),
  );
  return (
    <main id="content" className="modern-home">
      <HomeHeroSlider slides={slides} contentBySlide={content}>
        {content["02"]}
      </HomeHeroSlider>
      <section
        className="mh-wrap review-categories"
        aria-labelledby="shop-by-category"
      >
        <h2 id="shop-by-category">Shop by Category</h2>
        <div className="review-photos">
          {categories.map(([name, slug, image]) => (
            <Link key={slug} href={`/collections/${slug}`}>
              <img src={image} alt="" loading="lazy" />
              <strong>{name}</strong>
            </Link>
          ))}
        </div>
        <Link className="text-link" href="/collections">
          View All Categories
        </Link>
      </section>
      <div className="mh-wrap" id="featured-products">
        <HomeRail
          title="Featured Products"
          href="/shop?selection=best-sellers"
          products={featuredCards}
        />
      </div>
      <aside className="mh-wrap review-story-mobile">
        <p>In 2015, we opened one of the first online shops for Rapé.</p>
        <Link href="/about">Read Our Story</Link>
      </aside>
      <div className="mh-wrap">
        <Link
          className="mh-banner mh-banner-incense mh-banner-artwork-layout"
          href="/collections/sacred-incense"
        >
          {existsSync(path.join(process.cwd(), "public/images/home/ritual-banner/ritual-desktop.webp")) && (
            <picture className="mh-ritual-art" aria-hidden="true">
              {existsSync(path.join(process.cwd(), "public/images/home/ritual-banner/ritual-mobile.webp")) && (
                <source media="(max-width: 640px)" srcSet="/images/home/ritual-banner/ritual-mobile.webp" />
              )}
              <img src="/images/home/ritual-banner/ritual-desktop.webp" alt="" width={2400} height={560} loading="lazy" />
            </picture>
          )}
          <div className="mh-ritual-content">
            <h2>Make Room for a Little Ritual</h2>
            <span className="mh-cta-lift">
              <span className="mh-button mh-button-primary">
                Explore Incense
              </span>
            </span>
          </div>
        </Link>
      </div>

      <div className="mh-wrap">
        <HomeRail
          title="New Arrivals"
          href="/shop?selection=new-arrivals"
          products={arrivalCards}
        />
      </div>
      <section className="mh-wrap review-story-gifts">
        <Link href="/about" className="review-story">
          <h2>How we began</h2>
          <p>
            Our work with plants goes back to 1999. In 2015, we opened
            Katukina.com, one of the first shops to offer Rapé online. We began
            with small batches from Indigenous communities in Acre, Brazil. Our
            name honours the Katukina people.
          </p>
          <span>Read Our Story</span>
        </Link>
        <Link href="/collections/giftshop" className="review-gift">
          <h2>Gift Shop</h2>
          <p>
            Meaningful gifts for everyday rituals, special occasions and the
            people you care about.
          </p>
          <span>Visit the Gift Shop</span>
        </Link>
      </section>
      <ConexaoAncestral />
    </main>
  );
}
