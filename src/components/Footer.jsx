export default function Footer() {
  return (
    <footer className="mt-20 border-t border-white/10 bg-black text-white">
      <div className="max-w-6xl mx-auto px-10 py-10 grid md:grid-cols-3 gap-10">

        {/* Brand */}
        <div>
          <h1 className="text-cyan-400 text-2xl font-bold">
            🧊 3D Shop
          </h1>
          <p className="text-gray-400 mt-3 text-sm">
            Premium 3D product showcase UI built with React & TailwindCSS.
            Interactive, modern and portfolio-ready design system.
          </p>
        </div>

        {/* Links */}
        <div>
          <h2 className="text-white font-semibold mb-3">Quick Links</h2>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li className="hover:text-cyan-400 cursor-pointer">Home</li>
            <li className="hover:text-cyan-400 cursor-pointer">Products</li>
            <li className="hover:text-cyan-400 cursor-pointer">About</li>
            <li className="hover:text-cyan-400 cursor-pointer">Contact</li>
          </ul>
        </div>

        {/* Info */}
        <div>
          <h2 className="text-white font-semibold mb-3">Contact</h2>
          <p className="text-gray-400 text-sm">📍 Tashkent, Uzbekistan</p>
          <p className="text-gray-400 text-sm">📧 support@3dshop.com</p>
          <p className="text-gray-400 text-sm">📞 +998 90 123 45 67</p>
        </div>

      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 text-center py-5 text-gray-500 text-sm">
        © {new Date().getFullYear()} 3D Shop. All rights reserved.
      </div>
    </footer>
  );
}