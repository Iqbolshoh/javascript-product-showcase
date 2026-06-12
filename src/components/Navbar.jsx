import { Link } from "react-router-dom";
import { Home, ShoppingBag, Info } from "lucide-react";

export default function Navbar() {
  return (
    <div className="flex justify-between items-center px-10 py-5 bg-black border-b border-white/10 text-white">
      
      <h1 className="text-cyan-400 font-bold text-xl">
        🧊 3D SHOP
      </h1>

      <div className="flex gap-6 text-sm">
        <Link className="flex items-center gap-1 hover:text-cyan-400" to="/">
          <Home size={18} /> Home
        </Link>

        <Link className="flex items-center gap-1 hover:text-cyan-400" to="/products">
          <ShoppingBag size={18} /> Products
        </Link>

        <Link className="flex items-center gap-1 hover:text-cyan-400" to="/about">
          <Info size={18} /> About
        </Link>
      </div>
    </div>
  );
}