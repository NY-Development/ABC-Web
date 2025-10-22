import React, { useState } from "react"; 
import { Link, useNavigate } from "react-router-dom";
// Importing all necessary icons for the links and the menu toggle
import { Menu, X, User, ShoppingBag, Mail, LogIn, UserPlus, LogOut, Info } from "lucide-react"; 
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, logout } = useAuth(); // Keeping original AuthContext usage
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
    // Background changed to bg-orange-500, text is white for high contrast
    <nav className="w-full bg-orange-400 shadow-xl sticky top-0 z-50">
      
      {/* Top Bar (Always Visible) */}
      <div className="py-4 px-6 max-w-7xl mx-auto flex justify-between items-center">
        
        {/* Logo */}
        <Link 
          to={user && user?.role === 'customer' ? '/bakeries' : '/'}
          className="text-2xl font-bold text-white"
          onClick={() => setIsMenuOpen(false)}
        >
          <span className="text-gray-900">Adama</span> Bakery & Cake
        </Link>

        {/* Desktop Links - Hidden on mobile, visible from md */}
        <div className="space-x-8 hidden md:flex items-center">
          
          {user && user?.role === 'customer' ? (
            <>
              {/* Customer Links with Icons */}
              <Link to="/profile" className="flex items-center space-x-2 text-white font-medium hover:text-gray-900 transition-colors">
                <User size={18} />
                <span>Profile</span>
              </Link>
              <Link to="/contact" className="flex items-center space-x-2 text-white font-medium hover:text-gray-900 transition-colors">
                <Mail size={18} />
                <span>Contact</span>
              </Link>
              <Link to="/orders" className="flex items-center space-x-2 text-white font-medium hover:text-gray-900 transition-colors">
                <ShoppingBag size={18} />
                <span>My Orders</span>
              </Link>
              <button onClick={handleLogout} className="cp flex items-center space-x-2 text-white font-medium hover:text-gray-900 transition-colors">
                <LogOut size={18} />
                <span>Logout</span>
              </button>
            </>
          ) : user?.role === 'owner' ? (
            <>
              {/* Owner Links with Icons */}
              <Link to="/profile" className="flex items-center space-x-2 text-white font-medium hover:text-gray-900 transition-colors">
                <User size={18} />
                <span>Profile</span>
              </Link>
              <Link to="/contact" className="flex items-center space-x-2 text-white font-medium hover:text-gray-900 transition-colors">
                <Mail size={18} />
                <span>Contact</span>
              </Link>
              <Link to="/notification" className="flex items-center space-x-2 text-white font-medium hover:text-gray-900 transition-colors">
                <ShoppingBag size={18} />
                <span>Manage Orders</span>
              </Link>
              <button onClick={handleLogout} className="cp flex items-center space-x-2 text-white font-medium hover:text-gray-900 transition-colors">
                <LogOut size={18} />
                <span>Logout</span>
              </button>
            </>
          ) : (
            <>
              {/* Unauthenticated Links with Icons */}
              <Link to="/about" className="flex items-center space-x-2 text-white font-medium hover:text-gray-900 transition-colors">
                <Info size={18} />
                <span>About Us</span>
              </Link>
              <Link to="/contact" className="flex items-center space-x-2 text-white font-medium hover:text-gray-900 transition-colors">
                <Mail size={18} />
                <span>Contact</span>
              </Link>
              <Link to="/login" className="flex items-center space-x-2 text-black hover:text-white font-medium px-3 py-1 rounded-full bg-white hover:bg-orange-600 transition-colors">
                <LogIn size={18} />
                <span>Login</span>
              </Link>
              <Link to="/register" className="flex items-center space-x-2 text-white font-medium px-3 py-1 rounded-full bg-gray-900 hover:bg-orange-600 transition-colors">
                <UserPlus size={18} />
                <span>Register</span>
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button - Visible on mobile, hidden from md */}
        <button 
          className="cp md:hidden text-white hover:text-gray-900 p-2 rounded-md transition-colors"
          onClick={toggleMenu}
        >
          {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {/* Background is white for mobile drop-down contrast */}
      <div className={`md:hidden ${isMenuOpen ? 'block' : 'hidden'} bg-white border-t border-orange-600 shadow-lg`}>
        <div className="flex flex-col space-y-1 p-4">
          
          {user && user?.role === 'customer' ? (
            <>
              {/* Customer Mobile Links */}
              <Link to="/profile" className="flex items-center space-x-3 text-gray-700 hover:text-orange-600 hover:bg-orange-50 p-3 rounded-lg transition-colors" onClick={toggleMenu}><User size={20} className="text-orange-500" /><span>Profile</span></Link>
              <Link to="/contact" className="flex items-center space-x-3 text-gray-700 hover:text-orange-600 hover:bg-orange-50 p-3 rounded-lg transition-colors" onClick={toggleMenu}><Mail size={20} className="text-orange-500" /><span>Contact</span></Link>
              <Link to="/orders" className="flex items-center space-x-3 text-gray-700 hover:text-orange-600 hover:bg-orange-50 p-3 rounded-lg transition-colors" onClick={toggleMenu}><ShoppingBag size={20} className="text-orange-500" /><span>My Orders</span></Link>
              <button onClick={handleLogout} className="cp w-full text-left flex items-center space-x-3 text-red-500 hover:bg-red-50 p-3 rounded-lg transition-colors"><LogOut size={20} /><span>Logout</span></button>
            </>
          ) : user?.role === 'owner' ? (
            <>
              {/* Owner Mobile Links */}
              <Link to="/profile" className="flex items-center space-x-3 text-gray-700 hover:text-orange-600 hover:bg-orange-50 p-3 rounded-lg transition-colors" onClick={toggleMenu}><User size={20} className="text-orange-500" /><span>Profile</span></Link>
              <Link to="/contact" className="flex items-center space-x-3 text-gray-700 hover:text-orange-600 hover:bg-orange-50 p-3 rounded-lg transition-colors" onClick={toggleMenu}><Mail size={20} className="text-orange-500" /><span>Contact</span></Link>
              <Link to="/orders" className="flex items-center space-x-3 text-gray-700 hover:text-orange-600 hover:bg-orange-50 p-3 rounded-lg transition-colors" onClick={toggleMenu}><ShoppingBag size={20} className="text-orange-500" /><span>Manage Orders</span></Link>
              <button onClick={handleLogout} className="cp w-full text-left flex items-center space-x-3 text-red-500 hover:bg-red-50 p-3 rounded-lg transition-colors"><LogOut size={20} /><span>Logout</span></button>
            </>
          ) : (
            <>
              {/* Unauthenticated Mobile Links */}
              <Link to="/about" className="flex items-center space-x-3 text-gray-700 hover:text-orange-600 hover:bg-orange-50 p-3 rounded-lg transition-colors" onClick={toggleMenu}><Info size={20} className="text-orange-500" /><span>About Us</span></Link>
              <Link to="/login" className="flex items-center space-x-3 text-gray-700 hover:text-orange-600 hover:bg-orange-50 p-3 rounded-lg transition-colors" onClick={toggleMenu}><LogIn size={20} className="text-orange-500" /><span>Login</span></Link>
              <Link to="/register" className="flex items-center space-x-3 text-gray-700 hover:text-orange-600 hover:bg-orange-50 p-3 rounded-lg transition-colors" onClick={toggleMenu}><UserPlus size={20} className="text-orange-500" /><span>Register</span></Link>
              <Link to="/contact" className="flex items-center space-x-3 text-gray-700 hover:text-orange-600 hover:bg-orange-50 p-3 rounded-lg transition-colors" onClick={toggleMenu}><Mail size={20} className="text-orange-500" /><span>Contact</span></Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
