import { getProducts } from "@/lib/api";
import ProductGrid from "@/components/ProductGrid";

export default async function HomePage() {
  const products = await getProducts();

  return (
    <main className="p-4 max-w-7xl mx-auto">
      <ProductGrid products={products} />
    </main>
  );
}
