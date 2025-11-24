import React, { useState, useEffect } from 'react';
import { Utensils, Zap, MapPin, DollarSign, Users, Shield, Lightbulb, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

// Assuming these assets are correctly imported/accessible
import HomeImage from "../assets/home.png";
import p1 from "../assets/product1.png";
import p2 from "../assets/product2.png";
import p3 from "../assets/product3.png";
import p4 from "../assets/product4.png";
import p5 from "../assets/product5.png";

// Images for rotating hero banner
const heroImages = [HomeImage, p1, p2, p3, p4, p5];

const About = () => {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    // FIX 1: Ensure page scrolls to top on initial load/navigation
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    // Rotate hero images every 3 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImageIndex((prevIndex) =>
                prevIndex === heroImages.length - 1 ? 0 : prevIndex + 1
            );
        }, 3000); // 3 seconds
        return () => clearInterval(interval);
    }, []);

    // Calculate the correct percentage needed to shift the carousel for one image
    const imageShiftPercentage = 100 / heroImages.length;

    // Core features data array
    const features = [
        { 
            icon: Utensils, 
            title: "Local Excellence", 
            description: "We connect you directly with Adama's finest verified bakeries and cake shops, ensuring local quality." 
        },
        { 
            icon: Zap, 
            title: "Real-Time Ordering", 
            description: "Place custom orders instantly, track status, and get real-time notifications right to your device." 
        },
        { 
            icon: DollarSign, 
            title: "Secure Payments", 
            description: "Integrated with Chapa for secure pre-payment and automatic, transparent commission deductions." 
        },
        { 
            icon: Users, 
            title: "Role-Based Access", 
            description: "Dedicated portals for Customers and Bakery Owners ensure efficient management tailored to roles."
        },
        { 
            icon: MapPin, 
            title: "Easy Pickup", 
            description: "Confirm and coordinate order pickup directly with the bakery owner using our integrated chat." 
        },
        { 
            icon: Shield, 
            title: "Quality Vetted", 
            description: "Our admin team handles product payments and ensures all user feedbacks are effectively managed." 
        },
    ];

    return (
        <div className="font-sans min-h-screen bg-gray-50 antialiased">
            
            {/* 1. Hero/Header Section */}
            <section className="bg-gray-900 text-white py-20 px-4 sm:px-8 lg:px-16 text-center shadow-2xl">
                <h1 className="text-4xl md:text-7xl font-extrabold mb-4 tracking-tighter">
                    The Story of <span className="text-orange-500">Adama Bakery & Cake (ABC)</span>
                </h1>
                <p className="text-xl max-w-4xl mx-auto opacity-80 mt-4">
                    Digitizing the sweet life in Adama. We are the seamless bridge connecting your deepest craving to the local kitchen's excellence.
                </p>
            </section>

            {/* 2. Mission & Vision */}
            <section className="py-16 px-4 sm:px-8 lg:px-16 bg-white">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    
                    {/* Text Content: Mission */}
                    <div className="order-2 md:order-1">
                        <h2 className="text-4xl font-extrabold text-gray-800 mb-6 flex items-center gap-3">
                            <Lightbulb size={30} className="text-orange-600"/>
                            Our Mission & Vision
                        </h2>
                        <p className="text-gray-600 text-lg leading-relaxed border-l-4 border-orange-500 pl-4">
                            Our core mission is to modernize the cake ordering process—eliminating slow phone calls and error-prone manual steps. <span className='font-bold text-gray-800'>ABC</span> provides a centralized, easy-to-use platform where customers can customize and track their special orders seamlessly.
                        </p>
                        <p className="text-gray-700 text-lg leading-relaxed mt-6 p-4 bg-orange-50 rounded-lg shadow-inner">
                            <TrendingUp size={20} className="inline mr-2 text-orange-600"/>
                            "To empower local bakery owners with digital tools while offering customers the best, most convenient ordering experience possible in Adama."
                        </p>
                    </div>

                    {/* Image Carousel (Fixed Logic) */}
                    <div className="rounded-[40px] overflow-hidden mt-8 md:mt-0 shadow-2xl shadow-gray-400/50 relative h-[350px] md:h-[450px] w-full border-8 border-white order-1 md:order-2">
                        <div
                            className="flex h-full transition-transform duration-700 ease-in-out"
                            style={{
                                // FIXED: Translate by the correct percentage for a single image element
                                transform: `translateX(-${currentImageIndex * imageShiftPercentage}%)`,
                                // Total width to hold all images side-by-side
                                width: `${heroImages.length * 100}%`,
                            }}
                        >
                            {heroImages.map((img, i) => (
                                <img
                                    key={i}
                                    src={img}
                                    alt={`Adama Bakery Product ${i + 1}`}
                                    // Each image must take up 1/N of the total container width
                                    style={{ width: `${imageShiftPercentage}%` }}
                                    className="h-full object-cover flex-shrink-0"
                                    onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/800x600/FDBA74/4B5563?text=ABC+Vision"; }}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </section>
            
            {/* 3. Core Features/Why ABC */}
            <section className="py-20 px-4 sm:px-8 lg:px-16 bg-gray-100">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-4xl font-extrabold text-center text-gray-800 mb-16 border-b border-orange-200 pb-3">
                        The ABC Advantage: Key Features
                    </h2>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {features.map((feature, index) => (
                            <div 
                                key={index} 
                                className="bg-white p-8 rounded-2xl shadow-xl border-b-8 border-orange-600 transform transition duration-500 hover:scale-[1.05] hover:shadow-2xl hover:shadow-orange-200/50"
                            >
                                <div className="p-3 bg-orange-100 rounded-full w-fit mb-4">
                                    <feature.icon size={30} className="text-orange-600" strokeWidth={2.5} />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4. Call to Action/Join Us */}
            <section className="bg-orange-500 py-16 px-4 sm:px-8 lg:px-16 text-center">
                <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                    Ready to Transform Your Ordering Experience?
                </h2>
                <p className="text-orange-100 text-lg mb-8 max-w-3xl mx-auto">
                    Join the digital wave. Whether you are a customer craving the best cake or a bakery owner seeking more orders, start today!
                </p>
                
                <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
                    <Link 
                        to="/register" 
                        className="inline-block px-10 py-3 text-orange-600 font-bold rounded-full bg-white hover:bg-gray-100 transition duration-300 shadow-xl transform hover:scale-110"
                    >
                        Create Account
                    </Link>
                    <Link 
                        to="/contact" 
                        className="inline-block px-10 py-3 text-white bg-gray-900 font-bold rounded-full border-2 border-white hover:text-gray-900 hover:scale-110 transition duration-300 transform"
                    >
                        Get In Touch
                    </Link>
                </div>
            </section>

        </div>
    );
};

export default About;