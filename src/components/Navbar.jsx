import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div className="flex justify-between items-center px-10 py-5 bg-black text-white border-b border-white/10">
      <h1 className="text-cyan-400 font-bold text-xl">🧊 3D Shop</h1>

      <div className="flex gap-6">
        <Link to="/" className="hover:text-cyan-400">Home</Link>
        <Link to="/products" className="hover:text-cyan-400">Products</Link>
        <Link to="/about" className="hover:text-cyan-400">About</Link>
      </div>
    </div>
  );
}