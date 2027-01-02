"use client";
import { AddToCart } from "@/components/commerce/add-to-cart";
import { FavoriteButton } from "@/components/catalog/favorites";
import { CardRating } from "@/components/catalog/card-rating";
import Link from "next/link";
import { CarouselHint } from "@/components/site/carousel-hint";
import { useDragScroll } from "./use-drag-scroll";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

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
