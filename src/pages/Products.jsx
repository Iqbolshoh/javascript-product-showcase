import { products } from "../data/products";
import ProductCard from "../components/ProductCard";

export default function Products() {
  return (
    <div className="text-white px-5 sm:px-10 py-10">

      <h1 className="text-4xl font-bold text-cyan-400">
        🛍 All Products
      </h1>

      <p className="text-gray-400 mt-2">
        Explore our full collection of premium 3D products.
      </p>

      <div className="grid md:grid-cols-3 gap-8 mt-8">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

    </div>
  );
}