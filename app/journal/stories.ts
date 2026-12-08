import { firstReadingImage } from "@/lib/wordpress/reading-content";
import { wordpressGet } from "@/lib/wordpress/client";
import type { Editorial } from "@/lib/wordpress/content";
import { plainText } from "@/lib/wordpress/text";
import { archiveStories, exampleSlugs } from "./archive";
type Story = Editorial & {
  date: string;
  _embedded?: { "wp:term"?: { taxonomy: string; name: string }[][] };
};
export async function getJournalStories() {
  const { data } = await wordpressGet<Story[]>("/wp-json/wp/v2/posts", {
    status: "publish", per_page: 100, orderby: "id", order: "desc", _embed: "wp:term",
  });
  const posts = data.filter(story => !exampleSlugs.has(story.slug)).map(story => {
    const category = story._embedded?.["wp:term"]?.flat().find(term => term.taxonomy === "category");
    return {
      title: plainText(story.title.rendered),
      category: plainText(category?.name || "Journal"),
      excerpt: plainText(story.excerpt.rendered),
      href: `/journal/${story.slug}`,
      image: firstReadingImage(story.content.rendered),
      date: story.date,
    };
  });
  return [...archiveStories, ...posts].sort((a, b) => Number(Boolean(b.image)) - Number(Boolean(a.image)));
}
