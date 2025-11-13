export default function Projects() {
  return (
    <section id="projects" className="py-16 bg-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-3xl font-bold mb-6">Projects</h2>

        <div className="space-y-6">

          <div className="p-6 bg-gray-800 rounded shadow">
            <h3 className="text-xl font-semibold">1️⃣ Diabetes Prediction Model</h3>
            <p className="text-gray-300">
              Built using ML algorithms with PIMA dataset. Achieved 2nd position in Avishkar 2025.
            </p>
          </div>

          <div className="p-6 bg-gray-800 rounded shadow">
            <h3 className="text-xl font-semibold">2️⃣ Snake Game (Java)</h3>
            <p className="text-gray-300">Classic snake game built using Java Swing.</p>
          </div>

          <div className="p-6 bg-gray-800 rounded shadow">
            <h3 className="text-xl font-semibold">3️⃣ Portfolio Website</h3>
            <p className="text-gray-300">
              Fully responsive React + Tailwind portfolio (this website!).
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
