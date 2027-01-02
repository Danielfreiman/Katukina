import { relatedPage } from "@/lib/commerce/related-products";

export async function GET(request: Request) {
  const query = new URL(request.url).searchParams;
  const [category, exclude, page] = ["category", "exclude", "page"].map(
    (key) => Number(query.get(key)),
  );
  const headers = { "Cache-Control": "private, no-store" };
  if (![category, exclude, page].every((id) => Number.isSafeInteger(id) && id > 0))
    return Response.json({ error: "Invalid parameters." }, { status: 400, headers });
  try {
    return Response.json(await relatedPage(category, exclude, page), { headers });
  } catch {
    return Response.json({ error: "Products unavailable." }, { status: 503, headers });
  }
}
