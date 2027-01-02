import { publicImageUrl } from "@/lib/public-image";
import { sharedJournalPhoto } from "./journal/shared-photo";
import { RitualArt } from "@/components/home/ritual-art";
import { getRitualArt } from "@/lib/ritual-art";
import { productPath } from "@/lib/commerce/public-paths";
import Link from "next/link";
import { getHomeHeroSlides } from "@/lib/home-hero-media";
import { HomeHeroSlider } from "@/components/home/hero-slider";
import {
  HomeRail,
  type HomeProduct,
} from "@/components/home/reference-widgets";
import { ConexaoAncestral } from "@/components/home/conexao-ancestral";
import { getProducts, getVariations } from "@/lib/commerce/catalog";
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
const rootsOpening = "Our work with sacred plants began in 1999.";
const campaigns = [
  [
    "02",
    <><span className="mh-hero-rape-title">Indigenous</span> <span><em className="mh-hero-rape-title">Rapé</em> from Brazil</span></>,
    "Here you’ll find Rapé made by our tribal and non-tribal partners, alongside Katukina’s own house blends.",
    "Explore Rapé",
    "rape",
  ],
  [
    "01",
    <><em>Sacred Incense</em> &amp; Ceremonial Objects</>,
    "Sometimes a ceremony begins with a single leaf of sage, a sliver of Palo Santo or a few grains of myrrh.",
    "Explore the Collection",
    "sacred-incense",
  ],
  [
    "03",
    <>The Spirit of <em className="mh-hero-sananga-title">Sananga</em></>,
    "Discover Sananga from the Matsés, Nukini and Kuntanawa tribes, as well as our own Katukina range.",
    "Explore Sananga",
    "sananga",
  ],
] as const;
const categories = [
  ["Rapé", "rape", "Amazonian Rapé blends"],
  ["Kuripe & Tepi", "kuripe-and-tepi", "Rapé applicators & accessories"],
  ["Sananga", "sananga", "Drops and root bark"],
  ["Ceremonial Tea", "ceremonial-tea", "Fine teas, sacred herbs & teaware"],
  ["Mapacho", "mapacho", "Rolls, powders, juices & ashes"],
  ["Sacred Incense", "sacred-incense", <>Incense &amp; aromatics<br />from around the world</>],
  ["Botanicals", "botanicals", <>Natural herbs &amp;<br />traditional preparations</>],
] as const;

async function CategoryCards() {
  return Promise.all(
    categories.map(async ([name, slug, description]) => {
      const base = "/images/home/shop-by-category";
      const [desktop, mobile] = await Promise.all([
        publicImageUrl(`${base}/desktop/${slug}.webp`),
        publicImageUrl(`${base}/mobile/${slug}.webp`),
      ]);
      return (
        <Link
          key={slug}
          href={`/collections/${slug}`}
          className={slug === "rape" ? "category-featured" : undefined}
        >
          {(desktop || mobile) && (
            <picture>
              {mobile && <source media="(max-width: 700px)" srcSet={mobile} />}
              <img src={desktop || mobile || undefined} alt="" loading="lazy" />
            </picture>
          )}
          <strong>{name}</strong>
          <span>{description}</span>
          <span className="mh-button mh-button-primary category-cta">Shop now</span>
        </Link>
      );
    }),
  );
}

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
    restricted: product.extensions?.katukina?.delivery_allowed === false,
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

async function catalogueHighlights(arrivals: Product[]) {
  const excluded = new Set(arrivals.slice(0, 6).map(product => product.id));
  const { data } = await getProducts({ per_page: 30, orderby: "date", order: "desc" })
    .catch(() => ({ data: [] as Product[] }));
  const categoriesSeen = new Set<number>();
  const highlights: Product[] = [];
  const remaining: Product[] = [];
  for (const product of data) {
    if (excluded.has(product.id)) continue;
    const category = product.categories[0]?.id;
    if (product.images[0]?.src && category && !categoriesSeen.has(category)) {
      categoriesSeen.add(category);
      highlights.push(product);
    } else {
      remaining.push(product);
    }
  }
  return [...highlights, ...remaining].slice(0, 6);
}

