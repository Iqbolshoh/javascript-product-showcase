import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="text-white px-5 sm:px-10 py-24 text-center">
      <p className="text-cyan-400 text-7xl font-bold">404</p>

      <h1 className="text-3xl font-bold mt-4">Page not found</h1>

      <p className="text-gray-400 mt-3">
        The page you are looking for does not exist or has been moved.
      </p>

      <Link
        to="/"
        className="inline-block mt-8 px-6 py-2 bg-cyan-500 hover:bg-cyan-400 text-black font-bold rounded-xl"
      >
        Back to Home
      </Link>
    </div>
  );
}
