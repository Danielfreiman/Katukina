"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowDown, ArrowUpRight, Search } from "lucide-react";

type Story = {
  title: string;
  category: string;
  excerpt: string;
  href: string;
  image?: string;
  date?: string;
};

const pageSize = 6;

function normalize(value: string) {
  return value.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
}

export function JournalGrid({ stories }: { stories: Story[] }) {
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(pageSize);
  function updateSearch(value: string) {
    setQuery(value);
    setLimit(pageSize);
  }
  const term = normalize(query.trim());
  const matches = stories.filter(s => normalize([s.title, s.category, s.excerpt].join(" ")).includes(term));
  return <div className="shell journal-shell">
    <header className="journal-intro">
      <Image className="journal-symbol" src="/images/brand/katukina-tree.svg" alt="" width={132} height={72} />
      <h1>The Katukina Journal</h1>
      <p>Stories about botanicals, traditional tools and the communities behind them.</p>
      <label className="journal-search"><Search size={18} aria-hidden="true" />
        <input type="search" aria-label="Search the journal" placeholder="Search the journal" value={query} onChange={event => updateSearch(event.target.value)} />
      </label>
    </header>
    <div role="status" className="journal-status">{term && `${matches.length} ${matches.length === 1 ? "article" : "articles"} found`}</div>
    <div className="journal-stories" id="journal-stories">
      {matches.slice(0, limit).map(story => <Link href={story.href} key={story.href} className="story-card">
        {story.image && <img className="story-cover" src={story.image} alt="" />}
        <span className="story-tag">{story.category}</span>
        <h2>{story.title}<ArrowUpRight size={20} aria-hidden="true" /></h2>
        <p>{story.excerpt}</p>
        <footer>{story.date ? <time dateTime={story.date}>{story.date.slice(0, 10).split("-").reverse().join(".")}</time> : "Read original article"}</footer>
      </Link>)}
    </div>
    {limit < matches.length && (
      <button type="button" className="journal-more" aria-controls="journal-stories"
        onClick={() => setLimit(current => current + pageSize)}>
        <ArrowDown size={16} aria-hidden="true" /> Load more
      </button>
    )}
    {!matches.length && <button className="journal-reset" onClick={() => updateSearch("")}>Show all articles</button>}
  </div>;
}
