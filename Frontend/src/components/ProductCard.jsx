import React from "react";
import { Package, Cake } from "lucide-react";
import useOrderModalStore from "../store/orderModalStore";

const ProductCard = ({ product }) => {
  const { openModal } = useOrderModalStore();

  return (
    <div className="bg-white shadow-lg rounded-2xl overflow-hidden hover:shadow-xl transition p-4 flex flex-col border border-pink-200">
      {/* Product Image */}
      <div className="relative w-full h-48 bg-gray-100 rounded-lg overflow-hidden">
        <img
          src={product?.image || "/placeholder.jpg"}
          alt={product?.name}
          className="object-cover w-full h-full"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = `https://placehold.co/400x300/F472B6/FFFFFF?text=${product.name.replace(
              /\s/g,
              "+"
            )}`;
          }}
        />
      </div>

      {/* Product Details */}
      <div className="flex-1 mt-3 space-y-2">
        <h3 className="font-semibold text-lg text-gray-800 truncate">
          {product?.name}
        </h3>
        <p className="text-sm text-gray-600 line-clamp-2">
          {product?.description || "No description available."}
        </p>

        <div className="flex justify-between items-center mt-2">
          <span className="font-semibold text-green-600 text-lg">
            ${product?.price.toFixed(2)}
          </span>
          <div className="flex items-center gap-1 text-sm text-gray-500">
            <Package size={14} />
            <span>{product?.availableQuantity}</span>
          </div>
        </div>
      </div>

      {/* Order Button */}
      <button
        onClick={() => openModal(product)}
        className="cp mt-4 w-full py-2 bg-orange-500 text-white rounded-lg shadow-md hover:bg-orange-600 transition transform active:scale-95"
      >
        <Cake size={16} className="inline-block mr-2" /> Order Now
      </button>
    </div>
  );
};

export default ProductCard;