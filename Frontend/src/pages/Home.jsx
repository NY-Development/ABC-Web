import React from "react";
import CakeCard from "../components/CakeCard";
import home from '../assets/home.png';
import product1 from '../assets/product1.png';
import product2 from '../assets/product2.png';
import product3 from '../assets/product3.png';
import product4 from '../assets/product4.png';
import product5 from '../assets/product5.png';
import CustomerFeedback from "../components/CustometFeedback";
import { Link } from "react-router-dom";

// Mock data for the products section
const products = [
  { id: 1, image: product1, title: "Lorem Ipsum" },
  { id: 2, image: product2, title: "Lorem Ipsum" },
  { id: 3, image: product3, title: "Lorem Ipsum" },
  { id: 4, image: product4, title: "Lorem Ipsum" },
  { id: 5, image: product2, title: "Lorem Ipsum" },
  { id: 1, image: product1, title: "Lorem Ipsum" },
  { id: 2, image: product2, title: "Lorem Ipsum" },
  { id: 3, image: product3, title: "Lorem Ipsum" },
  { id: 1, image: product1, title: "Lorem Ipsum" },
  { id: 2, image: product2, title: "Lorem Ipsum" },
  { id: 3, image: product3, title: "Lorem Ipsum" },
];

const Home = () => {
  return (
    <div className="font-sans">
      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between px-6 md:px-16 py-10 bg-white">
        <div className="rounded-xl md:w-1/2 overflow-hidden">
          <img
            src={home}
            alt="Bakery"
            className="w-full h-full object-cover" // Ensure image fills the container
          />
        </div>
        <div className="md:w-1/2 mt-6 md:mt-0 md:pl-10">
          <h1 className="text-2xl md:text-3xl font-bold">
            Indulge in the Sweetest Delights of{" "}
            <span className="text-orange-500">Adama</span> Town!
          </h1>
          <p className="text-gray-600 my-4">
            Explore the finest bakeries and cakes in Adama. From freshly baked
            bread and pastries, to custom-made cakes for your special events,
            we’ve got everything to make your day sweet.
          </p>
          <Link to='/contact' className="cp mt-6 bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-md">
            About Us
          </Link>
        </div>
      </section>

      {/* Products Section */}
      <section className="bg-gradient-to-b from-blue-900 to-black py-12 px-6">
        <h2 className="text-2xl font-bold text-center text-white">
          Check Out{" "}
          <span className="text-orange-500">Adama’s Finest Bakeries</span>
        </h2>

        <div className="flex space-x-6 overflow-x-auto scrollbar-hide p-2 mt-2">
          {products.map((product) => (
            <div key={product.id} className="snap-start flex-shrink-0">
              <CakeCard image={product.image} title={product.title} />
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-10">
          <button className="cp bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-md">
            See More
          </button>
        </div>
      </section>

      {/* Special Orders */}
      <section className="flex flex-col md:flex-row items-center justify-between px-6 md:px-16 py-12 bg-white">
        <div className="md:w-1/2">
          <h2 className="text-2xl font-bold">
            <span className="text-orange-500">Special</span> Orders
          </h2>
          <p className="text-gray-600 my-4">
            Order your dream cake for birthdays, weddings, and special events.
            Customize flavors, colors, and decorations — we’ll make it just
            right for your big day.
          </p>
          <Link 
          to='/order'
          className="cp mt-6 bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-md">
            Place An Order
          </Link>

        </div>
        <div className="md:w-1/2 mt-6 md:mt-0">
          <img
            src={product5}
            alt="Special Cake"
            className="rounded-full shadow-lg w-80 h-80 object-cover mx-auto"
          />
        </div>
      </section>

      {/* Customer Feedback */}
      <CustomerFeedback />
    </div>
  );
};

export default Home;