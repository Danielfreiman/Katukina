import { productPath } from "@/lib/commerce/public-paths";
import { productDescription } from "@/lib/wordpress/reading-content";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowDown, BookOpen, List } from "lucide-react";
import {
  getProduct,
  getCategories,
  getVariations,
  productName,
} from "@/lib/commerce/catalog";
import { categoryTrail } from "@/lib/commerce/product";
import { plainText } from "@/lib/wordpress/text";
import { siteUrl } from "@/lib/config/site";
import { ProductPurchase } from "@/components/catalog/product-purchase";
import { RelatedProducts } from "@/components/catalog/related-products";
import { firstRelatedPage, productCategories } from "@/lib/commerce/related-products";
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
  const choices = productCategories(product, categories, singleParam(query.category));
  const related = await firstRelatedPage(choices, product.id).catch(() => null);
  const trail = categoryTrail(choices[0], categories);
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
      <section className="product-information" id="product-description" aria-labelledby="product-information-title">
        <header className="pdp-information-header">
          <h2 id="product-information-title">
            <BookOpen size={22} strokeWidth={1.7} aria-hidden />
            Product Information
          </h2>
          <nav className="pdp-section-navigation" aria-label="Product sections">
            <a href="#product-specifications">
              Specifications <ArrowDown size={15} aria-hidden />
            </a>
            {related && (
              <a href="#related-products">
                More to discover <ArrowDown size={15} aria-hidden />
              </a>
            )}
          </nav>
        </header>
        {product.description || product.short_description ? (
          <div className="product-description-text">{description}</div>
        ) : (
          <p className="product-description-text">
            Additional product information is not available yet.
          </p>
        )}
        <div id="product-specifications">
          <h2><List size={20} strokeWidth={1.8} aria-hidden />Specifications</h2>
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
      {related && (
        <RelatedProducts
          key={`${product.id}-${related.category.id}`}
          currentId={product.id}
          category={{
            id: related.category.id,
            slug: related.category.slug,
            name: plainText(related.category.name),
          }}
          initial={related.result}
        />
      )}
      <RecentlyViewed currentId={product.id} />
    </main>
  );
}
