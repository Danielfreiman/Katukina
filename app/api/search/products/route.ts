import { productPath } from "@/lib/commerce/public-paths";
import { suggestions } from "@/lib/commerce/discovery";
import { productName, productPrice } from "@/lib/commerce/product";

export async function GET(request: Request) {
  const query = new URL(request.url).searchParams.get("q")?.trim() ?? "";
  const headers = { "Cache-Control": "private, no-store" };
  if (query.length > 100)
    return Response.json(
      { error: "Search is too long." },
      { status: 400, headers },
    );
  if (query.length < 2) return Response.json({ products: [] }, { headers });
  try {
    const result = await suggestions(query);
    return Response.json(
      {
        total: result.total,
        products: [
          ...(result.category
            ? [
                {
                  id: -result.category.id,
                  name: result.category.name,
                  href: `/collections/${result.category.slug}`,
                  image: null,
                  price: "View collection",
                },
              ]
            : []),
          ...result.data.map((product) => ({
            id: product.id,
            name: productName(product),
            href:
              productPath(product) +
              (result.variation ? `?variation=${result.variation}` : ""),
            image:
              product.images[0]?.thumbnail || product.images[0]?.src || null,
            price: productPrice(product),
          })),
        ],
      },
      { headers },
    );
  } catch {
    return Response.json(
      { error: "Suggestions are temporarily unavailable." },
      { status: 503, headers },
    );
  }
}
