import React, { useEffect, useState } from "react";
import API from "../services/axios";
import { toast } from "react-hot-toast";
import { Clock, CheckCircle, XCircle, Bell, MapPin, DollarSign, User, Phone } from "lucide-react";

/**
 * Helper function to define visual styles based on order status.
 */
const getStatusInfo = (status) => {
  switch (status) {
    case "pending":
      return { text: "text-yellow-700", bg: "bg-yellow-100", border: "border-yellow-500" };
    case "accepted":
      return { text: "text-orange-700", bg: "bg-orange-100", border: "border-orange-500" };
    case "ready":
      return { text: "text-green-700", bg: "bg-green-100", border: "border-green-500" };
    case "rejected":
      return { text: "text-red-700", bg: "bg-red-100", border: "border-red-500" };
    case "notifications":
      return { text: "text-red-700", bg: "bg-red-100", border: "border-red-500" };
    default:
      return { text: "text-gray-500", bg: "bg-gray-100", border: "border-gray-300" };
  }
};

const OrderCenter = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("pending");
  const [bakingTime, setBakingTime] = useState("");

  // Fetch all owner orders
  const fetchOrders = async () => {
    try {
      const { data } = await API.get("/owner/orders");
      // Sort to show newest/most relevant orders first (a UI enhancement)
      const sortedOrders = data.orders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      setOrders(sortedOrders || []);
    } catch (error) {
      console.error("Error fetching orders:", error);
      toast.error("Failed to load orders.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // Accept order - LOGIC UNTOUCHED
  const handleAccept = async (orderId) => {
    try {
      if (!bakingTime) return toast.error("Please enter baking time first!");
      const { data } = await API.put(`/owner/orders/${orderId}/accept`, {
        bakingTime,
      });
      toast.success(data.message || "Order accepted successfully!");
      setBakingTime("");
      fetchOrders();
    } catch (error) {
      console.error("Error accepting order:", error);
      toast.error("Failed to accept order.");
    }
  };

  // Reject order - LOGIC UNTOUCHED (including window.confirm)
  const handleReject = async (orderId) => {
    if (!window.confirm("Reject this order?")) return;
    try {
      const { data } = await API.put(`/owner/orders/${orderId}/reject`);
      toast.error(data.message || "Order rejected.");
      fetchOrders();
    } catch (error) {
      console.error("Error rejecting order:", error);
      toast.error("Failed to reject order.");
    }
  };

  // Mark as ready - LOGIC UNTOUCHED
  const handleReady = async (orderId) => {
    try {
      const { data } = await API.put(`/owner/orders/${orderId}/ready`);
      toast.success(data.message || "Order marked as ready!");
      fetchOrders();
    } catch (error) {
      console.error("Error marking ready:", error);
      toast.error("Failed to update order status.");
    }
  };

  // Filter orders by tab - LOGIC UNTOUCHED
  const filteredOrders = orders.filter((o) => o.status === activeTab);

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Dashboard Title */}
        <header className="text-center mb-10">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
            Bakery Order Dashboard
          </h1>
          <p className="mt-2 text-lg text-gray-500">
            Manage pending, accepted, and completed customer orders.
          </p>
        </header>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center space-x-2 sm:space-x-4 mb-10 p-1 bg-white rounded-full shadow-inner max-w-xl mx-auto border border-gray-100">
          {["pending", "accepted", "ready", "rejected", "Notifications"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 px-4 py-2 rounded-full text-sm sm:text-base font-semibold transition duration-300 ease-in-out capitalize ${
                activeTab === tab
                  ? "bg-orange-600 text-white shadow-md shadow-orange-300 transform scale-[1.02]"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Content Area */}
        {loading ? (
          <div className="text-center py-12">
            <Clock size={32} className="animate-spin text-orange-600 mx-auto" />
            <p className="mt-4 text-lg text-gray-600">Loading orders...</p>
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl shadow-lg border-t-4 border-gray-200">
            <Bell size={32} className="mx-auto text-gray-400" />
            <p className="mt-4 text-xl font-medium text-gray-600 capitalize">
              No {activeTab} orders found.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredOrders.map((order) => {
              const { text: statusTextColor, bg: statusBg, border: statusBorder } = getStatusInfo(order.status);
              
              // Beautified date and currency formatting
              const formattedPickupDate = new Date(order.pickupDate).toLocaleDateString(undefined, {
                year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
              });
              const formattedAmount = new Intl.NumberFormat('en-US', {
                style: 'currency', currency: 'USD'
              }).format(order.amountPaid || 0);

              return (
                <div
                  key={order._id}
                  // Enhanced card styling
                  className={`bg-white rounded-xl shadow-xl p-6 flex flex-col justify-between border-t-4 ${statusBorder} transition duration-300 hover:shadow-2xl hover:-translate-y-0.5`}
                >
                  <div>
                    {/* Header */}
                    <div className="flex justify-between items-start mb-4 pb-2 border-b border-gray-100">
                      <h3 className="font-extrabold text-gray-900 text-xl truncate pr-4">
                        {order.productName}
                      </h3>
                      <span
                        className={`text-xs font-bold px-3 py-1 rounded-full ${statusTextColor} ${statusBg} capitalize flex-shrink-0`}
                      >
                        {order.status}
                      </span>
                    </div>

                    {/* Details */}
                    <div className="text-sm text-gray-700 space-y-2 mb-4">
                      <p className="flex items-center gap-2">
                        <User size={16} className="text-gray-500" />
                        <span className="font-semibold text-gray-800">Customer:</span> {order.customerName}
                      </p>
                      <p className="flex items-center gap-2">
                        <Phone size={16} className="text-gray-500" />
                        <span className="font-semibold text-gray-800">Phone:</span> {order.phoneNumber}
                      </p>
                      <p className="flex items-center gap-2">
                        <Clock size={16} className="text-gray-500" />
                        <span className="font-semibold text-gray-800">Pickup Date:</span> {formattedPickupDate}
                      </p>
                      <p className="flex items-center gap-2">
                        <DollarSign size={16} className="text-gray-500" />
                        <span className="font-semibold text-gray-800">Amount Paid:</span> {formattedAmount}
                      </p>
                    </div>
                  </div>

                  {/* Accept/Reject Logic */}
                  {order.status === "pending" && (
                    <div className="pt-4 border-t border-gray-100 mt-auto space-y-3">
                      <div className="flex items-center gap-3">
                        <Clock size={20} className="text-orange-500 flex-shrink-0" />
                        <input
                          type="text"
                          placeholder="Enter baking time (e.g., 2 hours)"
                          value={bakingTime}
                          onChange={(e) => setBakingTime(e.target.value)}
                          className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition"
                        />
                      </div>
                      <div className="flex justify-between gap-3">
                        <button
                          onClick={() => handleAccept(order._id)}
                          className="flex items-center justify-center gap-2 flex-1 px-4 py-2 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition shadow-md shadow-green-200"
                        >
                          <CheckCircle size={18} /> Accept
                        </button>
                        <button
                          onClick={() => handleReject(order._id)}
                          className="flex items-center justify-center gap-2 flex-1 px-4 py-2 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition shadow-md shadow-red-200"
                        >
                          <XCircle size={18} /> Reject
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Accepted Orders */}
                  {order.status === "accepted" && (
                    <div className="pt-4 border-t border-gray-100 mt-auto">
                      <p className="text-sm text-orange-800 font-medium flex items-center gap-2 mb-4 p-3 bg-orange-50 rounded-lg border border-orange-200">
                        <Bell size={18} className="text-orange-600" /> Customer notified of baking time:{" "}
                        <span className="font-bold">{order.bakingTime}</span>
                      </p>
                      <button
                        onClick={() => handleReady(order._id)}
                        className="w-full py-2 bg-orange-600 text-white rounded-lg font-semibold hover:bg-orange-700 transition shadow-lg shadow-orange-300"
                      >
                        Mark as Ready
                      </button>
                    </div>
                  )}

                  {/* Ready Orders */}
                  {order.status === "ready" && (
                    <div className="pt-4 border-t border-gray-100 mt-auto">
                      <p className="text-green-800 font-bold flex items-center justify-center gap-3 text-center bg-green-50 p-3 rounded-lg border border-green-200">
                        <MapPin size={20} className="text-green-600" /> Order Ready for Pickup!
                      </p>
                      <p className="text-sm text-gray-500 text-center mt-2">
                        Customer has been notified.
                      </p>
                    </div>
                  )}
                  
                  {/* Rejected Orders */}
                  {order.status === "rejected" && (
                    <div className="pt-4 border-t border-gray-100 mt-auto">
                      <p className="text-red-800 font-bold flex items-center justify-center gap-3 text-center bg-red-50 p-3 rounded-lg border border-red-200">
                        <XCircle size={20} className="text-red-600" /> Order Rejected
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
};

export default OrderCenter;