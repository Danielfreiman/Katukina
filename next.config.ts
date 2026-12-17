import { readFileSync } from "node:fs";
import type { NextConfig } from "next";
import { wordpressOrigin } from "./lib/wordpress/origin.mjs";
const legacyCategories: string[] = JSON.parse(readFileSync("lib/commerce/legacy-categories.json", "utf8"));
const backend = wordpressOrigin();
const nextConfig: NextConfig = {
  // A temporary preview can build independently of the local dev server.
  distDir: process.env.KATUKINA_BUILD_DIR || ".next",
  devIndicators: false,
  experimental: {
    agentUpgrade: "security",
  },
  // WordPress requires /wp-admin/; Next's automatic slash removal would loop.
  skipTrailingSlashRedirect: true,
  async redirects() {
    return [
      {
        source: "/pagina-inexistente",
        destination: "/page-not-found",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    const paths = [
      "/wp-admin/:path+",
      "/wp-login.php",
      "/wp-json/:path*",
      "/wp-content/uploads/:path*",
      "/wp-content/plugins/:path*",
      "/wp-content/themes/:path*",
      "/wp-includes/:path*",
      "/wp-cron.php",
      "/wc-api/:path*",
    ];
    return {
      beforeFiles: [
        { source: "/doc/:slug", destination: "/journal/:slug" },
        { source: "/sign-in", destination: "/account" },
        ...legacyCategories.map((slug) => ({
          source: `/products/${slug}{/}?`,
          destination: `/collections/${slug}`,
        })),
        {
          source: "/new-arrivals{/}?",
          destination: "/shop?selection=new-arrivals",
        },
        {
          source: "/restocked{/}?",
          destination: "/shop?selection=back-in-stock",
        },
        {
          source: "/special-offers{/}?",
          destination: "/shop?selection=special-offers",
        },
        { source: "/wp-admin", destination: `${backend}/wp-admin/` },
        ...paths.map((source) => ({
          source,
          destination: `${backend}${source}`,
        })),
      ],
      afterFiles: [],
      fallback: [],
    };
  },
};
export default nextConfig;
