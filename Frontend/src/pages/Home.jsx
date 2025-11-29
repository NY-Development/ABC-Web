import React, { useEffect, useState } from "react";
import CakeCard from "../components/CakeCard";
import CustomerFeedback from "../components/CustomerFeedback";
import { Link } from "react-router-dom";
import HomeImage from "../assets/home.png"; 
import SpecialImage from "../assets/product5.png";
import p1 from "../assets/product1.png";
import p2 from "../assets/product2.png";
import p3 from "../assets/product3.png";
import p4 from "../assets/product4.png";
import p5 from "../assets/product5.png";
import { useAuth } from "../context/AuthContext";
import { Cake, Sparkles, ShoppingBag } from "lucide-react";
import { useTheme } from "../store/themeStore";

// Mock data for the products section
const products = [
    { id: 1, title: "Chocolate Supreme", description: "Rich, decadent chocolate cake with ganache.", img: p1 },
    { id: 2, title: "Vanilla Dream", description: "Fluffy vanilla sponge with light buttercream.", img: p2 },
    { id: 3, title: "Red Velvet Kiss", description: "Classic red velvet with tangy cream cheese frosting.", img: p3 },
    { id: 3, title: "Fruity Tart", description: "Seasonal fruit tart, light and fresh.", img: p4 },
    { id: 5, title: "Cheesecake Bliss", description: "Creamy baked cheesecake with berry reduction.", img: p5 },
];

// Images for rotating hero banner
const heroImages = [HomeImage, p1, p2, p3, p4, p5];

