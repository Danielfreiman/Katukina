import { archiveStories } from "@/app/journal/archive";
import archiveContent from "@/app/journal/archive-content.json";
import "server-only";
import { cache } from "react";
import { wordpressGet } from "./client";
export type Editorial = {
  id: number;
  slug: string;
  modified: string;
  title: { rendered: string };
  excerpt: { rendered: string };
  content: { rendered: string };
  _embedded?: { "wp:featuredmedia"?: { source_url?: string }[] };
};
export const getEditorial = cache(
  async (type: "posts" | "pages", slug: string) => {
    const { data } = await wordpressGet<Editorial[]>(`/wp-json/wp/v2/${type}`, {
      slug,
      status: "publish",
      per_page: 1,
      _embed: "wp:featuredmedia",
    });
    if (data[0]) return data[0];
    const archived = type === "posts" && archiveStories.find(story => story.href === `/journal/${slug}`);
    if (!archived) return null;
    return {
      title: { rendered: archived.title },
      excerpt: { rendered: archived.excerpt },
      content: { rendered: archiveContent[slug as keyof typeof archiveContent] },
      _embedded: undefined,
    };
  },
);
export function getArticles(page = 1, per_page = 12) {
  return wordpressGet<Editorial[]>("/wp-json/wp/v2/posts", {
    status: "publish",
    page,
    per_page,
  });
}
