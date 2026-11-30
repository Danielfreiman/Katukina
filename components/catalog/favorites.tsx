"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { useSyncExternalStore } from "react";

type Favorite = { id: number; name: string; href: string };
const key = "katukina:favorites:v1";
const empty: Favorite[] = [];
let previous: string | null = null;
let cached = empty;

function snapshot() {
  try {
    const raw = localStorage.getItem(key);
    if (raw !== previous) {
      const items: unknown = JSON.parse(raw || "[]");
      cached = Array.isArray(items) ? items.filter(item =>
        Number.isInteger(item?.id) && typeof item.name === "string" &&
        typeof item.href === "string" && /^\/products\/[^/?#]+$/.test(item.href)) : empty;
      previous = raw;
    }
  } catch { /* Keep the in-memory list when storage is unavailable. */ }
  return cached;
}
function subscribe(notify: () => void) {
  window.addEventListener("storage", notify);
  window.addEventListener(key, notify);
  return () => {
    window.removeEventListener("storage", notify);
    window.removeEventListener(key, notify);
  };
}
function useFavorites() {
  return useSyncExternalStore(subscribe, snapshot, () => empty);
}
export function FavoriteButton({ product }: { product: Favorite }) {
  const saved = useFavorites().some(item => item.id === product.id);
  function toggle() {
    const list = snapshot();
    cached = list.some(item => item.id === product.id)
      ? list.filter(item => item.id !== product.id)
      : [...list, { id: product.id, name: product.name, href: product.href }];
    const raw = JSON.stringify(cached);
    try { localStorage.setItem(key, raw); previous = raw; } catch { /* Memory fallback. */ }
    window.dispatchEvent(new Event(key));
  }
  return <button type="button" className="favorite-heart" aria-label={`Favorite: ${product.name}`} aria-pressed={saved} title={saved ? "Remove from favorites" : "Add to favorites"} onClick={toggle}>
    <Heart size={19} fill={saved ? "currentColor" : "none"} aria-hidden="true" />
  </button>;
}
export function FavoritesList() {
  const list = useFavorites();
  return list.length ? <ul className="favorite-list">{list.map(product =>
    <li key={product.id}><Link href={product.href}>{product.name}</Link><FavoriteButton product={product} /></li>
  )}</ul> : <p>Tap the heart on a product to save it here. <Link href="/shop">Explore the shop</Link></p>;
}
