import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* 🌍 LOGO */}
        <Link to="/" className="text-2xl font-extrabold text-indigo-700">
          VacationGuide
        </Link>

        {/* 🔗 LINKS */}
        <div className="flex gap-6 text-gray-700 font-semibold">
          <Link to="/" className="hover:text-indigo-600">
            Home
          </Link>

          <Link to="/cities" className="hover:text-indigo-600">
            Cities
          </Link>

          <Link to="/about" className="hover:text-indigo-600">
            About
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
