import { products } from "../data/products";
import ProductCard from "../components/ProductCard";

export default function Products() {
  return (
    <div className="text-white px-10 py-10">
      <h1 className="text-4xl text-cyan-400 font-bold">🛍 All Products</h1>

      <div className="grid md:grid-cols-3 gap-8 mt-8">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}