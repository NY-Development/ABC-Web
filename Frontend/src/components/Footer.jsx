import React from "react";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-100 py-6 text-gray-700">
      <div className="container mx-auto px-4 flex flex-col md:flex-row md:p-4 justify-between items-center">
        {/* Visit Us and Contact Info */}
        <div className="flex flex-col items-center md:items-start mb-4 md:mb-0">
          <h3 className="text-xl font-bold mb-2">Visit Us</h3>
          <div className="flex items-center mb-1">
            <span className="mr-2">📍</span>
            <p>College Adama, Ethiopia</p>
          </div>
          <div className="flex items-center">
            <span className="mr-2">📞</span>
            <p>+251902142767</p>
          </div>
        </div>
        
        {/* Social Media Links */}
        <div className="flex items-center">
          <p className="mr-4">Follow Us</p>
          <div className="flex space-x-4">
            <a 
              href="#" 
              aria-label="Facebook"
              className="text-gray-600 hover:text-orange-500 transition-colors duration-300"
            >
              <FaFacebookF size={24} />
            </a>
            <a 
              href="#" 
              aria-label="Instagram"
              className="text-gray-600 hover:text-orange-500 transition-colors duration-300"
            >
              <FaInstagram size={24} />
            </a>
            <a 
              href="#" 
              aria-label="LinkedIn"
              className="text-gray-600 hover:text-orange-500 transition-colors duration-300"
            >
              <FaLinkedinIn size={24} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;