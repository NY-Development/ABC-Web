import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Menu,
  X,
  User,
  ShoppingBag,
  Mail,
  LogIn,
  UserPlus,
  LogOut,
  Info,
  Store,
  Sun,
  Moon,
  ShoppingCart,
  Globe,
  ChevronDown,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useProfileModalStore } from "../store/profileModalStore";
import { useTheme } from "../store/themeStore";
import { useLanguageStore } from "../store/languageStore";
import { useTranslation } from "react-i18next";
import Profile from "./Profile";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLangDropdownOpen, setLangDropdownOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { isOpen, setIsOpen } = useProfileModalStore();
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const { isDark, toggleTheme } = useTheme();
  const { language, setLanguage } = useLanguageStore();
  const { t, i18n } = useTranslation();

  const handleLogout = () => {
    setShowLogoutModal(true);
    setIsMenuOpen(false);
  };

  const confirmLogout = () => {
    logout();
    navigate("/");
    setShowLogoutModal(false);
  };

  const handleLanguageChange = (langCode) => {
    setLanguage(langCode.toUpperCase());
    i18n.changeLanguage(langCode);
    setLangDropdownOpen(false);
  };

  return (
    <nav className={`w-full ${isDark ? "bg-gray-800" : "bg-orange-400"} shadow-xl top-0 z-50`}>
      <div className="py-4 px-6 max-w-7xl mx-auto flex justify-between items-center">
        <Link
          to="/"
          className="text-2xl font-bold text-white"
          onClick={() => setIsMenuOpen(false)}
        >
          <span className="text-gray-900">Adama</span> Bakery & Cake
        </Link>

        {/* Right side buttons */}
        <div className="flex items-center space-x-4 relative">
          {/* Theme Toggle */}
          <button onClick={toggleTheme} className="cp text-white">
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          {/* Language Dropdown */}
          <div className="relative">
            <button
              onClick={() => setLangDropdownOpen(!isLangDropdownOpen)}
              className="cp text-white hover:text-gray-900 flex items-center gap-1"
            >
              <Globe size={18} />
              <span className="uppercase">{language}</span>
              <ChevronDown size={14} />
            </button>

            {isLangDropdownOpen && (
              <div className="absolute right-0 mt-2 bg-white rounded-lg shadow-lg w-32 overflow-hidden border border-gray-100 z-50">
                <button
                  onClick={() => handleLanguageChange("en")}
                  className="flex items-center w-full px-3 py-2 text-sm hover:bg-orange-50"
                >
                  🇺🇸 English
                </button>
                <button
                  onClick={() => handleLanguageChange("am")}
                  className="flex items-center w-full px-3 py-2 text-sm hover:bg-orange-50"
                >
                  🇪🇹 አማርኛ
                </button>
                <button
                  onClick={() => handleLanguageChange("or")}
                  className="flex items-center w-full px-3 py-2 text-sm hover:bg-orange-50"
                >
                  🟢 Afaan Oromoo
                </button>
              </div>
            )}
          </div>

          {/* Profile Button */}
          {user && (
            <button
              onClick={() => setIsOpen(true)}
              className="cp flex items-center space-x-2 text-white font-medium hover:text-gray-900"
            >
              <User size={18} />
              <span>{t("navbar.profile")}</span>
            </button>
          )}

          {/* Menu Button */}
          <button
            className="cp text-white hover:text-gray-900 p-2 rounded-md"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`${isMenuOpen ? "block" : "hidden"} bg-white border-t border-orange-600 shadow-lg`}>
        <div className="flex flex-col space-y-1 p-4">
          {user && user.role === "customer" ? (
            <>
              <Link
                to="/bakeries"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center space-x-3 text-gray-700 hover:text-orange-600 hover:bg-orange-50 p-3 rounded-lg transition-colors"
              >
                <Store size={18} className="text-orange-500" />
                <span>Bakeries</span>
              </Link>
              <Link
                to="/contact"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center space-x-3 text-gray-700 hover:text-orange-600 hover:bg-orange-50 p-3 rounded-lg transition-colors"
              >
                <Mail size={20} className="text-orange-500" />
                <span>Contact</span>
              </Link>
              <Link
                to="/clientorder"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center space-x-3 text-gray-700 hover:text-orange-600 hover:bg-orange-50 p-3 rounded-lg transition-colors"
              >
                <ShoppingCart size={20} className="text-orange-500" />
                <span>My Cart</span>
              </Link>
              <button
                onClick={handleLogout}
                className="cp w-full text-left flex items-center space-x-3 text-red-500 hover:bg-red-50 p-3 rounded-lg transition-colors"
              >
                <LogOut size={20} />
                <span>Logout</span>
              </button>
            </>
          ) : user?.role === "owner" ? (
            <>
              <Link
                to="/contact"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center space-x-3 text-gray-700 hover:text-orange-600 hover:bg-orange-50 p-3 rounded-lg transition-colors"
              >
                <Mail size={20} className="text-orange-500" />
                <span>Contact</span>
              </Link>
              <Link
                to="/owner"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center space-x-3 text-gray-700 hover:text-orange-600 hover:bg-orange-50 p-3 rounded-lg transition-colors"
              >
                <Store size={18} className="text-orange-500" />
                <span>Owner</span>
              </Link>
              <Link
                to="/ordercenter"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center space-x-3 text-gray-700 hover:text-orange-600 hover:bg-orange-50 p-3 rounded-lg transition-colors"
              >
                <ShoppingBag size={20} className="text-orange-500" />
                <span>Manage Orders</span>
              </Link>
              <button
                onClick={handleLogout}
                className="cp w-full text-left flex items-center space-x-3 text-red-500 hover:bg-red-50 p-3 rounded-lg transition-colors"
              >
                <LogOut size={20} />
                <span>Logout</span>
              </button>
            </>
          ) : (
            <>
              <Link
                to="/about"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center space-x-3 text-gray-700 hover:text-orange-600 hover:bg-orange-50 p-3 rounded-lg transition-colors"
              >
                <Info size={20} className="text-orange-500" />
                <span>About Us</span>
              </Link>
              <Link
                to="/login"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center space-x-3 text-gray-700 hover:text-orange-600 hover:bg-orange-50 p-3 rounded-lg transition-colors"
              >
                <LogIn size={20} className="text-orange-500" />
                <span>Login</span>
              </Link>
              <Link
                to="/register"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center space-x-3 text-gray-700 hover:text-orange-600 hover:bg-orange-50 p-3 rounded-lg transition-colors"
              >
                <UserPlus size={20} className="text-orange-500" />
                <span>Register</span>
              </Link>
              <Link
                to="/contact"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center space-x-3 text-gray-700 hover:text-orange-600 hover:bg-orange-50 p-3 rounded-lg transition-colors"
              >
                <Mail size={20} className="text-orange-500" />
                <span>Contact</span>
              </Link>
            </>
          )}
        </div>
      </div>

      {isOpen && <Profile onClose={() => setIsOpen(false)} user={user} />}
      
      {/* Logout Confirmation Modal */}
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