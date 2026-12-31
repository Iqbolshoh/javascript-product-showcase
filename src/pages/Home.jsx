import { products } from "../data/products";
import ProductCard from "../components/ProductCard";

export default function Home() {
  return (
    <div className="text-white px-5 sm:px-10 py-10">

      <h1 className="text-4xl sm:text-5xl font-bold text-cyan-400">
        🧊 3D Product Universe
      </h1>

      <p className="text-gray-400 mt-3 max-w-xl">
        Premium interactive 3D product experience built with React, TailwindCSS and modern UI motion system.
      </p>

      <h2 className="mt-10 text-xl font-semibold">
        🔥 Featured Products
      </h2>

      <div className="grid md:grid-cols-3 gap-8 mt-6">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

    </div>
  );
}