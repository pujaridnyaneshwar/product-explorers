"use client";

import { useFavorites } from "@/hooks/FavoritesContext";

export default function FavoritesToggle({ productId }: { productId: number }) {
  const { favorites, toggleFavorite } = useFavorites();
  const isFav = favorites.includes(productId);

  return (
    <button
      onClick={() => toggleFavorite(productId)}
      aria-label="Toggle favorite"
    >
      {isFav ? "❤️" : "🤍"}
    </button>
  );
}
