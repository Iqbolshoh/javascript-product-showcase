export default function About() {
  return (
    <div className="text-white px-10 py-10">
      <h1 className="text-4xl text-cyan-400 font-bold">About Us</h1>

      <p className="text-gray-400 mt-4 max-w-2xl">
        We build modern interactive UI experiences using React, TailwindCSS
        and 3D motion design systems.
      </p>

      <div className="grid md:grid-cols-3 gap-6 mt-10">
        <div className="bg-[#0b0f19] p-5 rounded-xl border border-white/10">
          <h2 className="text-cyan-400 text-2xl font-bold">10K+</h2>
          <p className="text-gray-400">Users</p>
        </div>

        <div className="bg-[#0b0f19] p-5 rounded-xl border border-white/10">
          <h2 className="text-cyan-400 text-2xl font-bold">500+</h2>
          <p className="text-gray-400">Products</p>
        </div>

        <div className="bg-[#0b0f19] p-5 rounded-xl border border-white/10">
          <h2 className="text-cyan-400 text-2xl font-bold">99%</h2>
          <p className="text-gray-400">Satisfaction</p>
        </div>
      </div>
    </div>
  );
}