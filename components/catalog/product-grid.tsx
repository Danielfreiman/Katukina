import { FavoriteButton } from "@/components/catalog/favorites";
import { CardRating } from "@/components/catalog/card-rating";
import Link from "next/link";
import type { ComponentPropsWithRef } from "react";
import { Product, productName, productPrice } from "@/lib/commerce/product";
import {
  canPurchase,
  quantityLimits,
  formatPrice,
} from "@/lib/commerce/product";
import { plainText } from "@/lib/wordpress/text";
import { BrandMark } from "@/components/site/brand-mark";
import { AddToCart } from "@/components/commerce/add-to-cart";
import { CatalogImage } from "./catalog-image";
import { productPath } from "@/lib/commerce/public-paths";
export function ProductGrid({
  products,
  variation,
  categorySlug,
  imageSizes = "(max-width: 600px) 45vw, (max-width: 1000px) 30vw, 320px",
  ...gridProps
}: { products: Product[]; variation?: number; categorySlug?: string; imageSizes?: string } & Omit<
  ComponentPropsWithRef<"div">,
  "children" | "className"
>) {
  if (!products.length)
    return (
      <div className="no-results">
        <BrandMark />
        <h2>No discoveries here just yet.</h2>
        <p>Explore another collection or visit again soon.</p>
        <Link className="text-link" href="/shop">
          Explore the collection
        </Link>
      </div>
    );
  return (
    <div className="product-grid product-grid-v2" {...gridProps}>
      {products.map((product) => {
        const path = productPath(product);
        const params = new URLSearchParams();
        if (variation) params.set("variation", String(variation));
        if (categorySlug && !path.startsWith(`/products/${categorySlug}/`))
          params.set("category", categorySlug);
        const href = params.size ? `${path}?${params}` : path;
        return (
          <article
            className="product-card"
            key={product.id}
            data-product-id={product.id}
          >
            <FavoriteButton
              product={{ id: product.id, name: productName(product), href: `/products/${product.slug}` }}
            />
            <Link
              href={href}
              className="product-card-link"
              tabIndex={-1}
              aria-hidden="true"
            >
              <div className="product-photo">
                <span className="card-photo-category">
                  {plainText(product.categories[0]?.name || "Collection")}
                </span>
                {product.on_sale && (
                  <span className="product-sale-badge">Sale</span>
                )}
                {product.images[0] ? (
                  <CatalogImage
                    src={product.images[0].src}
                    srcSet={product.images[0].srcset || undefined}
                    sizes={imageSizes}
                    alt=""
                    width={640}
                    height={640}
                    loading="lazy"
                  />
                ) : (
                  <span className="product-placeholder">
                    <BrandMark />
                  </span>
                )}
              </div>
            </Link>
            <div className="product-info">
              <div className="product-card-details">
                <p className="sr-only">
                  {plainText(product.categories[0]?.name || "Collection")}
                </p>
                <h3>
                  <Link href={href}>{productName(product)}</Link>
                </h3>
                <CardRating
                  rating={Number(product.average_rating)}
                  count={product.review_count || 0}
                />
                {product.type === "variable" &&
                  !!product.variations?.length && (
                    <Link className="product-more-options" href={href}>
                      {product.variations.length}{" "}
                      {product.variations.length === 1 ? "option" : "options"}
                    </Link>
                  )}
              </div>
              <p className="product-price">
                {product.type === "simple" &&
                  product.on_sale &&
                  product.prices.regular_price &&
                  Number(product.prices.regular_price) >
                    Number(product.prices.price) && (
                    <del>
                      {formatPrice(
                        product.prices.regular_price,
                        product.prices.currency_code,
                        product.prices.currency_minor_unit,
                      )}{" "}
                    </del>
                  )}
                {productPrice(product) || "View details"}
              </p>
              <p className="product-stock">
                {product.extensions?.katukina?.delivery_allowed === false ? "Unavailable for your destination" : product.is_in_stock
                  ? product.is_on_backorder
                    ? "Available on backorder"
                    : "In stock"
                  : "Out of stock"}
              </p>
            </div>
            {product.type === "simple" && canPurchase(product) ? (
              <AddToCart
                id={product.id}
                quantity={quantityLimits(product).min}
                available
                simple
              />
            ) : (
              <Link className="product-card-action" href={href}>
                {product.type === "variable" && product.is_in_stock
                  ? "Choose options"
                  : "View product"}
                <span className="sr-only"> for {productName(product)}</span>
              </Link>
            )}
          </article>
        );
      })}
    </div>
  );
}