const Home = () => {
    const { user } = useAuth();
    const { isDark } = useTheme();
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    // Rotate hero images every 3 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImageIndex((prevIndex) =>
                prevIndex === heroImages.length - 1 ? 0 : prevIndex + 1
            );
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    const imageShiftPercentage = 100 / heroImages.length;

    return (
        <div className={`font-sans min-h-screen antialiased ${isDark ? "bg-gray-900 text-white" : "bg-gray-50 text-gray-900"}`}>
            
            {/* Hero Section */}
            <section className={`relative px-4 sm:px-8 lg:px-16 py-16 md:py-24 overflow-hidden ${isDark ? "bg-gray-800" : "bg-white"}`}>
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between">
                    
                    {/* Text Content */}
                    <div className="md:w-1/2 md:pr-12">
                        <h1 className={`text-4xl md:text-6xl font-extrabold leading-tight ${isDark ? "text-white" : "text-gray-900"}`}>
                            Indulge in the Sweetest Delights of{" "}
                            <span className="text-orange-600">Adama</span> Town!
                        </h1>
                        <p className={`my-6 text-lg ${isDark ? "text-gray-300" : "text-gray-600"} max-w-lg`}>
                            Explore the finest bakeries and cakes. From freshly baked
                            bread and pastries to custom-made cakes for your special events,
                            we’ve got everything to make your day sweet.
                        </p>
                        <Link
                            to="/about"
                            state={{ from: "/home" }}
                            className="inline-flex items-center gap-2 px-8 py-3 mt-4 text-white font-semibold rounded-full bg-orange-600 hover:bg-orange-700 transition duration-300 shadow-xl shadow-orange-300 transform hover:scale-[1.03]"
                        >
                            <Sparkles size={20} /> Discover ABC
                        </Link>
                    </div>

                    {/* Hero Image Carousel */}
                    <div className="md:w-1/2 mt-12 md:mt-0 relative">
                        <div className="rounded-[40px] overflow-hidden shadow-2xl shadow-gray-400/50 h-[300px] sm:h-[400px] md:h-[480px] w-full border-8 border-white">
                            <div
                                className="flex h-full transition-transform duration-700 ease-in-out"
                                style={{
                                    transform: `translateX(-${currentImageIndex * imageShiftPercentage}%)`,
                                    width: `${heroImages.length * 100}%`,
                                }}
                            >
                                {heroImages.map((img, i) => (
                                    <img
                                        key={i}
                                        src={img}
                                        alt={`Hero Slide ${i + 1}`}
                                        style={{ width: `${imageShiftPercentage}%` }}
                                        className="h-full object-cover flex-shrink-0"
                                        onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/800x600/FFDAB9/333?text=Placeholder+Image"; }}
                                    />
                                ))}
                            </div>
                        </div>
                        {/* Carousel Dots */}
                        <div className="absolute bottom-5 left-1/2 transform -translate-x-1/2 flex space-x-2">
                            {heroImages.map((_, i) => (
                                <div
                                    key={i}
                                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                                        currentImageIndex === i ? "bg-orange-600 w-4 h-4 shadow-md" : "bg-white/70"
                                    }`}
                                ></div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Products Section (Horizontal Scroll) */}
            <section className={`py-16 px-4 sm:px-8 lg:px-16 ${isDark ? "bg-gray-900" : "bg-orange-50"}`}>
                <div className="max-w-7xl mx-auto">
                    <h2 className={`text-4xl font-extrabold text-center mb-12 flex items-center justify-center gap-3 ${isDark ? "text-white" : "text-gray-800"}`}>
                        <Cake size={32} className="text-orange-600" />
                        <span className="text-orange-600">Adama’s Finest</span> Cake Selection
                    </h2>

                    {/* Scrollable Container */}
                    <div className="flex space-x-6 overflow-x-auto snap-x snap-mandatory pb-6 px-2 [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar-thumb]:bg-orange-300 [&::-webkit-scrollbar-track]:bg-orange-100 [&::-webkit-scrollbar-thumb]:rounded-full">
                        {products.map((product) => (
                            <div
                                key={product.id}
                                className="snap-center flex-shrink-0 w-[80vw] sm:w-[50vw] md:w-[350px]"
                            >
                                <CakeCard
                                    title={product.title}
                                    description={product.description}
                                    urlLink={`/ownerproducts/${user?.uid || 'guest'}`} 
                                    imageUrl={product.img}
                                    user={user}
                                    isDark={isDark} // pass theme to CakeCard if needed
                                />
                            </div>
                        ))}
                    </div>

                    <div className="flex justify-center mt-12">
                        <Link
                            to={user ? "/bakeries" : "/login"}
                            state={{ from: "/home" }}
                            className="inline-block px-10 py-3 text-orange-600 font-semibold border-2 border-orange-600 rounded-full hover:bg-orange-600 hover:text-white transition duration-300 transform hover:scale-105 shadow-md hover:shadow-lg"
                        >
                            See All Bakeries
                        </Link>
                    </div>
                </div>
            </section>

            {/* Special Orders Section */}
            <section className={`px-4 sm:px-8 lg:px-16 py-16 md:py-24 border-t ${isDark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"}`}>
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between">
                    <div className="md:w-1/2 order-1 md:order-1 mb-8 md:mb-0">
                        <img
                            src={SpecialImage}
                            alt="Special Cake"
                            className="rounded-3xl shadow-2xl shadow-pink-300/50 w-full max-w-sm h-auto object-cover mx-auto ring-8 ring-pink-50 ring-offset-4 transform rotate-2 hover:rotate-0 transition duration-500"
                            onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/400x400/FFC0CB/333?text=Custom+Cake"; }}
                        />
                    </div>
                    <div className="md:w-1/2 md:pl-12 order-2 md:order-2">
                        <h2 className={`text-4xl font-extrabold ${isDark ? "text-white" : "text-gray-800"}`}>
                            <span className="text-orange-600">Design Your Dream</span> Cake
                        </h2>
                        <p className={`my-6 text-lg ${isDark ? "text-gray-300" : "text-gray-600"}`}>
                            Order your dream cake for birthdays, weddings, and special events.
                            Customize flavors, colors, and decorations — our bakers will make it just
                            right for your big day.
                        </p>
                        <Link
                            to={user ? "/order" : "/login"}
                            state={{ from: "/home" }}
                            className="inline-flex items-center gap-2 px-8 py-3 mt-4 text-white font-semibold rounded-full bg-orange-600 hover:bg-orange-700 transition duration-300 shadow-xl shadow-orange-300 transform hover:scale-[1.03]"
                        >
                            <ShoppingBag size={20} /> Place An Order
                        </Link>
                    </div>
                </div>
            </section>

            {/* Customer Feedback Section */}
            <CustomerFeedback isDark={isDark} />
        </div>
    );
};

export default Home;
