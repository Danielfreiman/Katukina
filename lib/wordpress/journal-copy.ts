import { producers } from "@/lib/commerce/departments";
const names: Record<string, string> = Object.fromEntries(
  producers.slice(0, 12).map((p) => [p.slug.slice(5), p.name]),
);
Object.assign(names, {
  kaxinawa: "Huni Kuin (Kaxinawá)",
  "fulni-o": "Fulni-ô",
  kulina: "Kulina",
});
export function journalTitle(slug: string, title: string) {
  return names[slug] ? `The ${names[slug]} Tribe` : title;
}
export function journalExcerpt(slug: string, text: string) {
  if (slug === "yawanawa")
    return "The Yawanawá live along the Gregório River in Acre, Brazil.";
  if (slug === "shanenawa")
    return "The Shanenawa live near Feijó in Acre. Their name means “people of the blue bird”.";
  const excerpt = text.replace(/^Introduction\s*[:–—-]?\s*/i, "").trim();
  return excerpt.length > 165
    ? excerpt.slice(0, 162).replace(/\s+\S*$/, "") + "…"
    : excerpt;
}
