import { productPath } from "@/lib/commerce/public-paths";
import { productDescription } from "@/lib/wordpress/reading-content";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  getProduct,
  getProducts,
  getCategories,
  getVariations,
  productName,
} from "@/lib/commerce/catalog";
import { categoryTrail } from "@/lib/commerce/product";
import { plainText } from "@/lib/wordpress/text";
import { siteUrl } from "@/lib/config/site";
import { ProductPurchase } from "@/components/catalog/product-purchase";
import { ProductGrid } from "@/components/catalog/product-grid";
import { RecentlyViewed } from "@/components/catalog/recently-viewed";
import { SearchParams, singleParam } from "@/lib/commerce/catalog-query";
import "@/app/product-reference.css";
type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<SearchParams>;
};
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();
  return {
    title: productName(product),
    description: plainText(
      product.short_description || product.description,
    ).slice(0, 160),
    alternates: { canonical: productPath(product) },
  };
}
export default async function ProductPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();
  const [variations, categories, query] = await Promise.all([
    getVariations(product),
    getCategories(),
    searchParams,
  ]);
  const relatedCategory =
    product.categories.find((c) =>
      ["teaware", "puer-tea-accessories", "puer-teas"].includes(c.slug),
    ) ?? product.categories[0];
  const related = relatedCategory
    ? await getProducts({
        category: relatedCategory.id,
        per_page: 4,
        exclude: String(product.id),
        orderby: "title",
        order: "asc",
      }).catch(() => null)
    : null;
  const trail = categoryTrail(
    categories.find((category) => category.id === product.categories[0]?.id),
    categories,
  );
  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Shop", url: "/shop" },
    ...trail.map((item) => ({
      name: plainText(item.name),
      url: `/collections/${item.slug}`,
    })),
    { name: productName(product), url: productPath(product) },
  ];
  const description = productDescription(
    product.description || product.short_description,
  );
  const offers = (product.type === "variable" ? variations : [product])
    .filter(
      (p) => p.prices.price && p.is_purchasable !== false && p.is_in_stock,
    )
    .map((p) => ({
      "@type": "Offer",
      priceCurrency: p.prices.currency_code,
      price: (
        Number(p.prices.price) /
        10 ** p.prices.currency_minor_unit
      ).toFixed(p.prices.currency_minor_unit),
      availability: p.is_on_backorder
        ? "https://schema.org/BackOrder"
        : "https://schema.org/InStock",
      sku: p.sku,
      url:
        siteUrl +
        productPath(product) +
        (p.id === product.id ? "" : `?variation=${p.id}`),
    }));
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: productName(product),
      description: plainText(product.description),
      ...(product.sku ? { sku: product.sku } : {}),
      ...(offers.length ? { offers } : {}),
      image: product.images.map((image) => image.src),
      url: `${siteUrl}${productPath(product)}`,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbs.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        item: `${siteUrl}${item.url}`,
      })),
    },
  ];
  const attributes =
    product.attributes?.filter((attribute) => !attribute.has_variations) ?? [];
  return (
    <main
      id="content"
      className="shell page-content product-page product-page-v2 pdp-reference"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        {breadcrumbs.map((item, index) => (
          <span key={item.url}>
            {index > 0 && " / "}
            {index === breadcrumbs.length - 1 ? (
              <span aria-current="page">{item.name}</span>
            ) : (
              <Link href={item.url}>{item.name}</Link>
            )}
          </span>
        ))}
      </nav>
      <ProductPurchase
        key={product.id}
        product={product}
        variations={variations}
        initialVariation={Number(singleParam(query.variation)) || 0}
      />
      <nav className="pdp-section-navigation" aria-label="Product sections">
        <a href="#product-description">Product Information</a>
        <a href="#product-specifications">Specifications</a>
        {!!related?.data.length && (
          <a href="#related-products">More to discover</a>
        )}
      </nav>
      <section className="product-information" aria-label="Product Information">
        <div id="product-description">
          <h2>Product Information</h2>
          {product.description || product.short_description ? (
            <div className="product-description-text">{description}</div>
          ) : (
            <p className="product-description-text">
              Additional product information is not available yet.
            </p>
          )}
        </div>
        <div id="product-specifications">
          <h2>Specifications</h2>
          <dl className="product-facts">
            <div>
              <dt>Product reference</dt>
              <dd>{product.sku || product.id}</dd>
            </div>
            {attributes.map((attribute) => (
              <div key={attribute.name}>
                <dt>{plainText(attribute.name)}</dt>
                <dd>
                  {attribute.terms
                    .map((term) => plainText(term.name))
                    .join(", ")}
                </dd>
              </div>
            ))}
          </dl>
          <div className="product-category-tags">
            {product.categories.map((category) => (
              <Link href={`/collections/${category.slug}`} key={category.id}>
                {plainText(category.name)}
              </Link>
            ))}
          </div>
        </div>
      </section>
      {!!related?.data.length && (
        <section className="related-products" id="related-products">
          <div className="related-heading">
            <h2>More to discover</h2>
            <Link
              className="text-link"
              href={`/collections/${relatedCategory.slug}`}
            >
              Explore the category
            </Link>
          </div>
          <ProductGrid products={related.data} />
        </section>
      )}
      <RecentlyViewed currentId={product.id} />
    </main>
  );
}
