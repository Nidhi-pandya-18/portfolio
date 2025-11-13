import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-gray-900 text-white py-4 shadow-md fixed w-full top-0 z-50">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6">
        <h1 className="text-xl font-semibold">Nidhi Portfolio</h1>

        <div className="space-x-6">
          <Link to="/" className="hover:text-blue-400">Home</Link>
          <a href="#skills" className="hover:text-blue-400">Skills</a>
          <a href="#projects" className="hover:text-blue-400">Projects</a>
          <a href="#achievements" className="hover:text-blue-400">Achievements</a>
          <a href="#contact" className="hover:text-blue-400">Contact</a>
          <Link to="/resume" className="bg-blue-600 px-3 py-1 rounded hover:bg-blue-700">
            Resume
          </Link>
        </div>
      </div>
    </nav>
  );
}
