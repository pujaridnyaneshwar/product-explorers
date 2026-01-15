import { getProductById } from "@/lib/api";

export default async function ProductDetails({
  params,
}: {
  params: { id: string };
}) {
  const product = await getProductById(params.id);

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <img
        src={product.image}
        alt={product.title}
        className="h-64 mx-auto object-contain"
      />
      <h1 className="text-2xl font-bold mt-4">{product.title}</h1>
      <p className="mt-2">{product.description}</p>
      <p className="font-semibold mt-2">₹ {product.price}</p>
      <p className="text-sm text-gray-500">{product.category}</p>
    </div>
  );
}
