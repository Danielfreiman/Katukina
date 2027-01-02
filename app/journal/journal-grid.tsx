"use client";

import Image from "next/image";
import { PhotoCreditControl } from "./photo-credit";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, Search } from "lucide-react";

type Story = {
  title: string;
  category: string;
  excerpt: string;
  href: string;
  image?: string;
};

const desktopSize = 12;
const mobileSize = 8;

function normalize(value: string) {
  return value.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
}

export function JournalGrid({ stories }: { stories: Story[] }) {
  const restore = useRef<{ href: string; y: number } | null>(null);
  const [restored, setRestored] = useState(false);
  const [query, setQuery] = useState("");
  const [pageSize, setPageSize] = useState(desktopSize);
  const [limit, setLimit] = useState(desktopSize);
  const moreButton = useRef<HTMLButtonElement>(null);
  const appendY = useRef<number | null>(null);
  useLayoutEffect(() => {
    if (appendY.current === null) return;
    window.scrollTo({ top: appendY.current, behavior: "instant" });
    appendY.current = null;
  }, [limit]);
  useLayoutEffect(() => {
    const saved = window.history.state?.katukinaJournal;
    const compact = window.matchMedia("(max-width: 880px)");
    const size = compact.matches ? mobileSize : desktopSize;
    setPageSize(size);
    setLimit(saved ? Math.ceil(saved.limit / size) * size : size);
    function resize() {
      const next = compact.matches ? mobileSize : desktopSize;
      setPageSize(next);
      setLimit(current => current <= desktopSize ? next : Math.ceil(current / next) * next);
    }
    compact.addEventListener("change", resize);
    if (saved) {
      setQuery(saved.query);
      restore.current = saved;
    }
    setRestored(true);
    return () => compact.removeEventListener("change", resize);
  }, []);
  useLayoutEffect(() => {
    if (!restored || !restore.current) return;
    const { href, y } = restore.current;
    restore.current = null;
    document.getElementById("story-" + href)?.focus({ preventScroll: true });
    const restoreScroll = () => window.scrollTo({ top: y, behavior: "instant" });
    restoreScroll();
    // History navigation can start a smooth scroll after the layout effect.
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(restoreScroll);
    });
    return () => cancelAnimationFrame(frame);
  }, [restored, limit]);
  function remember(href: string) {
    window.history.replaceState(
      {
        ...window.history.state,
        katukinaJournal: { query, limit, href, y: window.scrollY },
      },
      "",
    );
  }
  function updateSearch(value: string) {
    setQuery(value);
    setLimit(pageSize);
  }
  const term = normalize(query.trim());
  const matches = stories.filter((s) =>
    normalize([s.title, s.category, s.excerpt].join(" ")).includes(term),
  );
  useEffect(() => {
    const button = moreButton.current;
    if (pageSize !== desktopSize || !restored || !button || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      appendY.current = window.scrollY;
      setLimit(limit + pageSize);
    }, { rootMargin: "0px 0px 400px" });
    observer.observe(button);
    return () => observer.disconnect();
  }, [restored, limit, matches.length, query, pageSize]);
  return (
    <>
      <header className="journal-intro editorial-band">
        <div className="shell journal-shell">
          <Image
            className="journal-symbol"
            src="/images/brand/katukina-tree.svg"
            alt=""
            width={132}
            height={72}
          />
          <h1>The Katukina Journal</h1>
          <p>
            Stories about botanicals, traditional tools and the communities behind
            them.
          </p>
          <Link href="/about" className="text-link">
            Our Story
          </Link>
          <label className="journal-search">
            <Search size={18} aria-hidden="true" />
            <input
              type="search"
              aria-label="Search the journal"
              placeholder="Search the journal"
              value={query}
              onChange={(event) => updateSearch(event.target.value)}
            />
          </label>
        </div>
      </header>
      <div className="shell journal-shell">
        <div role="status" className="journal-status">
          {term &&
            `${matches.length} ${matches.length === 1 ? "article" : "articles"} found`}
        </div>
        <div className="journal-stories" id="journal-stories">
          {matches.slice(0, limit).map((story) => (
            <article key={story.href} className="story-card">
              {story.image && (
                <div className="story-media">
                  <img className="story-cover" src={story.image} alt="" loading="lazy" />
                  <PhotoCreditControl photo={story.image} />
                </div>
              )}
              <span className="story-tag">{story.category}</span>
              <h2>
                <Link
                  className="story-link"
                  id={"story-" + story.href}
                  onClick={() => remember(story.href)}
                  href={story.href}
                >
                  {story.title}
                </Link>
                <ArrowUpRight size={20} aria-hidden="true" />
              </h2>
              <p>{story.excerpt}</p>
              <footer>Read article</footer>
            </article>
          ))}
        </div>
        {limit < matches.length && (
          <button
            type="button"
            className="journal-more"
            ref={moreButton}
            aria-controls="journal-stories"
            onClick={() => setLimit(limit + pageSize)}
          >
            <ArrowDown size={16} aria-hidden="true" /> Load more
          </button>
        )}
        {!matches.length && (
          <button className="journal-reset" onClick={() => updateSearch("")}>
            Show all articles
          </button>
        )}
      </div>
    </>
  );
}
