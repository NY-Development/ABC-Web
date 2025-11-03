import React, { useState } from "react";
import { useOrderModalStore } from "../store/orderModalStore";
import toast from "react-hot-toast";

const OrderModal = () => {
  const { selectedProduct, isModalOpen, closeModal } = useOrderModalStore();
  const [form, setForm] = useState({ message: "", size: "", amount: 1 });

  if (!isModalOpen || !selectedProduct) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Order submitted:", { ...form, product: selectedProduct });
    toast.success("✅ Order placed successfully!");
    closeModal();
  };

  return (
    <div className="fixed inset-0 backdrop-blur-xs flex justify-center items-center z-50">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6 relative">
        <button
          onClick={closeModal}
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-800"
        >
          ✖
        </button>

        {/* Product Info */}
        <div className="flex items-center gap-4 mb-4">
          <img
            src={selectedProduct.image || "/placeholder.jpg"}
            alt={selectedProduct.name}
            className="w-20 h-20 object-cover rounded-lg"
          />
          <div>
            <h2 className="text-lg font-semibold">{selectedProduct.name}</h2>
            <p className="text-orange-600 font-bold">
              ${selectedProduct.price}
            </p>
            <p className="text-gray-500 text-sm">
              {selectedProduct.stock > 0
                ? `${selectedProduct.stock} available`
                : "Out of stock"}
            </p>
          </div>
        </div>

        {/* Order Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-700">Size</label>
            <select
              name="size"
              value={form.size}
              onChange={(e) => setForm({ ...form, size: e.target.value })}
              className="w-full border rounded-lg p-2 mt-1 focus:ring-2 focus:ring-orange-500 outline-none"
              required
            >
              <option value="">Select size</option>
              <option value="small">Small</option>
              <option value="medium">Medium</option>
              <option value="large">Large</option>
            </select>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700">Amount</label>
            <input
              type="number"
              name="amount"
              min="1"
              value={form.amount}
              onChange={(e) =>
                setForm({ ...form, amount: Math.max(1, e.target.value) })
              }
              className="w-full border rounded-lg p-2 mt-1 focus:ring-2 focus:ring-orange-500 outline-none"
              required
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700">Message</label>
            <textarea
              name="message"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Write a short message..."
              className="w-full border rounded-lg p-2 mt-1 focus:ring-2 focus:ring-orange-500 outline-none resize-none"
              rows={3}
            />
          </div>

          <button
            type="submit"
            className="w-full bg-orange-500 hover:bg-orange-600 text-white py-2 rounded-lg font-medium transition-all"
          >
            Submit Order
          </button>
        </form>
      </div>
    </div>
  );
};

export default OrderModal;
