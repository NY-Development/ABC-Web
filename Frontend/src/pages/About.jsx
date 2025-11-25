import React from 'react';
import { Utensils, Zap, MapPin, DollarSign, Users, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';
import HomeImage from "../assets/home.png"
import { useTranslation } from "react-i18next";

const About = () => {
  const { t } = useTranslation();

  // Utility for defining key features to map over
  // We will now use translation keys for titles and descriptions
  const features = [
    { 
      icon: Utensils, 
      titleKey: "about.features.local_excellence.title", 
      descriptionKey: "about.features.local_excellence.description" 
    },
    { 
      icon: Zap, 
      titleKey: "about.features.real_time.title", 
      descriptionKey: "about.features.real_time.description" 
    },
    { 
      icon: DollarSign, 
      titleKey: "about.features.secure_payments.title", 
      descriptionKey: "about.features.secure_payments.description" 
    },
    { 
      icon: Users, 
      titleKey: "about.features.role_access.title", 
      descriptionKey: "about.features.role_access.description"
    },
    { 
      icon: MapPin, 
      titleKey: "about.features.easy_pickup.title", 
      descriptionKey: "about.features.easy_pickup.description" 
    },
    { 
      icon: Shield, 
      titleKey: "about.features.quality_vetted.title", 
      descriptionKey: "about.features.quality_vetted.description" 
    },
  ];

  return (
    <div className="font-sans min-h-screen bg-gray-50">
      
      {/* 1. Hero/Header Section */}
      <section className="bg-gray-800 text-white py-20 px-4 sm:px-8 lg:px-16 text-center shadow-lg">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
          {t("about.hero.title_part1")} <span className="text-orange-500">Adama Bakery & Cake</span>
        </h1>
        <p className="text-xl max-w-3xl mx-auto opacity-90">
          {t("about.hero.description")}
        </p>
      </section>

      {/* 2. Mission & Vision */}
      <section className="py-16 px-4 sm:px-8 lg:px-16 bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          <div className="order-2 md:order-1">
            <h2 className="text-3xl font-bold text-gray-800 mb-4 border-b-2 border-orange-500 pb-2">{t("about.mission.title")}</h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              {t("about.mission.description_part1")} <span className='font-bold'>ABC</span> {t("about.mission.description_part2")}
            </p>
            <p className="text-gray-600 text-lg leading-relaxed mt-4 italic">
              {t("about.mission.quote")}
            </p>
          </div>

          <div className="order-1 md:order-2 rounded-[55px] overflow-hidden shadow-2xl">
            <img 
              src={HomeImage} 
              alt={t("about.mission.image_alt")} 
              className="w-full h-auto object-cover rounded-3xl" 
            />
          </div>
        </div>
      </section>
      
      {/* 3. Core Features/Why ABC */}
      <section className="py-16 px-4 sm:px-8 lg:px-16 bg-gray-100">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">{t("about.features.title")}</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="bg-white p-6 rounded-xl shadow-lg border-t-4 border-orange-600 transform transition duration-300 hover:scale-[1.03]"
              >
                <feature.icon size={36} className="text-orange-600 mb-4" strokeWidth={2.5} />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{t(feature.titleKey)}</h3>
                <p className="text-gray-600">{t(feature.descriptionKey)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Call to Action/Join Us */}
      <section className="bg-gray-800 py-16 px-4 sm:px-8 lg:px-16 text-center">
        <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
          {t("about.cta.title")}
        </h2>
        <p className="text-gray-300 text-lg mb-8 max-w-3xl mx-auto">
          {t("about.cta.description")}
        </p>
        
        <div className="flex justify-center space-x-6">
          <Link 
            to="/register" 
            className="inline-block px-8 py-3 text-white font-semibold rounded-full bg-orange-600 hover:bg-orange-700 transition duration-300 shadow-xl transform hover:scale-105"
          >
            {t("about.cta.signup_btn")}
          </Link>
          <Link 
            to="/contact" 
            className="inline-block px-8 py-3 text-orange-600 font-semibold rounded-full bg-white border border-white hover:bg-gray-200 transition duration-300 shadow-xl transform hover:scale-105"
          >
            {t("about.cta.contact_btn")}
          </Link>
        </div>
      </section>

    </div>
  );
};

export default About;