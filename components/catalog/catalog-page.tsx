import {
  discoveryQuery,
  categoryFacets,
  facetNames,
} from "@/lib/commerce/discovery";
import {
  departments,
  producers,
  selections,
  isSelection,
} from "@/lib/commerce/departments";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight, Mail, X } from "lucide-react";
import {
  getCollectionData,
  getProducts,
  getBrands,
} from "@/lib/commerce/catalog";
import { Category, categoryTrail } from "@/lib/commerce/product";
import {
  SearchParams,
  parseCatalogQuery,
  catalogApiQuery,
  catalogHref,
} from "@/lib/commerce/catalog-query";
import { plainText } from "@/lib/wordpress/text";
import { ProductGrid } from "./product-grid";
import { CatalogFilters, CatalogSort } from "./catalog-controls";
import { RecentlyViewed } from "./recently-viewed";
import { CategoryDiscovery } from "./category-discovery";
import "@/app/category-reference.css";

export async function CatalogPage({
  params,
  category,
  categories,
}: {
  params: SearchParams;
  category?: Category;
  categories: Category[];
}) {
  const initial = parseCatalogQuery(params).query;
  const selectedCategory =
    category ?? categories.find((item) => item.slug === initial.category);
  const path = category ? `/collections/${category.slug}` : "/shop";
  const resolved = await discoveryQuery(
    initial.q,
    initial.selection,
    categories,
    selectedCategory,
  );
  const universe = resolved.query;
  const department = departments.find(
    (d) =>
      d.slug === selectedCategory?.slug ||
      d.subcategories.some((c) => c.slug === selectedCategory?.slug) ||
      (d.slug === "rape" &&
        producers.some((p) => p.slug === selectedCategory?.slug)),
  );
  const fields = department ? (facetNames[department.slug] ?? []) : [];
  const facetSelection = new URLSearchParams(initial.facets);
  const facets =
    selectedCategory && fields.length
      ? await categoryFacets(selectedCategory, fields, facetSelection)
      : { options: {}, ids: undefined };
  if (facets.ids) {
    const allowed = new Set(facets.ids);
    const ids = universe.include
      ? String(universe.include)
          .split(",")
          .map(Number)
          .filter((id) => allowed.has(id))
      : facets.ids;
    resolved.empty = !ids.length;
    universe.include = ids.join(",") || "0";
  }
  const [baseData, brands] = await Promise.all([
    resolved.empty
      ? Promise.resolve({ price_range: null, stock_status_counts: [] })
      : getCollectionData(universe),
    getBrands(),
  ]);
  const currencyData =
    baseData.price_range ?? (await getCollectionData()).price_range;
  const precision = currencyData?.currency_minor_unit ?? 2;
  const currency = currencyData?.currency_code ?? "";
  const { query, errors } = parseCatalogQuery(params, precision);
  if (category) query.category = "";
  else if (query.category && !selectedCategory) {
    query.category = "";
    errors.push("That category is unavailable. Showing all categories.");
  }
  if (query.brand && !brands.some((brand) => brand.slug === query.brand)) {
    query.brand = "";
    errors.push("That brand is unavailable. Showing all brands.");
  }
  const apiQuery = {
    ...catalogApiQuery({ ...query, q: "" }, precision),
    ...universe,
    ...(universe.include &&
    query.sort === "name-asc" &&
    ["best-sellers", "new-arrivals", "back-in-stock"].includes(query.selection)
      ? { orderby: "include" }
      : {}),
  };
  const [products, aggregate] = await Promise.all([
    resolved.empty
      ? Promise.resolve({ data: [], pages: 0, total: 0 })
      : getProducts({
          ...apiQuery,
          page: query.page,
          per_page: query.per_page,
        }),
    query.min_price ||
    query.max_price ||
    query.stock ||
    query.sale ||
    query.rating ||
    query.brand
      ? getCollectionData(apiQuery)
      : Promise.resolve(baseData),
  ]);
  const pages = Math.max(1, products.pages);
  if (query.page > pages) redirect(catalogHref(path, query, { page: pages }));
  const inStock = Number(
    aggregate.stock_status_counts?.find((item) => item.status === "instock")
      ?.count ?? 0,
  );
  const active = [
    ...(isSelection(query.selection)
      ? [{ key: "selection", text: selections[query.selection] }]
      : []),
    ...(query.facets
      ? [
          {
            key: "facets",
            text: Array.from(facetSelection.values()).join(" · "),
          },
        ]
      : []),
    ...(query.q ? [{ key: "q", text: `Search: ${query.q}` }] : []),
    ...(query.category && selectedCategory
      ? [{ key: "category", text: plainText(selectedCategory.name) }]
      : []),
    ...(query.min_price
      ? [{ key: "min_price", text: `Min: ${query.min_price} ${currency}` }]
      : []),
    ...(query.max_price
      ? [{ key: "max_price", text: `Max: ${query.max_price} ${currency}` }]
      : []),
    ...(query.stock ? [{ key: "stock", text: "In stock" }] : []),
    ...(query.sale ? [{ key: "sale", text: "On sale" }] : []),
    ...(query.rating
      ? [{ key: "rating", text: `${query.rating} stars & up` }]
      : []),
    ...(query.brand
      ? [
          {
            key: "brand",
            text: plainText(
              brands.find((brand) => brand.slug === query.brand)!.name,
            ),
          },
        ]
      : []),
  ];
  const numbers = Array.from(
    new Set([
      1,
      ...Array.from({ length: 5 }, (_, i) => query.page + i - 2).filter(
        (n) => n > 0 && n <= pages,
      ),
      pages,
    ]),
  ).sort((a, b) => a - b);
  const pageHref = (page: number) =>
    `${catalogHref(path, query, { page })}#category-products`;
  return (
    <main
      id="content"
      className={`shell page-content catalog-page${category ? " category-reference" : ""}`}
    >
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span>/</span>
        <Link href="/shop">Shop</Link>
        {categoryTrail(category, categories).map((item) => (
          <span key={item.id}>
            {" "}
            /{" "}
            <Link
              href={`/collections/${item.slug}`}
              aria-current={item.id === category?.id ? "page" : undefined}
            >
              {plainText(item.name)}
            </Link>
          </span>
        ))}
      </nav>
      <header className="catalog-intro">
        <p className="eyebrow">THE KATUKINA COLLECTION</p>
        <h1>
          {category
            ? plainText(category.name)
            : query.q
              ? `Results for “${query.q}”`
              : "The collection"}
        </h1>
        {(category?.description || !category) && (
          <p>
            {category
              ? plainText(category.description)
              : "Explore botanicals, artisan objects and traditions. Find your next discovery."}
          </p>
        )}
      </header>
      {department && category?.slug === department.slug && (
        <nav className="review-subcategories" aria-label="Subcategories">
          {department.subcategories
            .filter(
              (c) =>
                c.slug !== "kambo-stock" ||
                categories.some((cat) => cat.slug === c.slug && cat.count > 0),
            )
            .map((c) => (
              <Link key={c.slug} href={`/collections/${c.slug}`}>
                {c.name}
              </Link>
            ))}
          {department.slug === "sacred-incense" && (
            <Link href="/collections/ceremonial-objects">
              Ceremonial Objects
            </Link>
          )}
          {department.slug === "rape" && (
            <>
              <Link href="/collections/rape">All Rapé</Link>
              <details open>
                <summary>By Tribe</summary>
                {producers.slice(0, 12).map((p) => (
                  <Link key={p.slug} href={`/collections/${p.slug}`}>
                    {p.name}
                  </Link>
                ))}
              </details>
              {producers.slice(12).map((p) => (
                <Link key={p.slug} href={`/collections/${p.slug}`}>
                  {p.name}
                </Link>
              ))}
            </>
          )}
        </nav>
      )}
      {category && (
        <CategoryDiscovery
          category={category}
          categories={categories}
          query={query}
        />
      )}
      <div id="more-filters" className="catalog-layout">
        <CatalogFilters
          facets={facets.options}
          key={catalogHref(path, query)}
          path={path}
          query={query}
          categories={categories}
          currency={currency}
          precision={precision}
          inStock={inStock}
          selectedCategory={selectedCategory}
          brands={brands}
        />
        <section
          className="catalog-results"
          id="category-products"
          tabIndex={-1}
          aria-labelledby="catalog-results-heading"
        >
          <h2 id="catalog-results-heading" className="sr-only">
            Product results
          </h2>
          {resolved.category && (
            <Link href={`/collections/${resolved.category}`}>
              {categories.find((c) => c.slug === resolved.category)?.name}
            </Link>
          )}
          <div className="catalog-results-toolbar">
            <p className="catalog-result-count" role="status">
              <strong>{products.total}</strong>{" "}
              {products.total === 1 ? "product" : "products"}
              {products.total > 0 && (
                <span>
                  {" "}
                  · {(query.page - 1) * query.per_page + 1}–
                  {Math.min(query.page * query.per_page, products.total)}
                </span>
              )}
            </p>
            <CatalogSort
              key={catalogHref(path, query)}
              path={path}
              query={query}
            />
          </div>
          {errors.length > 0 && (
            <div className="commerce-error" role="alert">
              {errors.join(" ")}
            </div>
          )}
          {active.length > 0 && (
            <nav className="active-filters" aria-label="Active filters">
              {active.map((filter) => (
                <Link
                  key={filter.key}
                  href={catalogHref(path, query, { [filter.key]: "", page: 1 })}
                  aria-label={`Remove ${filter.text}`}
                >
                  {filter.text}
                  <X size={13} />
                </Link>
              ))}
              <Link
                href={
                  category
                    ? path
                    : selectedCategory
                      ? `/collections/${selectedCategory.slug}`
                      : path
                }
              >
                Clear Filters
              </Link>
            </nav>
          )}
          {products.data.length ? (
            <ProductGrid
              products={products.data}
              variation={resolved.variation}
            />
          ) : (
            <div className="no-results">
              <h2>No products found for this search.</h2>
              <p>
                No products match these filters. Try a different search or price
                range.
              </p>
              <Link
                className="button secondary"
                href={
                  category
                    ? path
                    : selectedCategory
                      ? `/collections/${selectedCategory.slug}`
                      : path
                }
              >
                Clear Filters
              </Link>{" "}
              <Link href="/shop">View All Products</Link>
            </div>
          )}
          {pages > 1 && (
            <nav className="catalog-pagination" aria-label="Pagination">
              {query.page > 1 && (
                <Link
                  href={pageHref(query.page - 1)}
                  aria-label="Previous page"
                >
                  Previous
                </Link>
              )}
              {numbers.map((number, index) => (
                <span key={number}>
                  {index > 0 && number > numbers[index - 1] + 1 && (
                    <span className="pagination-gap">…</span>
                  )}
                  <Link
                    href={pageHref(number)}
                    aria-label={`Page ${number}`}
                    aria-current={number === query.page ? "page" : undefined}
                  >
                    {number}
                  </Link>
                </span>
              ))}
              {query.page < pages && (
                <Link href={pageHref(query.page + 1)} aria-label="Next page">
                  Next
                </Link>
              )}
            </nav>
          )}
        </section>
      </div>
      {category && products.data.length > 4 && (
        <aside className="category-subscribe" aria-label="Collection updates">
          <span className="collection-mail-stamp" aria-hidden="true">
            <Mail size={28} strokeWidth={1.5} />
          </span>
          <div>
            <h2>Stay connected to the collection</h2>
            <p>
              Get new product announcements and stories from Katukina by email.
            </p>
          </div>
          <Link href="/subscribe" className="button light">
            Get email updates
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </aside>
      )}
      <RecentlyViewed />
    </main>
  );
}
