import { useState } from "react";
import { ShoppingCart, Tag } from "lucide-react";
import useOrderModalStore from "../store/orderModalStore";

const ProductCard = ({ product }) => {
  const { openModal } = useOrderModalStore();
  const [isDetailsOpen, setIsDetailsOpen] = useState(false); // State for dropdown

  const toggleDetails = () => {
    setIsDetailsOpen((prev) => !prev);
  };

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-lg transition p-4 flex flex-col justify-between">
      <img
        src={product?.image || "/placeholder.jpg"}
        alt={product?.name}
        className="w-full h-48 object-cover rounded-lg"
      />
      <div className="mt-3">
        <h3 className="text-lg font-semibold">{product?.name}</h3>
        <p className="text-sm text-gray-600 truncate">{product?.description}</p>

        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center gap-1 text-sm text-gray-500">
            <Tag size={14} />
            <span>{product?.category || "Uncategorized"}</span>
          </div>
          <span className="font-bold text-orange-600">Br {product?.price}</span>
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-2 justify-center">
        <button
          onClick={() => openModal(product)}
          className="cp flex-1 flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white py-2 rounded-lg transition"
        >
          <ShoppingCart size={20} className="text-white" />
          <span className="text-lg font-semibold">Order Now</span>
        </button>
        <button
          onClick={toggleDetails}
          className="cp flex-1 border border-gray-300 text-gray-700 py-2 rounded-lg transition hover:bg-gray-100"
        >
          {isDetailsOpen ? "Hide Details" : "View Details"}
        </button>
      </div>

      {/* Dropdown for Product Details */}
      {isDetailsOpen && (
        <div className="mt-4 p-4 border-t border-gray-200">
          <p className="text-sm text-gray-500">Category: {product.category || "N/A"}</p>
          {product.size && (
            <p className="text-sm text-gray-500">Size: {product.size}</p>
          )}
          {product.color && (
            <p className="text-sm text-gray-500">Color: {product.color}</p>
          )}
          {product.shape && (
            <p className="text-sm text-gray-500">Shape: {product.shape}</p>
          )}
          <p className="text-sm text-gray-500">
            Available Quantity: {product.availableQuantity}
          </p>
        </div>
      )}
    </div>
  );
};

export default ProductCard;