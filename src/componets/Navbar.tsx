import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-[#0f172a] text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center">
          <div className="flex items-center space-x-2">
            <span className="text-indigo-400 font-bold text-2xl">📚</span>
            <span className="font-semibold text-lg">Book List</span>
          </div>
          <div className="flex items-center ml-auto space-x-8">
            <Link
              to="/"
              className="text-gray-300 hover:text-white px-3 py-2 text-sm font-medium"
            >
              Home
            </Link>
            <Link
              to="/about"
              className="text-gray-300 hover:text-white px-3 py-2 text-sm font-medium"
            >
              About
            </Link>
            <Link
              to="/contact"
              className="text-gray-300 hover:text-white px-3 py-2 text-sm font-medium"
            >
              Contact
            </Link>
            <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium">
              <Link to="/add">+ New Book</Link>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
