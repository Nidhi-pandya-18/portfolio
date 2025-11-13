import { Link } from "react-router-dom";
import { ArrowLeft, Download } from "lucide-react";

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <Link to="/" className="flex items-center gap-2 text-blue-400">
            <ArrowLeft /> Back
          </Link>
          <a href="/Nidhi-Resume.pdf" download className="inline-flex items-center gap-2 bg-blue-600 px-3 py-2 rounded">
            <Download /> Download Resume
          </a>
        </div>

        <div className="bg-white rounded shadow overflow-hidden">
          <iframe src="/Nidhi-Resume.pdf" className="w-full h-[80vh]" title="Resume"></iframe>
        </div>
      </div>
    </div>
  );
}
