import { EditorialPage } from "@/components/site/editorial";
export const metadata = {
  title: "Frequently Asked Questions",
  alternates: { canonical: "/faq" },
};
export default function Page() {
  return <EditorialPage type="pages" slug="faq" />;
}
