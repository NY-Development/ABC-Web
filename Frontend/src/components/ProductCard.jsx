import React from "react";
import { ShoppingCart, Tag } from "lucide-react";
import  useOrderModalStore  from "../store/orderModalStore";

const ProductCard = ({ product }) => {
  const { openModal } = useOrderModalStore();

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-lg transition p-4 flex flex-col justify-between">
      <img
        src={product.image || "/placeholder.jpg"}
        alt={product.name}
        className="w-full h-48 object-cover rounded-lg"
      />
      <div className="mt-3">
        <h3 className="text-lg font-semibold">{product.name}</h3>
        <p className="text-sm text-gray-600 truncate">{product.description}</p>

        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center gap-1 text-sm text-gray-500">
            <Tag size={14} />
            <span>{product.category || "Uncategorized"}</span>
          </div>
          <span className="font-bold text-orange-600">Br {product.price}</span>
        </div>
      </div>

      <button
        onClick={() => openModal(product)}
        className="cp mt-4 flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white py-2 rounded-lg transition"
      >
        <ShoppingCart size={16} />
        Order Now
      </button>
    </div>
  );
};

export default ProductCard;