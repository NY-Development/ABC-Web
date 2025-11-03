import React, { useState } from "react"; 
import { Link, useNavigate } from "react-router-dom";
import { Menu, X, User, ShoppingBag, Mail, LogIn, UserPlus, LogOut, Info, Store } from "lucide-react"; 
import { useAuth } from "../context/AuthContext";
import {useProfileModalStore} from "../store/profileModalStore";
import Profile from "./Profile";

//In the final part, Add Cart and Delivery to the navs and put all others in the MenuBurger other than the Profile and Theme.

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const {isOpen, setIsOpen} = useProfileModalStore();
  const [showLogoutModal, setShowLogoutModal] = useState(false);

    const handleLogout = () => {
        setShowLogoutModal(true);
        setIsMenuOpen(false);
    };

    const confirmLogout = () => {
        logout();
        navigate('/');
        setShowLogoutModal(false);
    };

  return (
    // Background changed to bg-orange-500, text is white for high contrast
    <nav className="w-full bg-orange-400 shadow-xl sticky top-0 z-50">
      
      {/* Top Bar (Always Visible) */}
      <div className="py-4 px-6 max-w-7xl mx-auto flex justify-between items-center">
        
        {/* Logo */}
        <Link 
          to='/'
          className="text-2xl font-bold text-white"
          onClick={() => setIsMenuOpen(false)}
        >
          <span className="text-gray-900">Adama</span> Bakery & Cake
        </Link>

        {/* Desktop Links - Hidden on mobile, visible from md */}
        <div className="space-x-8 hidden md:flex md:text-sm items-center">
          
          {user && user?.role === 'customer' ? (
            <>
              {/* Customer Links with Icons */}
              <button onClick={() => setIsOpen(true)} className="cp flex items-center space-x-2 text-white font-medium hover:text-gray-900 transition-colors">
                <User size={18} />
                <span>Profile</span>
              </button>
              <Link to="/bakeries" className="flex items-center space-x-2 text-white font-medium hover:text-gray-900 transition-colors">
                <Store size={18} />
                <span>Bakeries</span>
              </Link>
              <Link to="/contact" className="flex items-center space-x-2 text-white font-medium hover:text-gray-900 transition-colors">
                <Mail size={18} />
                <span>Contact</span>
              </Link>
              <Link to="/clientorder" className="flex items-center space-x-2 text-white font-medium hover:text-gray-900 text-sm transition-colors">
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
              <button onClick={() => setIsOpen(true)} className="cp flex items-center space-x-2 text-white font-medium hover:text-gray-900 transition-colors">
                <User size={18} />
                <span>Profile</span>
              </button>
              <Link to="/contact" className="flex items-center space-x-2 text-white font-medium hover:text-gray-900 transition-colors">
                <Mail size={18} />
                <span>Contact</span>
              </Link>
              <Link to="/owner" className="flex items-center space-x-2 text-white font-medium hover:text-gray-900 transition-colors">
                <Store size={18} />
                <span>Owner</span>
              </Link>
              <Link to="/ordercenter" className="flex items-center space-x-2 text-white font-medium hover:text-gray-900 text-sm transition-colors">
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
          onClick={() => setIsMenuOpen(!isMenuOpen)}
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
              <button onClick={() => {setIsOpen(true); setIsMenuOpen(false)}} className="cp flex items-center space-x-3 text-gray-700 hover:text-orange-600 hover:bg-orange-50 p-3 rounded-lg transition-colors"><User size={20} className="text-orange-500" /><span>Profile</span></button>
              <Link to="/bakeries" onClick={() => setIsMenuOpen(false)} className="cp flex items-center space-x-3 text-gray-700 hover:text-orange-600 hover:bg-orange-50 p-3 rounded-lg transition-colors">
                <Store size={18} className="text-orange-500"/>
                <span>Bakeries</span>
              </Link>
              <Link to="/contact" onClick={() => setIsMenuOpen(false)} className="flex items-center space-x-3 text-gray-700 hover:text-orange-600 hover:bg-orange-50 p-3 rounded-lg transition-colors"><Mail size={20} className="text-orange-500" /><span>Contact</span></Link>
              <Link to="/clientorder" onClick={() => setIsMenuOpen(false)} className="flex items-center space-x-3 text-gray-700 hover:text-orange-600 hover:bg-orange-50 p-3 rounded-lg transition-colors"><ShoppingBag size={20} className="text-orange-500" /><span>My Orders</span></Link>
              <button onClick={handleLogout} className="cp w-full text-left flex items-center space-x-3 text-red-500 hover:bg-red-50 p-3 rounded-lg transition-colors"><LogOut size={20} /><span>Logout</span></button>
            </>
          ) : user?.role === 'owner' ? (
            <>
              {/* Owner Mobile Links */}
              <button onClick={() => {setIsOpen(true); setIsMenuOpen(false)}} className="cp flex items-center space-x-3 text-gray-700 hover:text-orange-600 hover:bg-orange-50 p-3 rounded-lg transition-colors"><User size={20} className="text-orange-500" /><span>Profile</span></button>
              <Link to="/contact" onClick={() => setIsMenuOpen(false)} className="flex items-center space-x-3 text-gray-700 hover:text-orange-600 hover:bg-orange-50 p-3 rounded-lg transition-colors"><Mail size={20} className="text-orange-500" /><span>Contact</span></Link>
              <Link to="/owner" onClick={() => setIsMenuOpen(false)} className="flex items-center space-x-3 text-gray-700 hover:text-orange-600 hover:bg-orange-50 p-3 rounded-lg transition-colors">
                <Store size={18} className="text-orange-500"/>
                <span>Owner</span>
              </Link>
              <Link to="/ordercenter" onClick={() => setIsMenuOpen(false)} className="flex items-center space-x-3 text-gray-700 hover:text-orange-600 hover:bg-orange-50 p-3 rounded-lg transition-colors"><ShoppingBag size={20} className="text-orange-500" /><span>Manage Orders</span></Link>
              <button onClick={handleLogout} className="cp w-full text-left flex items-center space-x-3 text-red-500 hover:bg-red-50 p-3 rounded-lg transition-colors"><LogOut size={20} /><span>Logout</span></button>
            </>
          ) : (
            <>
              {/* Unauthenticated Mobile Links */}
              <Link to="/about" onClick={() => setIsMenuOpen(false)} className="flex items-center space-x-3 text-gray-700 hover:text-orange-600 hover:bg-orange-50 p-3 rounded-lg transition-colors"><Info size={20} className="text-orange-500" /><span>About Us</span></Link>
              <Link to="/login" onClick={() => setIsMenuOpen(false)} className="flex items-center space-x-3 text-gray-700 hover:text-orange-600 hover:bg-orange-50 p-3 rounded-lg transition-colors"><LogIn size={20} className="text-orange-500" /><span>Login</span></Link>
              <Link to="/register" onClick={() => setIsMenuOpen(false)} className="flex items-center space-x-3 text-gray-700 hover:text-orange-600 hover:bg-orange-50 p-3 rounded-lg transition-colors"><UserPlus size={20} className="text-orange-500" /><span>Register</span></Link>
              <Link to="/contact" onClick={() => setIsMenuOpen(false)} className="flex items-center space-x-3 text-gray-700 hover:text-orange-600 hover:bg-orange-50 p-3 rounded-lg transition-colors"><Mail size={20} className="text-orange-500" /><span>Contact</span></Link>
            </>
          )}
        </div>
      </div>
      {isOpen && <Profile  onClose={() => setIsOpen(false)} user={user}/>}

            {/* --- Logout Confirmation Modal --- */}
            {showLogoutModal && (
                <div className="fixed inset-0 flex items-center justify-center z-[9999] backdrop-blur-xs">
                    <div className="bg-orange-500 dark:bg-white rounded-xl shadow-lg w-80 p-6 text-center space-y-4">
                        <h2 className="text-lg font-bold text-white dark:text-orange-500">
                            Confirm Logout
                        </h2>
                        <p className="text-sm text-gray-400 dark:text-orange-400">
                            Are you sure you want to log out of your account?
                        </p>
                        <div className="flex justify-center gap-3 mt-4">
                            <button
                                onClick={() => setShowLogoutModal(false)}
                                className="cp px-4 py-2 bg-gray-300 hover:bg-gray-400 text-gray-800 font-medium rounded-lg transition"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={confirmLogout}
                                className="cp px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg transition flex items-center gap-1"
                            >
                                <LogOut className="w-4 h-4" />
                                Log Out
                            </button>
                        </div>
                    </div>
                </div>
            )}
    </nav>
  );
};

export default Navbar;
