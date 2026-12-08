import { FavoritesList } from "@/components/catalog/favorites";

export const metadata = { title: "Favorites", robots: { index: false } };
export default function FavoritesPage() {
  return (
    <main id="content" tabIndex={-1} className="favorites-page">
      <h1>Favorites</h1>
      <FavoritesList />
    </main>
  );
}
