import { EditorialPage } from "@/components/site/editorial";
export const metadata = {
  title: "Terms & Conditions",
  alternates: { canonical: "/terms" },
};
export default function Page() {
  return <EditorialPage type="pages" slug="terms" />;
}
