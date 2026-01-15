"use client";

import Link from "next/link";
import { Product } from "@/types/product";
import FavoritesToggle from "./FavoritesToggle";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="border p-4 rounded flex flex-col">
      <img src={product.image} className="h-40 object-contain mb-3" />
      <h2 className="text-sm font-semibold line-clamp-2">{product.title}</h2>
      <p className="text-gray-500">₹ {product.price}</p>

      <div className="mt-auto flex justify-between items-center">
        <Link href={`/products/${product.id}`} className="text-blue-600">
          View
        </Link>
        <FavoritesToggle productId={product.id} />
      </div>
    </div>
  );
}
