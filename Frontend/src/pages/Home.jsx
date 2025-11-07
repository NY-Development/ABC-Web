import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import CakeCard from "../components/CakeCard";
import CustomerFeedback from "../components/CustomerFeedback";
import HomeImage from "../assets/home.png";
import SpecialImage from "../assets/product5.png";
import p1 from "../assets/product1.png";
import p2 from "../assets/product2.png";
import p3 from "../assets/product3.png";
import p4 from "../assets/product4.png";
import p5 from "../assets/product5.png";
import { useAuth } from "../context/AuthContext";

const heroImages = [HomeImage, p1, p2, p3, p4, p5];

const Home = () => {
  const { user } = useAuth();
  const { t } = useTranslation();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) =>
        prevIndex === heroImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const products = [
    { id: 1, title: t("home.products.1.title"), description: t("home.products.1.desc"), img: p1 },
    { id: 2, title: t("home.products.2.title"), description: t("home.products.2.desc"), img: p2 },
    { id: 3, title: t("home.products.3.title"), description: t("home.products.3.desc"), img: p3 },
    { id: 4, title: t("home.products.4.title"), description: t("home.products.4.desc"), img: p4 },
    { id: 5, title: t("home.products.5.title"), description: t("home.products.5.desc"), img: p5 },
  ];

  return (
    <div className="font-sans min-h-screen bg-gray-50">
      <section className="flex flex-col md:flex-row items-center justify-between px-4 sm:px-8 lg:px-16 py-12 bg-white shadow-lg">
        <div className="md:w-1/2 md:pr-10">
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-gray-900">
            {t("home.hero.title")}{" "}
            <span className="text-orange-600">Adama</span>!
          </h1>
          <p className="text-gray-600 my-6 text-lg">{t("home.hero.subtitle")}</p>
          <Link
            to="/about"
            className="inline-block px-8 py-3 mt-4 text-white font-semibold rounded-full bg-orange-600 hover:bg-orange-700 transition duration-300 shadow-md"
          >
            {t("home.hero.button")}
          </Link>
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
              <img key={i} src={img} alt={`Hero ${i}`} className="w-full h-full object-cover flex-shrink-0" />
            ))}
          </div>
        </div>
      </section>

      {/* Cakes */}
      <section className="bg-orange-50 py-16 px-4 sm:px-8 lg:px-16">
        <h2 className="text-3xl font-bold text-center mb-10 text-gray-800">
          {t("home.productsTitle")}
        </h2>

        <div className="flex space-x-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-4">
          {products.map((p) => (
            <div key={p.id} className="snap-center flex-shrink-0 w-[80vw] sm:w-[50vw] md:w-[300px]">
              <CakeCard {...p} user={user} />
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-12">
          <Link
            to={user ? "/bakeries" : "login"}
            className="inline-block px-8 py-3 text-orange-600 font-semibold border-2 border-orange-600 rounded-full hover:bg-orange-600 hover:text-white transition duration-300"
          >
            {t("home.seeAll")}
          </Link>
        </div>
      </section>

      <section className="flex flex-col md:flex-row items-center justify-between px-4 sm:px-8 lg:px-16 py-16 bg-white border-t border-gray-100">
        <div className="md:w-1/2 md:pr-10 order-2 md:order-1">
          <h2 className="text-3xl font-bold text-gray-800">
            {t("home.special.title")}
          </h2>
          <p className="text-gray-600 my-6 text-lg">{t("home.special.desc")}</p>
          <Link
            to={user ? "/order" : "login"}
            className="inline-block px-8 py-3 mt-4 text-white font-semibold rounded-full bg-orange-600 hover:bg-orange-700 transition duration-300"
          >
            {t("home.special.button")}
          </Link>
        </div>
        <div className="md:w-1/2 order-1 md:order-2 mb-8 md:mb-0">
          <img src={SpecialImage} alt="Special Cake" className="rounded-full shadow-2xl w-full max-w-sm mx-auto ring-8 ring-orange-100" />
        </div>
      </section>

      <CustomerFeedback />
    </div>
  );
};

export default Home;
