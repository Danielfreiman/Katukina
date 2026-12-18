"use client";
import { AddToCart } from "@/components/commerce/add-to-cart";
import { FavoriteButton } from "@/components/catalog/favorites";
import { CardRating } from "@/components/catalog/card-rating";
import Link from "next/link";
import { CarouselHint } from "@/components/site/carousel-hint";
import { useDragScroll } from "./use-drag-scroll";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

export type HomeProduct = {
  id: number;
  quickId?: number;
  choices?: { id: number; label: string; price: string }[];
  name: string;
  href: string;
  image: string | null;
  price: string;
  regular: string | null;
  restricted?: boolean;
  inStock: boolean;
  rating: number;
  reviews: number;
  category: string;
  sku: string;
  summary: string;
  variable: boolean;
  optionCount: number;
  onSale: boolean;
  backorder: boolean;
};
export function HomeCard({ product }: { product: HomeProduct }) {
  const [choice, setChoice] = useState(0);
  const selected = product.choices?.find((option) => option.id === choice);
  const quickId = selected?.id || product.quickId;
  return (
    <article className="rh-product" data-product-id={product.id}>
      <FavoriteButton product={product} />
      <Link className="rh-product-photo" href={product.href}>
        <span className="rh-photo-category">{product.category}</span>
        <span className="sr-only">{product.name}</span>
        {product.image ? (
          <img
            src={product.image}
            alt=""
            width={240}
            height={200}
            loading="lazy"
          />
        ) : (
          <span>Image unavailable</span>
        )}
        {product.onSale && <span className="rh-product-badge">Sale</span>}
      </Link>
      <div className="rh-product-details">
        <h3 className="rh-product-name">
          <Link href={product.href}>{product.name}</Link>
        </h3>
        <div className="rh-product-meta">
          {product.variable && product.optionCount > 0 && (
            <span>
              {product.optionCount}{" "}
              {product.optionCount === 1 ? "option" : "options"}
            </span>
          )}
        </div>
        <CardRating rating={product.rating} count={product.reviews} />
        <div className="rh-product-purchase">
          <p className="rh-product-price">
            {selected?.price ?? product.price}
            {product.regular && <del>{product.regular}</del>}
          </p>
          <small
            className={`rh-stock${product.inStock ? " is-available" : ""}`}
          >
            {product.restricted ? "Unavailable for your destination" : product.inStock
              ? product.backorder
                ? "Available on backorder"
                : "In stock"
              : "Out of stock"}
          </small>
          {!!product.choices?.length && (
            <label>
              Choose Size
              <select
                value={choice}
                onChange={(event) => setChoice(Number(event.target.value))}
              >
                <option value={0}>Choose options</option>
                {product.choices.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label} · {option.price}
                  </option>
                ))}
              </select>
            </label>
          )}
          {quickId || product.choices?.length ? (
            <AddToCart
              id={quickId ?? 0}
              available={!!quickId}
              simple={!!quickId}
            />
          ) : (
            <Link className="rh-product-cta" href={product.href}>
              {product.variable && product.inStock
                ? "Choose options"
                : "View product"}
              <span className="sr-only"> for {product.name}</span>
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
export function HomeRail({
  title,
  href,
  products,
  children,
}: {
  title: string;
  href?: string;
  products?: HomeProduct[];
  children?: ReactNode;
}) {
  const track = useRef<HTMLDivElement>(null);
  const dragScroll = useDragScroll();
  const [edges, setEdges] = useState({ start: true, end: true });
  const canScroll = !edges.start || !edges.end;
  const update = () => {
    const el = track.current;
    if (el)
      setEdges({
        start: el.scrollLeft < 2,
        end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2,
      });
  };
  useEffect(() => {
    const observer = new ResizeObserver(update);
    if (track.current) observer.observe(track.current);
    update();
    return () => observer.disconnect();
  }, [products]);
  const move = (direction: number) =>
    track.current?.scrollBy({
      left: direction * track.current.clientWidth,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  return (
    <section className="rh-rail" aria-label={title}>
      <div className="rh-section-title">
        <h2>{title}</h2>
        <span className="rh-title-rule" aria-hidden />
        {href && <Link href={href}>View all</Link>}
      </div>
      <div className="rh-rail-body">
        {canScroll && <button
          className="rh-arrow rh-prev"
          aria-label={`Previous ${title}`}
          disabled={edges.start}
          onClick={() => move(-1)}
        >
          <ChevronLeft size={20} />
        </button>}
        <div
          {...dragScroll}
          ref={track}
          className="rh-product-track"
          onScroll={update}
          role="region"
          aria-label={`${title}: use arrow keys to browse`}
        >
          {children ??
            products?.map((product) => (
              <HomeCard key={product.id} product={product} />
            ))}
        </div>
        {canScroll && <button
          className="rh-arrow rh-next"
          aria-label={`Next ${title}`}
          disabled={edges.end}
          onClick={() => move(1)}
        >
          <ChevronRight size={20} />
        </button>}
      </div>
      {canScroll && <CarouselHint />}
      {products?.length === 0 && (
        <p className="rh-empty">
          This collection is currently unavailable.{" "}
          <Link href="/shop">Browse all products</Link>
        </p>
      )}
    </section>
  );
}
const campaigns = [
  {
    title: "Walk the Ancestral Path",
    text: "Connect with the forest through sacred plants and ritual tools.",
    href: "/shop",
    cta: "Shop now",
    image: "/images/legacy-storefront/banners/discover-katukina.webp",
  },
  {
    title: "A Breath of Connection",
    text: "Tepi & Kuripe for moments of presence and sacred ritual.",
    href: "/collections/kuripe-and-tepi",
    cta: "Shop Tepi & Kuripe",
    image: "/images/legacy-storefront/banners/tepi-kuripe.webp",
  },
  {
    title: "Let Your Prayers Rise",
    text: "Sacred woods, resins and incense for your rituals.",
    href: "/collections/sacred-incense",
    cta: "Shop incense",
    image: "/images/legacy-storefront/banners/sacred-incense.webp",
  },
];
export function HomeCampaigns() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      if (motion.matches) setPaused(true);
    };
    update();
    motion.addEventListener("change", update);
    return () => motion.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    if (paused || hovered) return;
    const timer = setInterval(() => {
      if (!document.hidden)
        setActive((index) => (index + 1) % campaigns.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [paused, hovered]);
  return (
    <section
      className="rh-campaigns"
      aria-label="Katukina highlights"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setPaused(true)}
    >
      <div className="rh-campaign-pair">
        {[0, 1].map((offset) => {
          const campaign = campaigns[(active + offset) % campaigns.length];
          return (
            <article className="rh-campaign" key={offset}>
              <img
                src={campaign.image}
                alt=""
                width={680}
                height={510}
                fetchPriority={offset === 0 ? "high" : undefined}
              />
              <div>
                <h2>{campaign.title}</h2>
                <p>{campaign.text}</p>
              </div>
              <Link
                className="button primary rh-campaign-cta"
                href={campaign.href}
              >
                {campaign.cta}
              </Link>
            </article>
          );
        })}
      </div>
      <button
        className="rh-arrow rh-prev"
        aria-label="Previous campaign"
        onClick={() =>
          setActive(
            (index) => (index + campaigns.length - 1) % campaigns.length,
          )
        }
      >
        <ChevronLeft size={20} />
      </button>
      <button
        className="rh-arrow rh-next"
        aria-label="Next campaign"
        onClick={() => setActive((index) => (index + 1) % campaigns.length)}
      >
        <ChevronRight size={20} />
      </button>
      <div className="rh-campaign-counter">
        <button
          aria-label={paused ? "Play campaigns" : "Pause campaigns"}
          onClick={() => setPaused((value) => !value)}
        >
          {paused ? <Play size={13} /> : <Pause size={13} />}
        </button>
        <span aria-live="off">
          {active + 1} / {campaigns.length}
        </span>
      </div>
    </section>
  );
}
export function HomeCollectionTabs({
  collections,
}: {
  collections: { name: string; slug: string; products: HomeProduct[] }[];
}) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [edges, setEdges] = useState({ start: true, end: true });
  const updateEdges = () => {
    const el = panelRefs.current[active];
    if (el)
      setEdges({
        start: el.scrollLeft < 2,
        end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2,
      });
  };
  useEffect(() => {
    const el = panelRefs.current[active];
    if (!el) return;
    const observer = new ResizeObserver(updateEdges);
    observer.observe(el);
    updateEdges();
    return () => observer.disconnect();
  }, [active, collections]);
  const move = (direction: number) => {
    const el = panelRefs.current[active];
    el?.scrollBy({
      left: direction * el.clientWidth,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  };
  const dragScroll = useDragScroll();
  const collection = collections[active];
  if (!collection) return null;
  return (
    <section className="rh-tabbed" aria-labelledby="rh-tabbed-title">
      <div className="rh-section-title">
        <h2 id="rh-tabbed-title">Browse products by collection</h2>
        <Link href={`/collections/${collection.slug}`}>
          View all {collection.name}
        </Link>
      </div>
      <div
        className="rh-tabs"
        role="tablist"
        aria-label="Product collections"
        onKeyDown={(event) => {
          let next = active;
          if (event.key === "ArrowRight")
            next = (active + 1) % collections.length;
          else if (event.key === "ArrowLeft")
            next = (active + collections.length - 1) % collections.length;
          else if (event.key === "Home") next = 0;
          else if (event.key === "End") next = collections.length - 1;
          else return;
          event.preventDefault();
          setActive(next);
          tabRefs.current[next]?.focus();
        }}
      >
        {collections.map((item, index) => (
          <button
            key={item.slug}
            ref={(el) => {
              tabRefs.current[index] = el;
            }}
            id={`rh-tab-${item.slug}`}
            role="tab"
            aria-controls={`rh-panel-${item.slug}`}
            aria-selected={index === active}
            tabIndex={index === active ? 0 : -1}
            onClick={() => setActive(index)}
          >
            {item.name}
          </button>
        ))}
      </div>
      <div className="rh-rail-body">
        <button
          className="rh-arrow rh-prev"
          aria-label={`Previous ${collection.name} products`}
          aria-controls={`rh-panel-${collection.slug}`}
          disabled={edges.start}
          onClick={() => move(-1)}
        >
          <ChevronLeft size={20} />
        </button>
        {collections.map((item, index) => (
          <div
            key={item.slug}
            {...dragScroll}
            ref={(el) => {
              panelRefs.current[index] = el;
            }}
            onScroll={index === active ? updateEdges : undefined}
            id={`rh-panel-${item.slug}`}
            role="tabpanel"
            aria-labelledby={`rh-tab-${item.slug}`}
            hidden={index !== active}
            className="rh-tab-products"
          >
            {item.products.map((product) => (
              <HomeCard key={product.id} product={product} />
            ))}
            {!item.products.length && (
              <p>
                No products available in this collection.{" "}
                <Link href={`/collections/${item.slug}`}>View collection</Link>
              </p>
            )}
          </div>
        ))}
        <button
          className="rh-arrow rh-next"
          aria-label={`Next ${collection.name} products`}
          aria-controls={`rh-panel-${collection.slug}`}
          disabled={edges.end}
          onClick={() => move(1)}
        >
          <ChevronRight size={20} />
        </button>
      </div>
      {!(edges.start && edges.end) && <CarouselHint />}
    </section>
  );
}
