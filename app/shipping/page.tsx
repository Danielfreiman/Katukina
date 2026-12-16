import Link from "next/link";
import { EditorialHeader } from "@/components/site/editorial-header";
import { ShippingCalculator } from "@/components/commerce/shipping";
import { wordpressGet } from "@/lib/wordpress/client";
import { CommerceConfig } from "@/lib/commerce/types";
export const metadata = {
  title: "Shipping & destinations",
  alternates: { canonical: "/shipping" },
  robots: { index: false, follow: true },
};
export default async function Shipping() {
  const { data } = await wordpressGet<CommerceConfig>(
    "/wp-json/katukina/v1/commerce/config",
  );
  return (
    <main id="content">
      <EditorialHeader contentClass="shipping-heading-inner" title="Shipping & destinations" />
      <div className="shell page-content commerce-page shipping-page">
        <ShippingCalculator config={data} />
        <Link className="text-link" href="/faq">
          Frequently Asked Questions
        </Link>
      </div>
    </main>
  );
}
