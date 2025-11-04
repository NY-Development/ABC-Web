import React, { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { Clock, CheckCircle, XCircle, Bell, MapPin, DollarSign, User, Phone, Package } from "lucide-react";
import { useOrderStore } from "../store/orderStore";

/**
 * Helper function to define visual styles based on order status (aligned with DB schema).
 */
const getStatusInfo = (status) => {
  switch (status) {
    case "pending": // When order first arrives
      return { label: "New Order", text: "text-yellow-700", bg: "bg-yellow-100", border: "border-yellow-500" };
    case "in-progress": // Owner accepted the order
      return { label: "In Progress", text: "text-orange-700", bg: "bg-orange-100", border: "border-orange-500" };
    case "delivered": // Owner marked as ready (marked as 'delivered' in your API)
      return { label: "Ready", text: "text-green-700", bg: "bg-green-100", border: "border-green-500" };
    case "cancelled": // Owner or Customer rejected/cancelled
      return { label: "Rejected/Cancelled", text: "text-red-700", bg: "bg-red-100", border: "border-red-500" };
    default:
      return { label: "Unknown", text: "text-gray-500", bg: "bg-gray-100", border: "border-gray-300" };
  }
};

const OrderCenter = () => {
  const { orders, loading, fetchOwnerOrders, updateOrderStatus, markAsReady } = useOrderStore();
  const [activeTab, setActiveTab] = useState("pending");
  const [bakingTimeInput, setBakingTimeInput] = useState("");
  const [pickupLocation, setPickupLocation] = useState("");
  const [mapUrl, setMapUrl] = useState("");

  useEffect(() => {
    // Fetch all owner orders using the store function
    fetchOwnerOrders();
  }, [fetchOwnerOrders]);

  // Handle Accept Order
  const handleAccept = async (orderId) => {
    if (!bakingTimeInput) return toast.error("Please enter estimated completion time first!");
    
    // In your API, accepting sets status to 'in-progress' and sends estimatedCompletionTime
    await updateOrderStatus(orderId, "in-progress", bakingTimeInput);
    setBakingTimeInput("");
  };

  // Handle Reject Order
  const handleReject = async (orderId) => {
    if (!window.confirm("Are you sure you want to reject this order? This cannot be undone.")) return;
    
    // In your API, rejecting sets status to 'cancelled'
    await updateOrderStatus(orderId, "rejected"); 
    // The fetchOwnerOrders call in the store is expected to refresh data after success
  };

  // Handle Mark as Ready
  const handleReady = async (orderId) => {
    if (!window.confirm("Mark this order as ready? Customer will be notified.")) return;
    
    // In your API, marking as ready sets status to 'delivered' and sends pickup location details
    await markAsReady(orderId, { pickupLocation, mapUrl });
    setPickupLocation("");
    setMapUrl("");
  };

  // Filter orders by tab using the actual database status
  const filteredOrders = orders.filter((o) => o.status === activeTab);

  // Define tabs using actual database statuses for filtering
  const tabs = [
    { key: "pending", label: "Pending" },
    { key: "in-progress", label: "Accepted" },
    { key: "delivered", label: "Ready" }, // Maps to "ready" on the UI
    { key: "cancelled", label: "Rejected" }, // Maps to "rejected" on the UI
  ];

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Dashboard Title */}
        <header className="text-center mb-10">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
            🍰 Bakery Order Dashboard
          </h1>
          <p className="mt-2 text-lg text-gray-500">
            Manage your incoming, active, and completed customer orders.
          </p>
        </header>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center space-x-2 sm:space-x-4 mb-10 p-1 bg-white rounded-full shadow-inner max-w-2xl mx-auto border border-gray-100">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex-1 px-4 py-2 rounded-full text-sm sm:text-base font-semibold transition duration-300 ease-in-out capitalize ${
                activeTab === tab.key
                  ? "bg-orange-600 text-white shadow-md shadow-orange-300 transform scale-[1.02]"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              {tab.label}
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
          <div className="text-center py-12 bg-white rounded-xl shadow-lg border-t-4 border-gray-200 max-w-4xl mx-auto">
            <Package size={32} className="mx-auto text-gray-400" />
            <p className="mt-4 text-xl font-medium text-gray-600">
              No {tabs.find(t => t.key === activeTab)?.label} orders found.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredOrders.map((order) => {
              const { label: statusLabel, border: statusBorder } = getStatusInfo(order.status);
              
              // Frontend UI Formatting (Using data structure provided by your backend getOrders endpoint)
              const formattedPickupDate = new Date(order.createdAt).toLocaleDateString(undefined, { // Assuming createdAt is the order date
                year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
              });
              const formattedAmount = new Intl.NumberFormat('en-US', {
                style: 'currency', currency: 'USD' // Adjust currency as needed (e.g., 'ETB' for Ethiopian Birr)
              }).format(order.totalPrice || 0);

              const customerInfo = order.customer;
              const productName = order.product?.name || 'Unknown Product';

              return (
                <div
                  key={order._id}
                  className={`bg-white rounded-xl shadow-xl p-6 flex flex-col justify-between border-t-4 ${statusBorder} transition duration-300 hover:shadow-2xl hover:-translate-y-0.5`}
                >
                  <div>
                    {/* Header */}
                    <div className="flex justify-between items-start mb-4 pb-2 border-b border-gray-100">
                      <h3 className="font-extrabold text-gray-900 text-xl truncate pr-4">
                        {productName} (x{order.quantity})
                      </h3>
                      <span
                        className={`text-xs font-bold px-3 py-1 rounded-full ${getStatusInfo(order.status).text} ${getStatusInfo(order.status).bg} capitalize flex-shrink-0`}
                      >
                        {statusLabel}
                      </span>
                    </div>

                    {/* Details */}
                    <div className="text-sm text-gray-700 space-y-2 mb-4">
                      <p className="flex items-center gap-2">
                        <User size={16} className="text-gray-500" />
                        <span className="font-semibold text-gray-800">Customer:</span> {customerInfo?.name || 'N/A'}
                      </p>
                      <p className="flex items-center gap-2">
                        <Phone size={16} className="text-gray-500" />
                        <span className="font-semibold text-gray-800">Phone:</span> {customerInfo?.phone || 'N/A'}
                      </p>
                      <p className="flex items-center gap-2">
                        <Clock size={16} className="text-gray-500" />
                        <span className="font-semibold text-gray-800">Due Date:</span> {formattedPickupDate}
                      </p>
                      <p className="flex items-center gap-2 text-lg font-bold">
                        <DollarSign size={18} className="text-green-600" />
                        <span className="font-semibold text-gray-800">Total:</span> {formattedAmount}
                      </p>
                    </div>
                  </div>

                  {/* Accept/Reject Logic (Pending Tab) */}
                  {order.status === "pending" && (
                    <div className="pt-4 border-t border-gray-100 mt-auto space-y-3">
                      <div className="flex items-center gap-3">
                        <Clock size={20} className="text-orange-500 flex-shrink-0" />
                        <input
                          type="text"
                          placeholder="Completion time (e.g., 2 hours)"
                          value={bakingTimeInput}
                          onChange={(e) => setBakingTimeInput(e.target.value)}
                          className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition"
                        />
                      </div>
                      <div className="flex justify-between gap-3">
                        <button
                          onClick={() => handleAccept(order._id)}
                          className="cp flex items-center justify-center gap-2 flex-1 px-4 py-2 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition shadow-md shadow-green-200"
                        >
                          <CheckCircle size={18} /> Accept
                        </button>
                        <button
                          onClick={() => handleReject(order._id)}
                          className="cp flex items-center justify-center gap-2 flex-1 px-4 py-2 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition shadow-md shadow-red-200"
                        >
                          <XCircle size={18} /> Reject
                        </button>
                      </div>
                    </div>
                  )}

                  {/* In-Progress Orders (Accepted Tab) */}
                  {order.status === "in-progress" && (
                    <div className="pt-4 border-t border-gray-100 mt-auto space-y-3">
                      <p className="text-sm text-orange-800 font-medium flex items-center gap-2 mb-2 p-3 bg-orange-50 rounded-lg border border-orange-200">
                        <Bell size={18} className="text-orange-600" /> Estimated Time:
                        <span className="font-bold">{new Date(order.estimatedCompletionTime).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' }) || 'N/A'}</span>
                      </p>
                      <input
                          type="text"
                          placeholder="Pickup Location (e.g., Main Counter)"
                          value={pickupLocation}
                          onChange={(e) => setPickupLocation(e.target.value)}
                          className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition"
                        />
                      <button
                        onClick={() => handleReady(order._id)}
                        className="w-full py-2 bg-orange-600 text-white rounded-lg font-semibold hover:bg-orange-700 transition shadow-lg shadow-orange-300"
                      >
                        Mark as Ready (Finalize)
                      </button>
                    </div>
                  )}

                  {/* Delivered Orders (Ready Tab) */}
                  {order.status === "delivered" && (
                    <div className="pt-4 border-t border-gray-100 mt-auto">
                      <p className="text-green-800 font-bold flex items-center justify-center gap-3 text-center bg-green-50 p-3 rounded-lg border border-green-200">
                        <MapPin size={20} className="text-green-600" /> Ready for Pickup!
                      </p>
                      <p className="text-sm text-gray-500 text-center mt-2">
                        Notified at: {new Date(order.readyAt).toLocaleTimeString()}
                      </p>
                    </div>
                  )}
                  
                  {/* Cancelled Orders (Rejected Tab) */}
                  {order.status === "cancelled" && (
                    <div className="pt-4 border-t border-gray-100 mt-auto">
                      <p className="text-red-800 font-bold flex items-center justify-center gap-3 text-center bg-red-50 p-3 rounded-lg border border-red-200">
                        <XCircle size={20} className="text-red-600" /> Order Rejected/Cancelled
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