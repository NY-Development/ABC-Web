import React, { useEffect, useState } from "react";
import { getOwnerProducts } from "../services/owner";
import { useParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import OrderModal from "../components/OrderModal";
import { Loader } from "lucide-react";
import useOrderModalStore from "../store/orderModalStore";

const categories = [
  "Cake",
  "Bread",
  "Cookies",
  "Cupcake",
  "Dessert",
  "Snacks",
];

const OwnerProducts = () => {
  const { id } = useParams();
  const [products, setProducts] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [loading, setLoading] = useState(false);
  const {isModalOpen, openModal, closeModal} = useOrderModalStore();

  const fetchOwnerProducts = async (ownerId) => {
    setLoading(true);
    const res = await getOwnerProducts(ownerId);
    if (res.success) setProducts(res.products);
    setLoading(false);
  };

  useEffect(() => {
    if (id) fetchOwnerProducts(id);
  }, [id]);

  const product = useOrderModalStore((state) => state.selectedProduct);

  const filteredProducts =
    activeCategory === "All"
      ? products
      : products.filter(
          (p) =>
            p.category?.toLowerCase().trim() ===
            activeCategory.toLowerCase().trim()
        );

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">Your Products</h1>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-3 mb-6">
        {["All", ...categories].map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`cp px-4 py-2 rounded-full border transition ${
              activeCategory === category
                ? "bg-orange-500 text-white border-orange-500"
                : "bg-white text-gray-700 hover:bg-orange-100"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Products */}
      {loading ? (
        <div className="flex justify-center items-center h-48">
          <Loader className="animate-spin text-orange-500" size={32} />
        </div>
      ) : filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      ) : (
        <p className="text-gray-500 text-center">No products found.</p>
      )}

      <OrderModal 
        isOpen={isModalOpen}
        onClose={closeModal}
        product={product}
        ownerId={id}
      />
    </div>
  );
};

export default OwnerProducts;