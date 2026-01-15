"use client";

import { useState } from "react";
import { Product } from "@/types/product";
import ProductCard from "./ProductCard";
import SearchBar from "./SearchBar";
import CategoryFilter from "./CategoryFilter";
import { useFavorites } from "@/hooks/FavoritesContext";

export default function ProductGrid({ products }: { products: Product[] }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [showFav, setShowFav] = useState(false);
  const { favorites } = useFavorites();

  const categories = [...new Set(products.map((p) => p.category))];

  const filtered = products.filter((p) => {
    if (showFav && !favorites.includes(p.id)) return false;
    if (category && p.category !== category) return false;
    return p.title.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <>
      <div className="flex gap-3 flex-wrap mb-6">
        <SearchBar value={search} onChange={setSearch} />
        <CategoryFilter
          categories={categories}
          value={category}
          onChange={setCategory}
        />
        <button
          className="border px-3 rounded"
          onClick={() => setShowFav(!showFav)}
        >
          {showFav ? "All Products" : "Favorites"}
        </button>
      </div>

      {filtered.length === 0 && (
        <p className="text-gray-500">No products found.</p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filtered.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </>
  );
}
