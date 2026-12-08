"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function StoryRail({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ first: true, last: true });
  useEffect(() => {
    const track = ref.current!;
    const update = () => setEdges({
      first: track.scrollLeft < 2,
      last: track.scrollLeft + track.clientWidth >= track.scrollWidth - 2,
    });
    const observer = new ResizeObserver(update);
    observer.observe(track);
    track.addEventListener("scroll", update);
    update();
    return () => { observer.disconnect(); track.removeEventListener("scroll", update); };
  }, []);
  function move(direction: number) {
    const track = ref.current!;
    const card = track.firstElementChild;
    if (card) track.scrollBy({ left: direction * (card.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap)), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }
  return <>
    <header className="story-heading"><h1>From the Katukina Journal</h1><span className="story-rule" />
      <button aria-controls="stories" aria-label="Previous stories" disabled={edges.first} onClick={() => move(-1)}><ChevronLeft size={18}/></button>
      <button aria-controls="stories" aria-label="Next stories" disabled={edges.last} onClick={() => move(1)}><ChevronRight size={18}/></button>
    </header>
    <div className="story-track" id="stories" ref={ref}>{children}</div>
  </>;
}
