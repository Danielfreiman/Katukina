"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import type { relatedPage } from "@/lib/commerce/related-products";
import { ProductGrid } from "./product-grid";

type Page = Awaited<ReturnType<typeof relatedPage>>;
type Props = {
  initial: Page;
  category: { id: number; name: string; slug: string };
  currentId: number;
};

export function RelatedProducts({ initial, category, currentId }: Props) {
  const [list, setList] = useState({ ...initial, page: 1, initial });
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const grid = useRef<HTMLDivElement>(null);
  // A destination or currency change refreshes the server-rendered first page.
  if (list.initial !== initial) {
    setList({ ...initial, page: 1, initial });
    setFailed(false);
  }

  async function loadMore(focusNew: boolean) {
    if (loading) return;
    setLoading(true);
    setFailed(false);
    try {
      const page = list.page + 1;
      const response = await fetch(
        `/api/related-products?category=${category.id}&exclude=${currentId}&page=${page}`,
        { cache: "no-store" },
      );
      if (!response.ok) throw new Error("Products unavailable");
      const next: Page = await response.json();
      const seen = new Set(list.data.map((p) => p.id));
      const added = next.data.filter((p) => !seen.has(p.id));
      setList((previous) => previous.initial !== initial ? previous : {
        ...next, initial, page, data: [...previous.data, ...added],
      });
      if (focusNew && added.length) {
        requestAnimationFrame(() => {
          grid.current?.querySelector<HTMLElement>(`[data-product-id="${added[0].id}"] h3 a`)?.focus();
        });
      }
    } catch {
      setFailed(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="related-products" id="related-products" aria-labelledby="related-title">
      <div className="related-heading">
        <h2 id="related-title">More in {category.name}</h2>
        <Link href={`/collections/${category.slug}`}>
          View category <ArrowRight size={16} aria-hidden />
        </Link>
      </div>
      <ProductGrid
        ref={grid}
        id="related-grid"
        products={list.data}
        categorySlug={category.slug}
        imageSizes="(max-width: 559px) 42vw, 180px"
        aria-busy={loading}
      />
      <div className="related-pagination">
        <span role="status">
          {failed ? "Could not load more products." :
            `${list.data.length} of ${list.total} ${list.total === 1 ? "product" : "products"}`}
        </span>
        {list.page < list.pages && (
          <button type="button" disabled={loading} onClick={(event) => loadMore(event.detail === 0)} aria-controls="related-grid">
            {loading ? "Loading…" : failed ? "Try again" : "Show more"}
            <ChevronDown size={16} aria-hidden />
          </button>
        )}
      </div>
    </section>
  );
}
