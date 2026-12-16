"use client";

import Link from "next/link";
import Form from "next/form";
import { useRouter } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { Search } from "lucide-react";

type Suggestion = {
  id: number;
  name: string;
  href: string;
  image: string | null;
  price: string | null;
};
type Result = {
  total?: number;
  query: string;
  status: "loading" | "ready" | "error";
  products: Suggestion[];
};

export function ProductSearch({
  onNavigate,
  inline = false,
}: {
  onNavigate: () => void;
  inline?: boolean;
}) {
  const [expanded, setExpanded] = useState(!inline);
  const [value, setValue] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [active, setActive] = useState(-1);
  const id = useId();
  const router = useRouter();
  const query = value.trim();
  const current = result?.query === query ? result : null;
  const products = current?.status === "ready" ? current.products : [];
  const selected = expanded ? products[active] : undefined;
  function closeSuggestions() {
    setExpanded(false);
    setActive(-1);
  }
  function finishSearch() {
    closeSuggestions();
    onNavigate();
  }

  useEffect(() => {
    if (selected)
      document
        .getElementById(`${id}-${selected.id}`)
        ?.scrollIntoView({ block: "nearest" });
  }, [selected, id]);

  useEffect(() => {
    if (query.length < 2) return;
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setResult({ query, status: "loading", products: [] });
      try {
        const response = await fetch(
          `/api/search/products?q=${encodeURIComponent(query)}`,
          { signal: controller.signal },
        );
        if (!response.ok) throw new Error("Search unavailable");
        const data = await response.json();
        if (!controller.signal.aborted)
          setResult({
            query,
            status: "ready",
            products: data.products,
            total: data.total,
          });
      } catch {
        if (!controller.signal.aborted)
          setResult({ query, status: "error", products: [] });
      }
    }, 250);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  return (
    <div
      className={inline ? "live-search inline-search" : "live-search shell"}
      onFocus={() => setExpanded(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          closeSuggestions();
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") closeSuggestions();
      }}
    >
      <Form
        className="search"
        action="/shop"
        role="search"
        onSubmit={finishSearch}
      >
        <Search size={24} aria-hidden />
        <input
          autoFocus={!inline}
          name="q"
          value={value}
          maxLength={100}
          autoComplete="off"
          role="combobox"
          aria-label="Search the collection"
          aria-autocomplete="list"
          aria-expanded={expanded && products.length > 0}
          aria-controls={`${id}-results`}
          aria-activedescendant={selected ? `${id}-${selected.id}` : undefined}
          aria-describedby={`${id}-status`}
          placeholder="Search products"
          onChange={(event) => {
            setValue(event.target.value);
            setActive(-1);
            setExpanded(true);
          }}
          onKeyDown={(event) => {
            if (
              (event.key === "ArrowDown" || event.key === "ArrowUp") &&
              products.length
            ) {
              event.preventDefault();
              setExpanded(true);
              if (event.key === "ArrowDown")
                setActive((index) => (index + 1) % products.length);
              else
                setActive((index) =>
                  index <= 0 ? products.length - 1 : index - 1,
                );
            }
            if (event.key === "Enter" && selected) {
              event.preventDefault();
              router.push(selected.href);
              finishSearch();
            }
          }}
        />
        <button className="button primary" aria-label="Search">
          Search
        </button>
      </Form>
      <div className="search-results-panel" hidden={!expanded}>
        <p className="search-status" id={`${id}-status`} role="status">
          {query.length < 2
            ? "Type at least 2 characters to find products."
            : !current || current.status === "loading"
              ? "Searching…"
              : current.status === "error"
                ? "Suggestions are unavailable. Press Enter to search the shop."
                : products.length
                  ? `${current.total ?? products.length} products found. Use the arrow keys to choose.`
                  : "No products found for this search."}
        </p>
        <ul
          className="search-suggestions"
          id={`${id}-results`}
          role="listbox"
          aria-label="Suggested products"
        >
          {products.map((product, index) => (
            <li key={product.id} role="none">
              <Link
                href={product.href}
                role="option"
                id={`${id}-${product.id}`}
                aria-selected={active === index}
                tabIndex={-1}
                onMouseDown={(event) => event.preventDefault()}
                onClick={finishSearch}
              >
                {product.image && (
                  <img src={product.image} alt="" width={56} height={56} />
                )}
                <span>
                  <strong>{product.name}</strong>
                  <span>{product.price}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        {query.length >= 2 && (
          <Link
            className="search-all text-link"
            href={`/shop?q=${encodeURIComponent(query)}`}
            onClick={finishSearch}
          >
            View all results for “{query}”
          </Link>
        )}
      </div>
    </div>
  );
}
