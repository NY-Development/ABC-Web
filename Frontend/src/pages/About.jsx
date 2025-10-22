import React from 'react';
import { Utensils, Zap, MapPin, DollarSign, Users, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';

const About = () => {
  // Utility for defining key features to map over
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
      description: "Dedicated portals for Customers, Owners, and Admins for efficient management." 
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

  const getMockImage = (text) => 
    `https://placehold.co/1200x500/f59e0b/ffffff?text=${encodeURIComponent(text)}`;

  return (
    <div className="font-sans min-h-screen bg-gray-50">
      
      {/* 1. Hero/Header Section */}
      <section className="bg-orange-500 text-white py-20 px-4 sm:px-8 lg:px-16 text-center shadow-lg">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
          The Story of <span className="text-gray-900">Adama Bakery & Cake</span>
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

          <div className="order-1 md:order-2 rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src={getMockImage("ABC\nOur Mission")} 
              alt="Mission Concept" 
              className="w-full h-auto object-cover" 
            />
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