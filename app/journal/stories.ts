import { journalTitle, journalExcerpt } from "@/lib/wordpress/journal-copy";
import { firstReadingImage } from "@/lib/wordpress/reading-content";
import { wordpressGet } from "@/lib/wordpress/client";
import type { Editorial } from "@/lib/wordpress/content";
import { plainText } from "@/lib/wordpress/text";
import { archiveStories, exampleSlugs } from "./archive";
import { sharedJournalPhoto } from "./shared-photo";
type Story = Editorial & {
  _embedded?: { "wp:term"?: { taxonomy: string; name: string }[][] };
};
export async function getJournalStories() {
  const { data } = await wordpressGet<Story[]>("/wp-json/wp/v2/posts", {
    status: "publish",
    per_page: 100,
    orderby: "id",
    order: "desc",
    _embed: "wp:term,wp:featuredmedia",
  });
  const posts = data
    .filter((story) => !exampleSlugs.has(story.slug))
    .map((story) => {
      const category = story._embedded?.["wp:term"]
        ?.flat()
        .find((term) => term.taxonomy === "category");
      return {
        title: journalTitle(story.slug, plainText(story.title.rendered)),
        category: plainText(category?.name || "Journal"),
        excerpt: journalExcerpt(story.slug, plainText(story.excerpt.rendered)),
        href: `/journal/${story.slug}`,
        image:
          sharedJournalPhoto(story.slug) ||
          story._embedded?.["wp:featuredmedia"]?.[0]?.source_url ||
          firstReadingImage(story.content.rendered) ||
          "/images/forest.jpg",
      };
    });
  return [
    ...archiveStories.filter(
      (archive) => !posts.some((post) => post.href === archive.href),
    ),
    ...posts,
  ];
}
