import { Minus, Plus, XCircle } from "lucide-react";
import React from "react";

const getStatusClasses = (status) => {
  switch (status) {
    case "pending":
      return "bg-yellow-100 text-yellow-700 border border-yellow-300";
    case "in-progress":
      return "bg-blue-100 text-blue-700 border border-blue-300";
    case "delivered":
      return "bg-green-100 text-green-700 border border-green-300";
    case "cancelled":
      return "bg-red-100 text-red-700 border border-red-300";
    default:
      return "bg-gray-100 text-gray-700 border border-gray-300";
  }
};

export default function OrderRowDesktop({
  item,
  onIncrement,
  onDecrementOrRemove,
  onClickCancelled,
}) {
  const { product, status, quantity, originalQuantity, unitPrice } = item;

  return (
    <div className="hidden lg:grid grid-cols-7 py-4 border-b border-gray-200 text-sm">
      {/* Image */}
      <div className="col-span-1">
        <img
          src={product?.image || "/placeholder.jpg"}
          className="w-16 h-16 rounded-md object-cover"
        />
      </div>

      {/* Title */}
      <div className="col-span-2 pr-4">
        <p className="font-medium">{product?.name}</p>
        <p className="text-xs text-gray-500">
          ID: {String(product?._id).slice(0, 8)}...
        </p>
      </div>

      {/* Status */}
      <div className="col-span-1 pr-4">
        <button
          onClick={() => status === "cancelled" && onClickCancelled(item)}
          className={`px-2 py-1 rounded-full text-xs font-semibold ${getStatusClasses(
            status
          )}`}
        >
          {status.toUpperCase()}
        </button>
      </div>

      {/* Unit Price */}
      <div className="col-span-1 text-center">
        Br {unitPrice.toFixed(2)}
      </div>

      {/* Quantity Control */}
      <div className="col-span-1 flex justify-center space-x-2">
        <button
          onClick={() => onDecrementOrRemove(item)}
          className={`p-1 rounded-full ${
            quantity <= 1
              ? "text-red-600 hover:bg-red-100"
              : "text-gray-600 hover:bg-gray-100"
          }`}
        >
          {quantity <= 1 ? <XCircle size={18} /> : <Minus size={18} />}
        </button>

        <span className="font-semibold">{quantity}</span>

        <button
          onClick={() => onIncrement(item)}
          className="p-1 rounded-full text-green-600 hover:bg-green-100"
        >
          <Plus size={18} />
        </button>
      </div>

      {/* Total */}
      <div className="col-span-1 text-right font-semibold">
        Br {(unitPrice * quantity).toFixed(2)}
      </div>
    </div>
  );
}