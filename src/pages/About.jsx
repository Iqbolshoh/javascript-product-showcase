export default function About() {
  return (
    <div className="text-white px-5 sm:px-10 py-10">

      <h1 className="text-4xl font-bold text-cyan-400">
        About 3D Shop
      </h1>

      <p className="text-gray-400 mt-4 max-w-2xl">
        We create high-end interactive UI experiences using React, TailwindCSS and modern animation systems.
        Our focus is clean design, performance and user experience.
      </p>

      <div className="grid md:grid-cols-3 gap-6 mt-10">

        <div className="bg-[#0b0f19] p-6 rounded-xl border border-white/10">
          <h2 className="text-cyan-400 text-2xl font-bold">10K+</h2>
          <p className="text-gray-400">Active Users</p>
        </div>

        <div className="bg-[#0b0f19] p-6 rounded-xl border border-white/10">
          <h2 className="text-cyan-400 text-2xl font-bold">500+</h2>
          <p className="text-gray-400">Products</p>
        </div>

        <div className="bg-[#0b0f19] p-6 rounded-xl border border-white/10">
          <h2 className="text-cyan-400 text-2xl font-bold">99%</h2>
          <p className="text-gray-400">Satisfaction</p>
        </div>

      </div>

    </div>
  );
}