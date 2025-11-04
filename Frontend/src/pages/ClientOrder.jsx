import React, { useEffect } from 'react';
import { useOrderStore } from '../store/orderStore';
import { Package, Calendar, DollarSign, User, Zap, Truck, XCircle } from 'lucide-react';

const getStatusClasses = (status) => {
  switch (status) {
    case 'pending':
      return 'bg-yellow-100 text-yellow-800';
    case 'in-progress':
      return 'bg-blue-100 text-blue-800';
    case 'Delivered':
      return 'bg-green-100 text-green-800';
    case 'Cancelled':
      return 'bg-red-100 text-red-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

const ClientOrder = () => {
  const { orders, loading, error, fetchCustomerOrders, cancelOrder } = useOrderStore(); 
  
  const handleCancel = async (orderId) => {
    if (window.confirm("Are you sure you want to cancel this order? This action cannot be undone.")) {
      try {        
        // After success, you likely want to refresh the list:
        // fetchCustomerOrders(); 

        console.log(`Attempting to cancel order: ${orderId}`);
        // --- CANCELLATION LOGIC END HERE ---

      } catch (err) {
        console.error(`Failed to cancel order:`, err);
        alert(`Failed to cancel order. Please try again.`);
      }
    }
  };

  useEffect(() => {
    fetchCustomerOrders();
  }, [fetchCustomerOrders]);

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-8">
      
      <header className="max-w-6xl mx-auto mb-10 text-center">
        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
          📦 Your Order History
        </h1>
        <p className="text-lg text-gray-500 mt-2">
          Track the status and final transaction summaries for your purchases.
        </p>
      </header>
      
      <div className="max-w-4xl mx-auto text-center">
        {loading && <p className="text-blue-600 font-medium text-lg">Loading your order history...</p>}
        {error && <p className="text-red-600 font-medium text-lg border border-red-300 p-3 rounded-lg bg-red-50">Error fetching orders: {error}</p>}
        {orders.length === 0 && !loading && !error && (
          <div className="p-10 bg-white rounded-xl shadow-lg border-2 border-dashed border-gray-300">
            <Package size={48} className="mx-auto text-gray-400 mb-4" />
            <p className="text-xl font-semibold text-gray-600">No orders found.</p>
          </div>
        )}
      </div>

      {orders.length > 0 && (
        <ul className="max-w-4xl mx-auto space-y-6">
          {orders.map(order => {
            // Assume the necessary pricing data (totalPrice, deliveryFee) exists on the order object
            const subtotal = order.totalPrice || 0; 
            const deliveryFee = order.deliveryFee || 0; // Use actual fee from order or default to 0
            const finalTotal = subtotal + deliveryFee;

            const canCancel = order.status === 'pending';

            return (
              <li key={order._id} className="bg-white rounded-2xl shadow-xl transition duration-300 overflow-hidden border border-gray-100">
                <div className="flex flex-col md:flex-row">
                  
                  <div className="w-full md:w-1/4 flex-shrink-0 bg-gray-100">
                    <img 
                      src={order.product.image || "/placeholder.jpg"} 
                      alt={order.product.name} 
                      className="w-full h-48 md:h-full object-cover rounded-t-2xl md:rounded-l-2xl md:rounded-t-none" 
                    />
                  </div>

                  <div className="p-6 flex-1">
                    
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-xl font-bold text-gray-900 leading-snug">
                        {order.product.name}
                      </h3>
                      <span className={`px-3 py-1 text-sm font-semibold rounded-full ${getStatusClasses(order.status)} whitespace-nowrap`}>
                        <Zap size={14} className="inline mr-1" /> {order.status}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-y-3 gap-x-4 text-sm text-gray-700 mt-4 border-b pb-4">
                      <p className="flex items-center">
                        <User size={16} className="text-blue-500 mr-2" />
                        <span className="font-semibold">Owner:</span> {order.owner.name}
                      </p>
                      <p className="flex items-center">
                        <Package size={16} className="text-purple-500 mr-2" />
                        <span className="font-semibold">Quantity:</span> {order.quantity} pcs
                      </p>
                      <p className="flex items-center col-span-2">
                        <Calendar size={16} className="text-gray-500 mr-2" />
                        <span className="font-semibold">Ordered On:</span> {new Date(order.createdAt).toLocaleDateString()}
                      </p>
                    </div>

                    <div className="mt-4 space-y-1 text-sm">
                        <div className="flex justify-between font-medium text-gray-700">
                            <span>Item Subtotal:</span>
                            <span>Br {subtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between font-medium text-gray-700">
                            <span className='flex items-center'><Truck size={16} className="mr-1 text-orange-500" /> Delivery Fee:</span>
                            <span>Br {deliveryFee.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between pt-2 border-t border-dashed border-gray-300 font-extrabold text-lg text-gray-900">
                            <span>Order Final Total:</span>
                            <span>Br {finalTotal.toFixed(2)}</span>
                        </div>
                    </div>

                    <div className="mt-5 pt-3 border-t border-gray-100">
                      {canCancel ? (
                        <button 
                          onClick={() => handleCancel(order._id)}
                          className="cp flex items-center gap-1 px-4 py-2 bg-red-500 text-white font-medium rounded-lg hover:bg-red-600 transition text-sm shadow-md"
                        >
                          <XCircle size={16} /> Stop Request (Cancel Order)
                        </button>
                      ) : (
                        <p className="text-sm text-gray-500 flex items-center">
                          <Zap size={16} className="text-gray-400 mr-1" />
                          This order cannot be cancelled as its status is **{order.status}**.
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default ClientOrder;