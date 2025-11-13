import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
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

// Mock data for the products section now uses translation keys
const products = [
  {
    id: 1,
    titleKey: "product.title.chocolate",
    descriptionKey: "product.desc.chocolate",
    img: p1,
  },
  {
    id: 2,
    titleKey: "product.title.vanilla",
    descriptionKey: "product.desc.vanilla",
    img: p2,
  },
  {
    id: 3,
    titleKey: "product.title.red_velvet",
    descriptionKey: "product.desc.red_velvet",
    img: p3,
  },
  {
    id: 4,
    titleKey: "product.title.fruit",
    descriptionKey: "product.desc.fruit",
    img: p4,
  },
  {
    id: 5,
    titleKey: "product.title.cheesecake",
    descriptionKey: "product.desc.cheesecake",
    img: p5,
  },
];

// Images for rotating hero banner
const heroImages = [HomeImage, p1, p2, p3, p4, p5];

const Home = () => {
  const { t } = useTranslation();
  const { user } = useAuth();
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

  return (
    <div className="font-sans min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between px-4 sm:px-8 lg:px-16 py-12 bg-white shadow-lg">
        <div className="md:w-1/2 md:pr-10">
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-gray-900">
            {t("home.hero.title_part1")}{" "}
            <span className="text-orange-600">Adama</span>{" "}
            {t("home.hero.title_part2")}
          </h1>
          <p className="text-gray-600 my-6 text-lg">
            {t("home.hero.description")}
          </p>
          <Link
            to="/about"
            state={{ from: "/home" }}
            className="inline-block px-8 py-3 mt-4 text-white font-semibold rounded-full bg-orange-600 hover:bg-orange-700 transition duration-300 shadow-md hover:shadow-lg transform hover:scale-105"
          >
            {t("home.hero.discover_btn")}
          </Link>
        </div>

        {/* Hero Image Carousel */}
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
      </section>

      {/* Products Section (Horizontal Scroll) */}
      <section className="bg-orange-50 py-16 px-4 sm:px-8 lg:px-16">
        <h2 className="text-3xl font-bold text-center mb-10 text-gray-800">
          <span className="text-orange-600">
            {t("home.products.title_part1")}
          </span>{" "}
          {t("home.products.title_part2")}
        </h2>

        <div className="flex space-x-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-4">
          {products.map((product) => (
            <div
              key={product.id}
              className="snap-center flex-shrink-0 w-[80vw] sm:w-[50vw] md:w-[300px]"
            >
              <CakeCard
                title={t(product.titleKey)}
                description={t(product.descriptionKey)}
                urlLink={`/ownerproducts/:ownerID`}
                imageUrl={product.img}
                user={user}
              />
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-12">
          <Link
            to={user ? "/bakeries" : "login"}
            state={{ from: "/home" }}
            className="inline-block px-8 py-3 text-orange-600 font-semibold border-2 border-orange-600 rounded-full hover:bg-orange-600 hover:text-white transition duration-300 transform hover:scale-105"
          >
            {t("home.products.all_bakeries_btn")}
          </Link>
        </div>
      </section>

      {/* Special Orders Section */}
      <section className="flex flex-col md:flex-row items-center justify-between px-4 sm:px-8 lg:px-16 py-16 bg-white border-t border-gray-100">
        <div className="md:w-1/2 md:pr-10 order-2 md:order-1">
          <h2 className="text-3xl font-bold text-gray-800">
            <span className="text-orange-600">
              {t("home.special_order.title_part1")}
            </span>{" "}
            {t("home.special_order.title_part2")}
          </h2>
          <p className="text-gray-600 my-6 text-lg">
            {t("home.special_order.description")}
          </p>
          <Link
            to={user ? "/order" : "login"}
            state={{ from: "/home" }}
            className="inline-block px-8 py-3 mt-4 text-white font-semibold rounded-full bg-orange-600 hover:bg-orange-700 transition duration-300 shadow-lg transform hover:scale-105"
          >
            {t("home.special_order.order_btn")}
          </Link>
        </div>
        <div className="md:w-1/2 order-1 md:order-2 mb-8 md:mb-0">
          <img
            src={SpecialImage}
            alt="Special Cake"
            className="rounded-full shadow-2xl w-full max-w-sm h-auto object-cover mx-auto ring-8 ring-orange-100"
          />
        </div>
      </section>

      {/* Customer Feedback Section */}
      <CustomerFeedback />
    </div>
  );
};

export default Home;
