import { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white shadow-md">
      <nav className="max-w-7xl mx-auto px-6 md:px-12 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-[#10B981]">
          Cartify
        </Link>

        {/* Links */}
        <ul className="hidden md:flex space-x-6 text-black">
          <li><Link to="/" className="hover:text-[#10B981]">Home</Link></li>
          <li><Link to="/shop" className="hover:text-[#10B981]">Shop</Link></li>
          <li><Link to="/cart" className="hover:text-[#10B981]">Cart</Link></li>
          <li><Link to="/checkout" className="hover:text-[#10B981]">Checkout</Link></li>
          <li><Link to="/profile" className="hover:text-[#10B981]">Profile</Link></li>
        </ul>

        {/* Auth buttons */}
        <div className="hidden md:flex space-x-4">
          <Link
            to="/login"
            className="bg-white text-green-500 border-2 border-green-500 px-3 py-1 rounded-xl hover:bg-green-500 hover:text-white transition-colors duration-300"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="bg-white text-green-500 border-2 border-green-500 px-3 py-1 rounded-xl hover:bg-green-500 hover:text-white transition-colors duration-300"
          >
            Register
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            className="text-[#10B981] text-2xl"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white px-6 pb-4 space-y-4">
          <ul className="space-y-2 text-black">
            <li><Link to="/" className="block hover:text-[#10B981]">Home</Link></li>
            <li><Link to="/shop" className="block hover:text-[#10B981]">Shop</Link></li>
            <li><Link to="/cart" className="block hover:text-[#10B981]">Cart</Link></li>
            <li><Link to="/checkout" className="block hover:text-[#10B981]">Checkout</Link></li>
            <li><Link to="/profile" className="block hover:text-[#10B981]">Profile</Link></li>
          </ul>
          <div className="space-y-2">
            <Link
              to="/login"
              className="block text-center bg-white text-green-500 border-2 border-green-500 px-3 py-2 rounded-xl hover:bg-green-500 hover:text-white transition-colors duration-300"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="block text-center bg-white text-green-500 border-2 border-green-500 px-3 py-2 rounded-xl hover:bg-green-500 hover:text-white transition-colors duration-300"
            >
              Register
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;