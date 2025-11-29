import React, { useState, useEffect } from "react";
import { FaInstagram, FaTelegram, FaYoutube, FaFacebookF } from "react-icons/fa";
import { Phone, MapPin, Mail } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const Footer = () => {
    const location = useLocation();
    useEffect(() => {
        if (location.pathname) {
            window.scrollTo(0, 0);
        }
    }, [location.pathname]);

    const SocialIcon = ({ Icon, href, label }) => (
        <a 
            href={href} 
            target="_blank" 
            rel="noopener noreferrer" 
            aria-label={label}
            className="flex items-center justify-center w-10 h-10 rounded-full bg-white text-orange-500 transition-all duration-300 hover:text-orange-700 transform hover:scale-125 shadow-lg"
        >
            <Icon size={20} className="transition-transform duration-300 transform group-hover:scale-125" />
        </a>
    );

    const ContactLink = ({ Icon, text, href }) => (
        <a 
            href={href} 
            className="flex items-center text-white hover:text-black transition-colors duration-300 group"
        >
            <Icon size={20} className="mr-3 text-white group-hover:text-black transition-colors transform group-hover:scale-125" />
            <span className="text-sm md:text-base">{text}</span>
        </a>
    );

    return (
        <footer className="bg-orange-400 py-12 text-white font-sans shadow-inner-xl">
            <div className="max-w-7xl mx-auto px-6 md:px-8">
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-b border-white pb-10">
                    
                    <div className="space-y-6">
                        <Link to='/' className="text-5xl font-extrabold tracking-wider text-gray-900">
                            ABC
                        </Link>
                        <p className="max-w-xs">
                            Bringing the finest bakery and cake experience in Adama, directly to your fingertips.
                        </p>
                        <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
                            <Link to="/about" className="hover:text-black transition-colors">About Us</Link>
                            <Link to="/contact" className="hover:text-black transition-colors">Support</Link>
                            <Link to="/privacy" className="hover:text-black transition-colors">Privacy Policy</Link>
                            <Link to="/terms" className="hover:text-black transition-colors">Terms of Use</Link>
                            <Link to="/EULA" className="hover:text-black transition-colors">EULA</Link>
                        </nav>
                    </div>

                    <div className="space-y-4">
                        <h3 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2 w-fit">Get In Touch</h3>
                        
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
                    
                    <div className="space-y-4">
                        <h3 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2 w-fit">Connect With Us</h3>
                        <p className="text-gray-800">Follow our sweet journey on social media.</p>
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
                            <SocialIcon 
                                Icon={FaYoutube} 
                                href="https://www.youtube.com/@NYDev-t6p" 
                                label="YouTube"
                            />
                            <SocialIcon 
                                Icon={FaFacebookF} 
                                href="https://www.facebook.com/share/1BpyASHwr3/" 
                                label="Facebook"
                            />
                        </div>
                    </div>
                </div>
                
                <div className="mt-8 pt-4">
                    <p className="text-center text-sm">
                        &copy; {new Date().getFullYear()} Adama Bakery & Cake (ABC). All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;