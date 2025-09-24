import { Link } from "react-router-dom";
import { FaGithub, FaLinkedin, FaFacebook, FaInstagram } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-gray-100 text-gray-700 mt-12">
      {/* Top Part */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-6 flex flex-col md:flex-row justify-between items-center">
        {/* Logo */}
        <div className="mb-4 md:mb-0">
          <Link to="/" className="text-2xl font-bold text-[#10B981]">
            Cartify
          </Link>
        </div>

        {/* Links */}
        <ul className="flex space-x-6">
          <li><Link to="/" className="hover:text-[#10B981]">Home</Link></li>
          <li><Link to="/shop" className="hover:text-[#10B981]">Shop</Link></li>
          <li><Link to="/cart" className="hover:text-[#10B981]">Cart</Link></li>
          <li><Link to="/checkout" className="hover:text-[#10B981]">Checkout</Link></li>
          <li><Link to="/profile" className="hover:text-[#10B981]">Profile</Link></li>
        </ul>
      </div>

      <hr className="border-gray-300" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-4 flex flex-col md:flex-row justify-between items-center">
       
        <p className="text-sm">© Fatma - All Rights Reserved</p>

        {/* Social Icons */}
        <div className="flex space-x-4 mt-3 md:mt-0">
          <a
            href="https://github.com/fatmasalah92006"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-[#10B981] text-xl"
          >
            <FaGithub />
          </a>
          <a
            href="https://linkedin.com/in/fatma-mohamed-928714376/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-[#10B981] text-xl"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://facebook.com/fatma.mohamed.salah.654506/?locale=ar_AR"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-[#10B981] text-xl"
          >
            <FaFacebook />
          </a>
          <a
            href="https://instagram.com/atmamohamedsalah00/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-[#10B981] text-xl"
          >
            <FaInstagram />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;