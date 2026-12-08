import Link from "next/link";
import { CalendarDays, ArrowUpRight } from "lucide-react";
import { wordpressGet } from "@/lib/wordpress/client";
import type { Editorial } from "@/lib/wordpress/content";
import { plainText } from "@/lib/wordpress/text";
import { StoryRail } from "./story-rail";
import { archiveStories, exampleSlugs } from "./archive";
import "./journal.css";

export const metadata = { title: "Journal", alternates: { canonical: "/journal" } };
type Story = Editorial & {
  date: string;
  _embedded?: { "wp:term"?: { taxonomy: string; name: string }[][]; "wp:featuredmedia"?: { source_url?: string }[] };
};
export default async function Journal() {
  const { data } = await wordpressGet<Story[]>("/wp-json/wp/v2/posts", {
    status: "publish", per_page: 5 + exampleSlugs.size, orderby: "id", order: "desc", _embed: "wp:term,wp:featuredmedia",
  });
  return <main id="content" className="journal-index"><div className="shell">
    <StoryRail>{archiveStories.map(story => (
      <a className="story-card" key={story.href} href={story.href}>
        <img className="story-cover" src={story.image} alt="" />
        <div className="story-copy">
          <span className="story-tag">{story.category}</span>
          <h2>{story.title}</h2><p>{story.excerpt}</p>
          <div className="story-foot"><span>Read original article <ArrowUpRight size={15}/></span></div>
        </div>
      </a>
    ))}{data.filter(story => !exampleSlugs.has(story.slug)).slice(0, 5).map(story => {
      const title = plainText(story.title.rendered);
      const category = story._embedded?.["wp:term"]?.flat().find(term => term.taxonomy === "category");
      const image = story._embedded?.["wp:featuredmedia"]?.[0]?.source_url ||
        story.content.rendered.match(/<img\b[^>]*\bsrc="(\/images\/[^"]+)"/i)?.[1] || "/images/editorial/objects-with-meaning.webp";
      return <Link className="story-card" key={story.id} href={`/journal/${story.slug}`}>
        <img className="story-cover" src={image} alt="" />
        <div className="story-copy"><span className="story-tag">{plainText(category?.name || "Journal")}</span>
          <h2>{title}</h2><p>{plainText(story.excerpt.rendered)}</p>
          <div className="story-foot"><time dateTime={story.date}><CalendarDays size={15}/>{story.date.slice(0,10).split("-").reverse().join(".")}</time><span>Read story <ArrowUpRight size={15}/></span></div>
        </div>
      </Link>;
    })}</StoryRail>

  </div></main>;
}
