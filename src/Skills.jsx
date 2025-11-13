export default function Skills() {
  return (
    <section id="skills" className="py-16 bg-gray-800 text-white">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-3xl font-bold mb-6">Skills</h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          <div className="p-4 bg-gray-700 rounded shadow">Java</div>
          <div className="p-4 bg-gray-700 rounded shadow">DSA (Java)</div>
          <div className="p-4 bg-gray-700 rounded shadow">React.js</div>
          <div className="p-4 bg-gray-700 rounded shadow">Tailwind CSS</div>
          <div className="p-4 bg-gray-700 rounded shadow">HTML / CSS</div>
          <div className="p-4 bg-gray-700 rounded shadow">Git & GitHub</div>
        </div>
      </div>
    </section>
  );
}
