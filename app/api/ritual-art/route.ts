import { getRitualArt } from "@/lib/ritual-art";

export async function GET() {
  if (process.env.NODE_ENV !== "development") return new Response(null, { status: 404 });
  return Response.json(await getRitualArt(), { headers: { "Cache-Control": "no-store" } });
}
