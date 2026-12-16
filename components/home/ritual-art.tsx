"use client";

import { useEffect, useState } from "react";

type Art = { desktop: string | null; mobile: string | null };

export function RitualArt({ initial }: { initial: Art }) {
  const [art, setArt] = useState(initial);
  useEffect(() => {
    if (process.env.NODE_ENV !== "development") return;
    const controller = new AbortController();
    let timer: ReturnType<typeof setTimeout>;
    const refresh = async () => {
      try {
        if (document.hidden) return;
        const response = await fetch("/api/ritual-art", {
          cache: "no-store",
          signal: controller.signal,
        });
        if (!response.ok) return;
        const next: Art = await response.json();
        for (const size of ["mobile", "desktop"] as const) {
          const url = next[size];
          if (!url || url === art[size]) continue;
          const image = new Image();
          image.src = url;
          await image.decode();
          if (!controller.signal.aborted) setArt(previous => ({ ...previous, [size]: url }));
        }
      } catch {
        // Keep the last decoded image while Photoshop is writing the file.
      } finally {
        if (!controller.signal.aborted) timer = setTimeout(refresh, 800);
      }
    };
    void refresh();
    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, [art]);

  if (!art.desktop) return null;
  return (
    <picture className="mh-ritual-art" aria-hidden="true">
      {art.mobile && <source media="(max-width: 640px)" srcSet={art.mobile} />}
      <img src={art.desktop} alt="" width={2400} height={560} loading="lazy" />
    </picture>
  );
}
