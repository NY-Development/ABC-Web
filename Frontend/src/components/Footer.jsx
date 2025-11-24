import React, { useState, useEffect } from "react";
import { FaInstagram, FaTelegram, FaYoutube, FaFacebookF } from "react-icons/fa";
import { Phone, MapPin, Mail } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

// Note: PrivacyModal import was removed as it was not used in the original component logic
// and assuming the privacy links navigate to separate pages.

const Footer = () => {
    // State is only kept for demonstration if a modal were to be used, 
    // but in this version, the Link components handle navigation.
    const [isPolicyOpen, setIsOpen] = useState(false);
    const location = useLocation(); // Hook needed for the scroll fix

    // Use a utility to ensure any internal navigation from the footer resets the scroll
    useEffect(() => {
        // This runs when the component mounts or when the path changes
        if (location.pathname) {
            window.scrollTo(0, 0);
        }
    }, [location.pathname]);

    // Helper component for styled social icons
    const SocialIcon = ({ Icon, href, label }) => (
        <a 
            href={href} 
            target="_blank" 
            rel="noopener noreferrer" 
            aria-label={label}
            className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-700 text-gray-300 transition-all duration-300 hover:bg-orange-600 hover:text-white transform hover:scale-110 shadow-lg"
        >
            <Icon size={20} />
        </a>
    );

    // Helper component for styled contact links
    const ContactLink = ({ Icon, text, href }) => (
        <a 
            href={href} 
            className="flex items-center text-gray-400 hover:text-orange-500 transition-colors duration-300 group"
        >
            <Icon size={20} className="mr-3 text-orange-500 group-hover:text-orange-400 transition-colors" />
            <span className="text-sm md:text-base">{text}</span>
        </a>
    );

    return (
        <footer className="bg-gray-900 py-12 text-gray-300 font-sans shadow-inner-xl">
            <div className="max-w-7xl mx-auto px-6 md:px-8">
                
                {/* Main Grid Layout */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-b border-gray-700 pb-10">
                    
                    {/* Column 1: Branding & Quick Links */}
                    <div className="space-y-6">
                        <Link to='/' className="text-4xl font-extrabold text-orange-500 tracking-wider">
                            ABC
                        </Link>
                        <p className="text-gray-400 max-w-xs">
                            Bringing the finest bakery and cake experience in Adama, directly to your fingertips.
                        </p>
                        <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
                            <Link to="/about" className="hover:text-orange-500 transition-colors">About Us</Link>
                            <Link to="/contact" className="hover:text-orange-500 transition-colors">Support</Link>
                            <Link to="/privacy" className="hover:text-orange-500 transition-colors">Privacy Policy</Link>
                            <Link to="/terms" className="hover:text-orange-500 transition-colors">Terms of Use</Link>
                            <Link to="/EULA" className="hover:text-orange-500 transition-colors">EULA</Link>
                        </nav>
                    </div>

                    {/* Column 2: Contact Information */}
                    <div className="space-y-4">
                        <h3 className="text-xl font-bold text-white mb-4 border-b border-orange-500/50 pb-2 w-fit">Get In Touch</h3>
                        
                        <ContactLink 
                            Icon={MapPin} 
                            text="College Adama, Ethiopia" 
                            href="https://maps.app.goo.gl/your-map-link-placeholder" 
                        />
                        <ContactLink 
                            Icon={Phone} 
                            text="+251 973 626 204" 
                            href="tel:+251973626204" 
                        />
                         <ContactLink 
                            Icon={Mail} 
                            text="nydevofficial@gmail.com" 
                            href="mailto:nydevofficial@gmail.com" 
                        />
                    </div>
                    
                    {/* Column 3: Social Media Links */}
                    <div className="space-y-4">
                        <h3 className="text-xl font-bold text-white mb-4 border-b border-orange-500/50 pb-2 w-fit">Connect With Us</h3>
                        <p className="text-gray-400">Follow our sweet journey on social media.</p>
                        <div className="flex space-x-4 pt-2">
                            <SocialIcon 
                                Icon={FaInstagram} 
                                href="https://www.instagram.com/nydevofficial" 
                                label="Instagram"
                            />
                            <SocialIcon 
                                Icon={FaTelegram} 
                                href="https://t.me/NYDev_Chat" 
                                label="Telegram"
                            />
                            {/* Assuming FaYoutube is a stand-in; perhaps Facebook or LinkedIn is more appropriate for a business */}
                            <SocialIcon 
                                Icon={FaYoutube} 
                                href="https://www.youtube.com/@NYDev-t6p" 
                                label="YouTube"
                            />
                            {/* Adding a common social link for completeness */}
                            <SocialIcon 
                                Icon={FaFacebookF} 
                                href="#" 
                                label="Facebook"
                            />
                        </div>
                    </div>
                </div>
                
                {/* Copyright Bar */}
                <div className="mt-8 pt-4">
                    <p className="text-center text-sm text-gray-500">
                        &copy; {new Date().getFullYear()} Adama Bakery & Cake (ABC). All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;