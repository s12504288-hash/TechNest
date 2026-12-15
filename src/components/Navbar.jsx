import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-white shadow-md px-8 py-4 flex items-center justify-between">

      <Link to="/" className="text-2xl font-bold text-blue-600">
        TechNest
      </Link>

      <div className="flex items-center gap-8">

        <Link to="/" className="text-gray-700 hover:text-blue-600">
          Home
        </Link>

        <Link to="/categories" className="text-gray-700 hover:text-blue-600">
          Categories
        </Link>

        <Link to="/about" className="text-gray-700 hover:text-blue-600">
          About Us
        </Link>

        <Link to="/orders" className="text-gray-700 hover:text-blue-600">
          Orders
        </Link>

      </div>
    </nav>
  );
}

export default Navbar;