import { Star } from "lucide-react";
import { useState } from "react";

export default function ProductCard({ product }) {
  const [style, setStyle] = useState({});

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateX = (y / rect.height - 0.5) * -15;
    const rotateY = (x / rect.width - 0.5) * 15;

    setStyle({
      transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`,
    });
  };

  return (
    <div className="perspective-[1200px]">
      <div
        onMouseMove={handleMove}
        onMouseLeave={() => setStyle({ transform: "rotateX(0) rotateY(0)" })}
        style={style}
        className="transition-all duration-200 bg-[#0b0f19] border border-white/10 rounded-2xl p-5 shadow-xl hover:shadow-cyan-500/20"
      >
        
        <img
          src={product.img}
          alt={product.name}
          loading="lazy"
          className="h-52 w-full object-cover rounded-xl mb-4"
        />

        <h2 className="text-white text-lg font-bold">
          {product.name}
        </h2>

        <p className="text-gray-400 text-sm mt-1">
          {product.desc}
        </p>

        <div className="flex justify-between items-center mt-3 text-sm text-gray-300">
          <span className="flex items-center gap-1">
            <Star size={16} className="text-yellow-400" />
            {product.rating}
          </span>
          <span>{product.category}</span>
        </div>

        <div className="text-cyan-400 font-bold mt-3 text-lg">
          {product.price}
        </div>

        <button className="mt-4 w-full py-2 bg-cyan-500 hover:bg-cyan-400 text-black font-bold rounded-xl">
          Buy Now
        </button>

      </div>
    </div>
  );
}