import React, { useState } from "react";
import { FaInstagram, FaTelegram, FaYoutube,  } from "react-icons/fa";
import { Phone, MapPin } from "lucide-react";
import PrivacyModal from "./PrivacyModal";
import { Link } from "react-router-dom";

const Footer = () => {
  const [isPolicyOpen, setIsOpen] = useState(false);
  return (
    
    // Updated background to bg-orange-500 and text to white for contrast
    <footer className="bg-orange-400 py-8 text-white font-sans">
      
      {/* Footer Content Wrapper */}
      <div className="container mx-auto px-4 flex flex-col md:flex-row md:p-4 justify-between items-center max-w-7xl">
        
        {/* Branding and Links Section (can be expanded) */}
        <div className="flex flex-col items-center md:items-start mb-6 md:mb-0 space-y-4">
          <Link to='/' className="text-3xl font-extrabold text-white">ABC</Link>
          <nav className="flex space-x-6 text-sm">
            <a href="/about" className="hover:text-gray-900 transition-colors">About</a>
            <a href="/contact" className="hover:text-gray-900 transition-colors">Support</a>
            <Link to='/privacy' className="cp hover:text-gray-900 transition-colors">Privacy</Link>
            <Link to={`/terms`} className="cp hover:text-gray-900 transition-colors">Terms</Link>
            <Link to={`/EULA`} className="cp hover:text-gray-900 transition-colors">EULA</Link>
          </nav>
        </div>

        {/* Visit Us and Contact Info */}
        <div className="flex flex-col items-center mb-6 md:mb-0">
          <h3 className="text-xl font-bold mb-3">Contact Us</h3>
          
          <div className="flex items-center mb-1 hover:text-black">
            <span className="mr-2 text-2xl"><MapPin /></span>
            <p>College Adama, Ethiopia</p>
          </div>
          <div className="flex items-center hover:text-black">
            <span className="mr-2 text-xl"><Phone /></span>
            <p>+251 973 626 204</p>
          </div>
        </div>
        
        {/* Social Media Links */}
        <div className="flex flex-col items-center">
          <p className="text-lg font-semibold mb-3">Follow Us</p>
          <div className="flex space-x-4">
            
            {/* Facebook (F) */}
            <a 
              href="#" 
              aria-label="Facebook"
              // Styled with white background and orange text for pop, with a dark hover
              className="flex items-center justify-center w-8 h-8 rounded-full bg-white text-orange-500 text-lg font-bold transition-colors duration-300 hover:bg-gray-900 hover:text-white"
            >
              <FaTelegram />
            </a>
            
            {/* Instagram (I) */}
            <a 
              href="#" 
              aria-label="Instagram"
              className="flex items-center justify-center w-8 h-8 rounded-full bg-white text-orange-500 text-lg font-bold transition-colors duration-300 hover:bg-gray-900 hover:text-white"
            >
              <FaInstagram />
            </a>
            
            {/* LinkedIn (L) */}
            <a 
              href="#" 
              aria-label="Google"
              className="flex items-center justify-center w-8 h-8 rounded-full bg-white text-orange-500 text-lg font-bold transition-colors duration-300 hover:bg-gray-900 hover:text-white"
            >
              <FaYoutube />
            </a>
          </div>
        </div>
      </div>
      
      {/* Copyright Bar */}
      <div className="mt-8 pt-4 border-t border-orange-600">
        <p className="text-center text-sm text-gray-200">
          &copy; {new Date().getFullYear()} Adama Bakery & Cake (ABC). All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;