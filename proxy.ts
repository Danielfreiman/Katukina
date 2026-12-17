import { NextRequest, NextResponse } from "next/server";
import { wordpressOrigin } from "./lib/wordpress/origin.mjs";

export function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;
  if (process.env.WOO_URL && path === "/wp-admin/admin-ajax.php" && request.method === "POST" &&
      ["katukina_customer_login", "katukina_customer_register", "katukina_customer_logout"].includes(request.nextUrl.searchParams.get("action") || "")) {
    const storefront = new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3001").origin;
    if (request.headers.get("origin") !== storefront || !request.headers.get("content-type")?.startsWith("application/json"))
      return NextResponse.json({ message: "Invalid request origin." }, { status: 403 });
    const headers = new Headers(request.headers);
    headers.set("origin", wordpressOrigin());
    return NextResponse.next({ request: { headers } });
  }
  if (path === "/wp-admin") {
    const url = request.nextUrl.clone();
    url.pathname = "/wp-admin/";
    return NextResponse.redirect(url, 308);
  }
  if (/^\/wp-admin(?:\/|$)/i.test(path) && !path.startsWith("/wp-admin")) {
    const url = request.nextUrl.clone();
    url.pathname = path.replace(/^\/wp-admin/i, "/wp-admin");
    return NextResponse.redirect(url, 308);
  }
  if (
    path.length > 1 &&
    path.endsWith("/") &&
    !/^\/products\/[^/]+\/$/.test(path) &&
    !/^\/(wp-admin|wp-json|wp-content|wp-includes|wc-api)(\/|$)/.test(path)
  ) {
    const url = request.nextUrl.clone();
    url.pathname = path.replace(/\/+$/, "");
    return NextResponse.redirect(url, 308);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
