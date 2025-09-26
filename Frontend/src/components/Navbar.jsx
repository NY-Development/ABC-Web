import React, { useState } from "react"; // 1. Import useState
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react"; // 2. Import Menu and X icons

const Navbar = () => {
  // 3. Initialize state to track the menu's open/closed status
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Function to toggle the menu state
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="w-full bg-gray-100 shadow-sm">
      {/* Top Bar (Always Visible) */}
      <div className="py-4 px-6 flex justify-between items-center">
        
        {/* Logo */}
        <Link 
          to='/'
          className="text-lg font-bold text-gray-800"
          onClick={() => setIsMenuOpen(false)} // Close menu on logo click
        >
          <span className="text-orange-500">Adama</span> Bakery & Cake
        </Link>

        {/* Desktop Links - Hidden on mobile, visible from md */}
        <div className="space-x-6 hidden md:flex">
          <Link to="/" className="text-gray-700 hover:text-orange-500">
            About Us
          </Link>
          <Link to="/login" className="text-gray-700 hover:text-orange-500">
            Login
          </Link>
          <Link to="/register" className="text-gray-700 hover:text-orange-500">
            Register
          </Link>
          <Link to="/contact" className="text-gray-700 hover:text-orange-500">
            Contact
          </Link>
        </div>

        {/* Mobile Menu Button - Visible on mobile, hidden from md */}
        <button 
          className="cp md:hidden text-gray-800 hover:text-orange-500 p-2 rounded-md"
          onClick={toggleMenu} // 4. Attach the toggle function
        >
          {/* Show the X icon when menu is open, otherwise show the Menu icon */}
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* 5. MOBILE MENU DROPDOWN - Toggled by state */}
      <div 
        className={`md:hidden ${isMenuOpen ? 'block' : 'hidden'} bg-gray-100 border-t border-gray-200`}
      >
        <div className="flex flex-col space-y-2 p-4">
          <Link 
            to="/" 
            className="text-gray-700 hover:text-orange-500 p-2"
            onClick={toggleMenu} // Close menu after clicking link
          >
            About Us
          </Link>
          <Link 
            to="/login" 
            className="text-gray-700 hover:text-orange-500 p-2"
            onClick={toggleMenu}
          >
            Login
          </Link>
          <Link 
            to="/register" 
            className="text-gray-700 hover:text-orange-500 p-2"
            onClick={toggleMenu}
          >
            Register
          </Link>
          <Link 
            to="/contact" 
            className="text-gray-700 hover:text-orange-500 p-2"
            onClick={toggleMenu}
          >
            Contact
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;