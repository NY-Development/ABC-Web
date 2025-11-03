import React from "react";
import { Edit, Trash2, Package } from "lucide-react";

const ProductCard = ({ product, onEdit, onDelete }) => {
  return (
    <div className="bg-white shadow-md rounded-xl overflow-hidden hover:shadow-lg transition p-3 flex flex-col">
      <div className="relative w-full h-48 bg-gray-100 rounded-lg overflow-hidden">
        <img
          src={product?.image || "/placeholder.jpg"}
          alt={product?.name}
          className="object-cover w-full h-full"
        />
      </div>

      <div className="flex-1 mt-3 space-y-1">
        <h3 className="font-semibold text-lg text-gray-800 truncate">
          {product?.name}
        </h3>
        <p className="text-sm text-gray-500 line-clamp-2">
          {product?.description || "No description"}
        </p>
        <div className="flex justify-between items-center mt-2">
          <span className="font-semibold text-green-600 text-md">
            ${product?.price}
          </span>
          <div className="flex items-center gap-1 text-sm text-gray-500">
            <Package size={14} />
            <span>{product?.availableQuantity}</span>
          </div>
        </div>
      </div>

      <div className="flex justify-between mt-3 border-t pt-2">
        <button
          onClick={() => onEdit(product)}
          className="flex items-center gap-1 px-3 py-1.5 bg-blue-100 text-blue-600 rounded-md hover:bg-blue-200 text-sm font-medium"
        >
          <Edit size={16} /> Edit
        </button>
        <button
          onClick={() => onDelete(product?._id)}
          className="flex items-center gap-1 px-3 py-1.5 bg-red-100 text-red-600 rounded-md hover:bg-red-200 text-sm font-medium"
        >
          <Trash2 size={16} /> Delete
        </button>
      </div>
    </div>
  );
};

export default ProductCard;