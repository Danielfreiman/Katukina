import { FavoritesList } from "@/components/catalog/favorites";

export const metadata = { title: "Favorites", robots: { index: false } };
export default function FavoritesPage() {
  return <section className="favorites-page"><h1>Favorites</h1><FavoritesList /></section>;
}
