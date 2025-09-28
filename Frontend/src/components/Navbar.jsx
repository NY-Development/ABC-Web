import React, { useState } from "react"; 
import { Link, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react"; 
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // Function to toggle the menu state
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsMenuOpen(false);
    window.location.reload();
  };

  return (
    <nav className="w-full bg-gray-100 shadow-sm">
      {/* Top Bar (Always Visible) */}
      <div className="py-4 px-6 flex justify-between items-center">
        {/* Logo */}
        <Link 
          to={user && user?.role === 'customer' ? '/bakeries' : '/'}
          className="text-lg font-bold text-gray-800"
          onClick={() => setIsMenuOpen(false)} // Close menu on logo click
        >
          <span className="text-orange-500">Adama</span> Bakery & Cake
        </Link>

        {/* Desktop Links - Hidden on mobile, visible from md */}
        <div className="space-x-6 hidden md:flex">
          {user && user?.role === 'customer' ? (
            <>
              <Link to="/profile" className="text-gray-700 hover:text-orange-500">Profile</Link>
              <Link to="/contact" className="text-gray-700 hover:text-orange-500">Contact</Link>
              <Link to="/orders" className="text-gray-700 hover:text-orange-500">Special Orders</Link>
              <button onClick={handleLogout} className="cp text-gray-700 hover:text-orange-500">Logout</button>
            </>
          ) : user?.role === 'owner' ? (
            <>
              <Link to="/profile" className="text-gray-700 hover:text-orange-500">Profile</Link>
              <Link to="/contact" className="text-gray-700 hover:text-orange-500">Contact</Link>
              <Link to="/orders" className="text-gray-700 hover:text-orange-500">Special Orders</Link>
              <button onClick={handleLogout} className="cp text-gray-700 hover:text-orange-500">Logout</button>
            </>
          ) : (
            <>
              <Link to="/" className="text-gray-700 hover:text-orange-500">About Us</Link>
              <Link to="/login" className="text-gray-700 hover:text-orange-500">Login</Link>
              <Link to="/register" className="text-gray-700 hover:text-orange-500">Register</Link>
              <Link to="/contact" className="text-gray-700 hover:text-orange-500">Contact</Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button - Visible on mobile, hidden from md */}
        <button 
          className="cp md:hidden text-gray-800 hover:text-orange-500 p-2 rounded-md"
          onClick={toggleMenu}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <div className={`md:hidden ${isMenuOpen ? 'block' : 'hidden'} bg-gray-100 border-t border-gray-200`}>
        <div className="flex flex-col space-y-2 p-4">
          {user && user?.role === 'customer' ? (
            <>
              <Link to="/profile" className="text-gray-700 hover:text-orange-500 p-2" onClick={toggleMenu}>Profile</Link>
              <Link to="/contact" className="text-gray-700 hover:text-orange-500 p-2" onClick={toggleMenu}>Contact</Link>
              <Link to="/orders" className="text-gray-700 hover:text-orange-500 p-2" onClick={toggleMenu}>Special Orders</Link>
              <button onClick={handleLogout} className="cp text-gray-700 hover:text-orange-500 p-2">Logout</button>
            </>
          ) : user?.role === 'owner' ? (
            <>
              <Link to="/profile" className="text-gray-700 hover:text-orange-500 p-2" onClick={toggleMenu}>Profile</Link>
              <Link to="/contact" className="text-gray-700 hover:text-orange-500 p-2" onClick={toggleMenu}>Contact</Link>
              <Link to="/track-orders" className="text-gray-700 hover:text-orange-500 p-2" onClick={toggleMenu}>Special Orders</Link>
              <button onClick={handleLogout} className="cp text-gray-700 hover:text-orange-500 p-2">Logout</button>
            </>
          ): (
            <>
              <Link to="/" className="text-gray-700 hover:text-orange-500 p-2" onClick={toggleMenu}>About Us</Link>
              <Link to="/login" className="text-gray-700 hover:text-orange-500 p-2" onClick={toggleMenu}>Login</Link>
              <Link to="/register" className="text-gray-700 hover:text-orange-500 p-2" onClick={toggleMenu}>Register</Link>
              <Link to="/contact" className="text-gray-700 hover:text-orange-500 p-2" onClick={toggleMenu}>Contact</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;