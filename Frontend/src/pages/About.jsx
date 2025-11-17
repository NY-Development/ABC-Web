import React, {useState, useEffect} from 'react';
import { Utensils, Zap, MapPin, DollarSign, Users, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';
import HomeImage from "../assets/home.png"
import p1 from "../assets/product1.png";
import p2 from "../assets/product2.png";
import p3 from "../assets/product3.png";
import p4 from "../assets/product4.png";
import p5 from "../assets/product5.png";

const heroImages = [HomeImage, p1, p2, p3, p4, p5];

const About = () => {
  // Utility for defining key features to map over
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  // Rotate hero images every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) =>
        prevIndex === heroImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 3000); // 3 seconds
    return () => clearInterval(interval);
  }, []);
  const features = [
    { 
      icon: Utensils, 
      title: "Local Excellence", 
      description: "We connect you directly with Adama's finest verified bakeries and cake shops." 
    },
    { 
      icon: Zap, 
      title: "Real-Time Ordering", 
      description: "Place custom orders instantly, track status, and get real-time notifications." 
    },
    { 
      icon: DollarSign, 
      title: "Secure Payments", 
      description: "Integrated with Chapa for secure pre-payment and automatic commission deduction." 
    },
    { 
      icon: Users, 
      title: "Role-Based Access", 
      description: "Dedicated portals for Customers, and Owners for efficient management."
    },
    { 
      icon: MapPin, 
      title: "Easy Pickup", 
      description: "Confirm and coordinate order pickup directly with the bakery owner." 
    },
    { 
      icon: Shield, 
      title: "Quality Vetted", 
      description: "Our admin team ensures all product payments and user feedbacks are effectively handled." 
    },
  ];

  return (
    <div className="font-sans min-h-screen bg-gray-50">
      
      {/* 1. Hero/Header Section */}
      <section className="bg-gray-800 text-white py-20 px-4 sm:px-8 lg:px-16 text-center shadow-lg">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
          The Story of <span className="text-orange-500">Adama Bakery & Cake</span>
        </h1>
        <p className="text-xl max-w-3xl mx-auto opacity-90">
          Digitizing the sweet life in Adama. We are the bridge connecting your craving to the local kitchen.
        </p>
      </section>

      {/* 2. Mission & Vision */}
      <section className="py-16 px-4 sm:px-8 lg:px-16 bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          <div className="order-2 md:order-1">
            <h2 className="text-3xl font-bold text-gray-800 mb-4 border-b-2 border-orange-500 pb-2">Our Mission</h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              Our core mission is to solve the issues of traditional cake ordering—eliminating slow phone calls and error-prone manual processes. <span className='font-bold'>ABC</span> provides a centralized, easy-to-use platform where customers can customize and track their special orders seamlessly.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed mt-4 italic">
              "To empower local bakery owners with digital tools while offering customers the best, most convenient ordering experience possible."
            </p>
          </div>

        <div className="rounded-[55px] md:w-1/2 overflow-hidden mt-8 md:mt-0 shadow-2xl relative h-[350px] md:h-[420px]">
          <div
            className="flex w-full h-full transition-transform duration-700 ease-in-out"
            style={{
              transform: `translateX(-${currentImageIndex * 100}%)`,
              width: `${heroImages.length * 18}%`,
            }}
          >
            {heroImages.map((img, i) => (
              <img
                key={i}
                src={img}
                alt={`Hero ${i}`}
                className="w-full h-full object-cover flex-shrink-0"
              />
            ))}
          </div>
        </div>
        </div>
      </section>
      
      {/* 3. Core Features/Why ABC */}
      <section className="py-16 px-4 sm:px-8 lg:px-16 bg-gray-100">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Why Choose ABC?</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="bg-white p-6 rounded-xl shadow-lg border-t-4 border-orange-600 transform transition duration-300 hover:scale-[1.03]"
              >
                <feature.icon size={36} className="text-orange-600 mb-4" strokeWidth={2.5} />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Call to Action/Join Us */}
      <section className="bg-gray-800 py-16 px-4 sm:px-8 lg:px-16 text-center">
        <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
          Ready to Taste the Difference?
        </h2>
        <p className="text-gray-300 text-lg mb-8 max-w-3xl mx-auto">
          Whether you're looking for a quick treat or planning a grand event, ABC has you covered. Join our platform today!
        </p>
        
        <div className="flex justify-center space-x-6">
          <Link 
            to="/register" 
            className="inline-block px-8 py-3 text-white font-semibold rounded-full bg-orange-600 hover:bg-orange-700 transition duration-300 shadow-xl transform hover:scale-105"
          >
            Sign Up Now
          </Link>
          <Link 
            to="/contact" 
            className="inline-block px-8 py-3 text-orange-600 font-semibold rounded-full bg-white border border-white hover:bg-gray-200 transition duration-300 shadow-xl transform hover:scale-105"
          >
            Contact Us
          </Link>
        </div>
      </section>

    </div>
  );
};

export default About;