export default async function Home() {
  const [slides, best, arrivals, ritualArt] = await Promise.all([
    getHomeHeroSlides(),
    getSelectionProducts("best-sellers", 6),
    getSelectionProducts("new-arrivals", 12),
    getRitualArt(),
  ]);
  const featured = best.length ? best : await catalogueHighlights(arrivals);
  const featuredIds = new Set(featured.map((product) => product.id));
  const [featuredCards, arrivalCards] = await Promise.all([
    Promise.all(featured.map(card)),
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
        <h2 id="shop-by-category">
          <span className="rh-title-rule" aria-hidden="true" />
          Shop by Category
          <span className="rh-title-rule" aria-hidden="true" />
        </h2>
        <div className="review-photos">
          <CategoryCards />
        </div>
      </section>
      <div className="mh-wrap" id="featured-products">
        <HomeRail
          title="Featured Products"
          href={best.length ? "/shop?selection=best-sellers" : "/shop"}
          products={featuredCards}
        />
      </div>
      <Link href="/about" className="mh-wrap roots-teaser">
        <h2>Our Roots</h2>
        <p>{rootsOpening}</p>
        <span className="mh-button mh-button-primary">Read Our Story</span>
      </Link>
      <div className="mh-wrap">
        <Link
          className="mh-banner mh-banner-incense mh-banner-artwork-layout"
          href="/collections/sacred-incense"
        >
          <RitualArt initial={ritualArt} />
          <div className="mh-ritual-content">
            <h2>Make room for a little ritual.</h2>
            <p>Explore sacred woods, fragrant resins and incense for your daily rituals.</p>
            <span className="mh-cta-lift">
              <span className="mh-button mh-button-primary">Explore incense</span>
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
          <span className="roots-photo" aria-hidden="true" />
          <h2>Our Roots</h2>
          <p>{rootsOpening}</p>
          <p>
            In 2015, we opened Katukina.com, the world’s first dedicated Rapé
            platform, with a rich and varied collection of Rapé prepared in small
            batches by Indigenous communities in Acre, Brazil.
          </p>
          <p>
            We chose our name in honour of the Katukina people, among the first
            in the region to share their sacred medicines with the wider world.
          </p>
          <span className="mh-button mh-button-primary">Read Our Story</span>
        </Link>
        <Link href="/collections/giftshop" className="review-gift">
          <h2>Gift Shop</h2>
          <p>Meaningful gifts for everyday rituals, special occasions and the people you care about.</p>
          <span className="mh-button">Visit the Gift Shop</span>
        </Link>
      </section>
      <ConexaoAncestral />
      <section className="mh-wrap home-journal" aria-labelledby="home-journal">
        <h2 id="home-journal">From the Journal</h2>
        <div className="home-journal-layout">
          <div className="home-journal-intro">
            <h3>The world behind our products</h3>
            <p>Get to know the plants, the places they grow and the people who work with them. Explore their stories and learn how these products are made and what they mean in different cultures.</p>
            <Link href="/journal" className="mh-cta-lift">
              <span className="mh-button mh-button-primary">Explore the Journal</span>
            </Link>
          </div>
          <ul className="home-journal-stories">
            {[
              { slug: "yawanawa", title: "Yawanawá", category: "Indigenous peoples", fallback: "/images/home/journal/yawanawa-1.webp",
                excerpt: "The Yawanawa hold a sacred bond with the forest and its plant medicines." },
              { slug: "bobinsana", title: "Bobinsana", category: "Plants",
                excerpt: "The teachings of Bobinsana are said to come in the form of songs, subtle voices, and inner visions." },
              { slug: "kaxinawa", title: "Huni Kuin (Kaxinawá)", category: "Indigenous peoples", fallback: "/images/home/journal/kaxinawa-1.webp",
                excerpt: "The use of traditional songs and stories passed down from elders plays a critical role in language education." },
            ].map((story) => (
                <li key={story.slug}>
                  <Link href={`/journal/${story.slug}`}>
                    <span className="home-journal-photo">
                      <img src={sharedJournalPhoto(story.slug) ?? story.fallback ?? "/images/forest.jpg"} alt="" loading="lazy" />
                    </span>
                    <div className="home-journal-story-copy">
                      <small>{story.category}</small>
                      <h3>{story.title}</h3>
                      <p>{story.excerpt}</p>
                    </div>
                    <span aria-hidden="true">›</span>
                  </Link>
                </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
