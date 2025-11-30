import React from "react";
import { Minus, Plus, XCircle } from "lucide-react";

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

export default function OrderCardMobile({
  item,
  onIncrement,
  onDecrementOrRemove,
  onClickCancelled,
}) {
  const { product, status, quantity, originalQuantity, unitPrice } = item;

  return (
    <div className="lg:hidden bg-white border p-3 rounded-lg shadow mb-3">
      {/* Header */}
      <div className="flex items-start gap-3">
        <img
          src={product?.image || "/placeholder.jpg"}
          className="w-14 h-14 rounded-md object-cover"
        />

        <div className="flex-1">
          <div className="flex justify-between">
            <div>
              <div className="font-semibold">{product?.name}</div>
              <div className="text-xs text-gray-400">
                ID: {String(product?._id).slice(0, 8)}...
              </div>
            </div>

            <button
              onClick={() => status === "cancelled" && onClickCancelled(item)}
              className={`px-2 py-1 text-xs font-bold rounded-full ${getStatusClasses(
                status
              )}`}
            >
              {status.toUpperCase()}
            </button>
          </div>

          {/* Price + Quantity */}
          <div className="flex justify-between mt-3">
            <div className="font-semibold">
              Br {unitPrice.toFixed(2)}
            </div>

            <div className="flex items-center space-x-2">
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
                className="p-1 text-green-600 hover:bg-green-100 rounded-full"
              >
                <Plus size={18} />
              </button>
            </div>
          </div>

          {/* Total */}
          <div className="text-right mt-2 font-semibold">
            Br {(unitPrice * quantity).toFixed(2)}
          </div>

          <div className="text-xs text-gray-500 mt-2">
            Stock: {originalQuantity}
          </div>
        </div>
      </div>
    </div>
  );
}