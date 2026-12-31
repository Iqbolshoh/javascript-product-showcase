import { Link } from "react-router-dom";
import { Home, ShoppingBag, Info } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center gap-4 px-5 sm:px-10 py-5 bg-black border-b border-white/10 text-white">
      
      <Link to="/" className="text-cyan-400 font-bold text-lg sm:text-xl whitespace-nowrap">
        🧊 3D SHOP
      </Link>

      <div className="flex gap-3 sm:gap-6 text-sm">
        <Link className="flex items-center gap-1 hover:text-cyan-400" to="/">
          <Home size={18} className="hidden sm:block" /> Home
        </Link>

        <Link className="flex items-center gap-1 hover:text-cyan-400" to="/products">
          <ShoppingBag size={18} className="hidden sm:block" /> Products
        </Link>

        <Link className="flex items-center gap-1 hover:text-cyan-400" to="/about">
          <Info size={18} className="hidden sm:block" /> About
        </Link>
      </div>
    </nav>
  );
}