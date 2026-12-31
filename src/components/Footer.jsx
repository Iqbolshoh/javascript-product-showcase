import { Link } from "react-router-dom";
import { GithubIcon, InstagramIcon, TwitterIcon } from "./Icons";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-white/10 text-white bg-black">

      <div className="max-w-6xl mx-auto px-5 sm:px-10 py-10 grid md:grid-cols-3 gap-10">

        <div>
          <h1 className="text-cyan-400 text-2xl font-bold">
            🧊 3D Shop
          </h1>
          <p className="text-gray-400 mt-3 text-sm">
            Premium interactive 3D product showcase built with React.
          </p>
        </div>

        <div>
          <h2 className="font-semibold mb-3">Pages</h2>
          <ul className="text-gray-400 space-y-2 text-sm">
            <li><Link to="/" className="hover:text-cyan-400">Home</Link></li>
            <li><Link to="/products" className="hover:text-cyan-400">Products</Link></li>
            <li><Link to="/about" className="hover:text-cyan-400">About</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="font-semibold mb-3">Social</h2>

          <div className="flex gap-4 text-gray-400">
            <a href="https://github.com/iqbolshoh" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <GithubIcon className="w-6 h-6 hover:text-cyan-400" />
            </a>
            <a href="https://instagram.com/iqbolshoh.dev" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <InstagramIcon className="w-6 h-6 hover:text-pink-400" />
            </a>
            <a href="https://x.com/iqbolshoh_dev" target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)">
              <TwitterIcon className="w-6 h-6 hover:text-sky-400" />
            </a>
          </div>
        </div>

      </div>

      <div className="text-center text-gray-500 text-sm border-t border-white/10 py-4">
        © {new Date().getFullYear()} 3D Shop. All rights reserved.
      </div>

    </footer>
  );
}