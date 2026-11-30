import Link from "next/link";
import { CalendarDays, ArrowUpRight } from "lucide-react";
import { wordpressGet } from "@/lib/wordpress/client";
import type { Editorial } from "@/lib/wordpress/content";
import { plainText } from "@/lib/wordpress/text";
import { StoryRail } from "./story-rail";
import "./journal.css";

export const metadata = { title: "Journal", alternates: { canonical: "/journal" } };
type Story = Editorial & {
  date: string;
  _embedded?: { "wp:term"?: { taxonomy: string; name: string }[][]; "wp:featuredmedia"?: { source_url?: string }[] };
};
export default async function Journal() {
  const { data } = await wordpressGet<Story[]>("/wp-json/wp/v2/posts", {
    status: "publish", per_page: 5, orderby: "id", order: "desc", _embed: "wp:term,wp:featuredmedia",
  });
  return <main id="content" className="journal-index"><div className="shell">
    <StoryRail>{data.map(story => {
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
    {!data.length && <p>New stories are on their way.</p>}
  </div></main>;
}
