"use client";
import { departments } from "@/lib/commerce/departments";
import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import Form from "next/form";
import { SlidersHorizontal, X, Search } from "lucide-react";
import { Category, categoryTrail } from "@/lib/commerce/product";
import type { Brand } from "@/lib/commerce/catalog";
import {
  CatalogQuery,
  catalogHref,
  sortOptions,
} from "@/lib/commerce/catalog-query";
import { plainText } from "@/lib/wordpress/text";

type Props = {
  facets?: Record<string, string[]>;
  path: string;
  query: CatalogQuery;
  categories: Category[];
  selectedCategory?: Category;
  brands: Brand[];
  currency: string;
  precision: number;
  inStock: number;
};
function CategoryLinks({ query, categories, selectedCategory }: Props) {
  const [expanded, setExpanded] = useState(false);
  const listId = useId();
  const catalogGroups = departments.map((group) => group.slug);
  const children = categories.filter(
    (item) =>
      item.parent === (selectedCategory?.id ?? 0) &&
      item.count > 0 &&
      (selectedCategory ? true : catalogGroups.includes(item.slug)),
  );
  const siblings = categories.filter(
    (item) => item.parent === (selectedCategory?.parent ?? 0) && item.count > 0,
  );
  const items =
    selectedCategory && !children.length
      ? siblings.filter((item) => item.id !== selectedCategory.id)
      : children;
  const href = (slug?: string) =>
    catalogHref(slug ? `/collections/${slug}` : "/shop", query, {
      category: "",
      facets: "",
      page: 1,
    });
  return (
    <nav className="category-list" aria-label="Browse categories">
      <h2>Categories</h2>
      <Link
        className="category-root"
        href={href()}
        aria-current={!selectedCategory ? "page" : undefined}
      >
        All products
      </Link>
      {categoryTrail(selectedCategory, categories).map((item) => (
        <Link
          className="category-ancestor"
          href={href(item.slug)}
          key={item.id}
          aria-current={item.id === selectedCategory?.id ? "page" : undefined}
        >
          <span>{plainText(item.name)}</span>
          <span className="category-count">({item.count})</span>
        </Link>
      ))}
      <ul
        id={listId}
        className={
          children.length && selectedCategory ? "category-children" : undefined
        }
      >
        {(expanded ? items : items.slice(0, 9)).map((item) => (
          <li key={item.id}>
            <Link href={href(item.slug)}>
              <span>{plainText(item.name)}</span>
              <span className="category-count">({item.count})</span>
            </Link>
          </li>
        ))}
      </ul>
      {items.length > 9 && (
        <button
          type="button"
          className="filter-show-more"
          aria-expanded={expanded}
          aria-controls={listId}
          onClick={() => setExpanded(!expanded)}
        >
          {expanded
            ? "Show fewer categories"
            : `+ ${items.length - 9} more categories`}
        </button>
      )}
    </nav>
  );
}
function FilterForm(props: Props) {
  const { path, query, brands } = props;
  const id = useId();
  const [brandSearch, setBrandSearch] = useState("");
  return (
    <>
      <CategoryLinks {...props} />
      {Object.entries(props.facets ?? {})
        .filter(([, values]) => values.length || path === "/collections/rape")
        .map(([field, values]) => (
          <details className="filter-section" open key={field} data-rape-field={path === "/collections/rape" ? field.toLowerCase() : undefined}>
            <summary>{field}</summary>
            {!values.length && <p>No options are available for this filter yet.</p>}
            {values.map((value) => {
              const next = new URLSearchParams(query.facets);
              const active = next.get(field) === value;
              if (active) next.delete(field);
              else next.set(field, value);
              return (
                <Link
                  className="facet-choice"
                  key={value}
                  aria-current={active ? "true" : undefined}
                  href={catalogHref(path, query, {
                    facets: next.toString(),
                    page: 1,
                  })}
                >
                  {value}
                </Link>
              );
            })}
          </details>
        ))}
      <Form action={path} scroll={false} className="catalog-filter-form">
        {(
          [
            "selection",
            "facets",
            "sort",
            "per_page",
            "category",
            "min_price",
            "max_price",
            "stock",
            "sale",
            "rating",
          ] as const
        ).map(
          (key) =>
            query[key] && (
              <input key={key} type="hidden" name={key} value={query[key]} />
            ),
        )}
        <label htmlFor={`${id}-search`}>Search products</label>
        <div className="catalog-search-field">
          <button type="submit" aria-label="Search products">
            <Search size={16} />
          </button>
          <input
            id={`${id}-search`}
            name="q"
            defaultValue={query.q}
            maxLength={100}
            placeholder="Find a product"
          />
        </div>
        {!!brands.length && (
          <details className="filter-section" open>
            <summary>Brands</summary>
            <label className="sr-only" htmlFor={`${id}-brand-search`}>
              Find a brand
            </label>
            <input
              id={`${id}-brand-search`}
              type="search"
              placeholder="Find a brand"
              value={brandSearch}
              onChange={(event) => setBrandSearch(event.target.value)}
            />
            <div className="brand-filter-options">
              <label className="stock-checkbox">
                <input
                  type="radio"
                  name="brand"
                  value=""
                  onChange={(event) =>
                    event.currentTarget.form?.requestSubmit()
                  }
                  defaultChecked={!query.brand}
                />
                All brands
              </label>
              {brands.map((brand) => (
                <label
                  key={brand.id}
                  className="stock-checkbox"
                  hidden={
                    !plainText(brand.name)
                      .toLowerCase()
                      .includes(brandSearch.toLowerCase())
                  }
                >
                  <input
                    type="radio"
                    name="brand"
                    value={brand.slug}
                    onChange={(event) =>
                      event.currentTarget.form?.requestSubmit()
                    }
                    defaultChecked={query.brand === brand.slug}
                  />
                  {plainText(brand.name)} <span>({brand.count})</span>
                </label>
              ))}
            </div>
          </details>
        )}
      </Form>
    </>
  );
}
export function CatalogFilters(props: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const show = () => {
      const field = /^#rape-filter-(ingredient|strength|intention|origin)$/.exec(location.hash)?.[1];
      if (
        (location.hash === "#more-filters" || field) &&
        document.querySelector<HTMLElement>(".mobile-filters-button")
          ?.offsetParent &&
        !dialog.current?.open
      )
        dialog.current?.showModal();
      if (field) {
        const root = dialog.current?.open ? dialog.current : document.querySelector(".catalog-sidebar");
        const target = root?.querySelector<HTMLDetailsElement>(`[data-rape-field="${field}"]`);
        if (target) {
          target.open = true;
          target.querySelector("summary")?.focus();
          target.scrollIntoView({ block: "center" });
        }
      }
    };
    show();
    window.addEventListener("hashchange", show);
    window.addEventListener("katukina-more-filters", show);
    return () => {
      window.removeEventListener("hashchange", show);
      window.removeEventListener("katukina-more-filters", show);
    };
  }, []);
  return (
    <>
      <aside className="catalog-sidebar">
        <FilterForm {...props} />
      </aside>
      <button
        className="mobile-filters-button"
        onClick={() => dialog.current?.showModal()}
      >
        <SlidersHorizontal size={17} /> Filters
      </button>
      <dialog
        className="filter-dialog"
        ref={dialog}
        aria-label="Filter products"
        onSubmit={() => dialog.current?.close()}
      >
        <div className="filter-dialog-heading">
          <h2>Filters</h2>
          <button
            type="button"
            aria-label="Close filters"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
        </div>
        <FilterForm {...props} />
      </dialog>
    </>
  );
}
export function CatalogSort({
  path,
  query,
}: {
  path: string;
  query: CatalogQuery;
}) {
  return (
    <Form action={path} scroll={false} className="catalog-sort">
      {(
        [
          "selection",
          "facets",
          "q",
          "category",
          "min_price",
          "max_price",
          "stock",
          "sale",
          "rating",
          "brand",
        ] as const
      ).map(
        (key) =>
          query[key] && (
            <input key={key} type="hidden" name={key} value={query[key]} />
          ),
      )}
      <label htmlFor="catalog-sort">Sort by</label>
      <select
        id="catalog-sort"
        name="sort"
        defaultValue={query.sort}
        onChange={(event) => event.currentTarget.form?.requestSubmit()}
      >
        {Object.entries(sortOptions).map(([value, label]) => (
          <option value={value} key={value}>
            {label}
          </option>
        ))}
      </select>
      <label htmlFor="catalog-page-size">Show</label>
      <select
        id="catalog-page-size"
        name="per_page"
        defaultValue={query.per_page}
        onChange={(event) => event.currentTarget.form?.requestSubmit()}
      >
        {[12, 24, 48].map((size) => (
          <option key={size} value={size}>
            {size}
          </option>
        ))}
      </select>
      <noscript>
        <button type="submit">Update results</button>
      </noscript>
    </Form>
  );
}
