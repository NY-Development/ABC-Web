import React, { useEffect } from 'react';
import { useOrderStore } from '../store/orderStore';
import { Package, Calendar, DollarSign, User, Zap, Truck, XCircle, Plus, Minus } from 'lucide-react';

const getStatusClasses = (status) => {
  switch (status) {
    case 'pending':
      return 'bg-yellow-100 text-yellow-700 border border-yellow-300';
    case 'in-progress':
      return 'bg-blue-100 text-blue-700 border border-blue-300';
    case 'Delivered':
      return 'bg-green-100 text-green-700 border border-green-300';
    case 'Cancelled':
      return 'bg-red-100 text-red-700 border border-red-300';
    default:
      return 'bg-gray-100 text-gray-700 border border-gray-300';
  }
};

// Helper component for a clean table row (mimicking the cart item rows)
const OrderItemRow = ({ order, onCancel }) => {
  const subtotal = order.totalPrice || 0; 
  const totalItemPrice = subtotal; 
  const canCancel = order.status === 'pending';
  
  const handleQuantityChange = (type) => {
    console.log(`Action: ${type} quantity for order ${order._id}.`);
  };

  const QuantityControl = () => {
    const isSingleItem = order.quantity <= 1;
    const isPastOrder = !canCancel; 

    if (isPastOrder) {
      return <span className="text-gray-900 font-medium">{order.quantity}</span>
    }

    return (
      <div className="flex items-center space-x-2">
        <button 
          onClick={() => isSingleItem ? onCancel(order._id) : handleQuantityChange('decrement')}
          className={`p-1 rounded-full transition ${isSingleItem ? 'text-red-600 hover:bg-red-100' : 'text-gray-600 hover:bg-gray-100'}`}
          title={isSingleItem ? "Remove Order" : "Decrease Quantity"}
          disabled={!canCancel}
        >
          {isSingleItem ? <XCircle size={18} /> : <Minus size={18} />}
        </button>
        <span className="font-semibold w-4 text-center">{order.quantity}</span>
        <button 
          onClick={() => handleQuantityChange('increment')}
          className="p-1 rounded-full text-green-600 hover:bg-green-100 transition"
          title="Increase Quantity"
          disabled={!canCancel}
        >
          <Plus size={18} />
        </button>
      </div>
    );
  };

  return (
    <>
    <div className="hidden lg:grid grid-cols-7 items-center py-4 border-b border-gray-200 text-sm">
      
      {/* 1. Image Column */}
      <div className="col-span-1 flex items-center">
        <img 
          src={order.product?.image || "/placeholder.jpg"} 
          alt={order.product?.name || "Item"} 
          className="w-16 h-16 object-cover rounded-md mr-4" 
        />
      </div>

      {/* 2. Title Column */}
      <div className="col-span-2 font-medium text-gray-900 pr-4">
        <p className="text-base truncate">{order.product?.name || 'Order Details'}</p>
        <p className="text-xs text-gray-500">Order ID: {order._id.substring(0, 8)}...</p>
      </div>
      
      {/* 3. Status Column */}
      <div className="col-span-1 pr-4">
        <span className={`text-xs font-semibold rounded-full px-2 py-1 ${getStatusClasses(order.status)} w-fit`}>
            {order.status.toUpperCase()}
        </span>
      </div>

      {/* 4. Price/Unit Column */}
      <div className="col-span-1 text-gray-700 text-center">
        Br {((order.product?.price || 0) * 1).toFixed(2)} 
      </div>

      {/* 5. Quantity Control Column */}
      <div className="col-span-1 flex justify-center">
        <QuantityControl />
      </div>

      {/* 6. Total Column */}
      <div className="col-span-1 font-semibold text-gray-900 text-right">
        Br {totalItemPrice.toFixed(2)}
      </div>
    </div>

    {/* Mobile View */}
    <div className="lg:hidden bg-gray-50 p-4 mb-4 rounded-lg shadow-md flex items-center justify-between">
      <div className="flex items-center">
        <img 
          src={order.product?.image || "/placeholder.jpg"} 
          alt={order.product?.name || "Item"} 
          className="w-16 h-16 object-cover rounded-md mr-4" 
        />
        <div>
          <div className="text-base font-medium">{order.product?.name || 'Order Details'}</div>
          <div className="text-xs text-gray-500">Order ID: {order._id.substring(0, 8)}...</div>
        </div>
      </div>
      <div className="flex flex-col items-end">
        <span className={`text-xs font-semibold rounded-full px-2 py-1 ${getStatusClasses(order.status)} w-fit`}>
          {order.status.toUpperCase()}
        </span>
        <div className="font-semibold">Br {((order.product?.price || 0) * 1).toFixed(2)}</div>
        <QuantityControl />
        <div className="font-semibold text-gray-900">Br {totalItemPrice.toFixed(2)}</div>
      </div>
    </div>
    </>
  );
};

const ClientOrder = () => {
  const { orders, loading, error, fetchCustomerOrders, cancelOrder } = useOrderStore(); 
  
  const handleCancel = async (orderId) => {
    if (window.confirm("Are you sure you want to cancel this order? This action cannot be undone.")) {
      try {
        await cancelOrder(orderId); 
        fetchCustomerOrders();
      } catch (err) {
        console.error(`Failed to cancel order:`, err);
        alert(`Failed to cancel order. Please try again.`);
      }
    }
  };

  useEffect(() => {
    fetchCustomerOrders();
  }, [fetchCustomerOrders]);

  const SERVICE_FEE_RATE = 0.05; // 5% Platform Service Fee

  // Calculate totals across ALL displayed orders
  const allSubtotal = orders.reduce((acc, order) => acc + (order.totalPrice || 0), 0);
  const allDeliveryFee = orders.reduce((acc, order) => acc + (order.deliveryFee || 0), 0);
  
  // Calculate the new Service Fee
  const serviceFee = allSubtotal * SERVICE_FEE_RATE; 

  // Calculate the updated Final Total
  const allFinalTotal = allSubtotal + allDeliveryFee + serviceFee;

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-8">
      
      <header className="max-w-6xl mx-auto mb-10">
        <h1 className="text-3xl font-bold text-gray-900">
          Your Order History
        </h1>
        <p className="text-gray-500 mt-1">Review and manage your past purchases.</p>
      </header>
      
      <div className="max-w-6xl mx-auto">
        {loading && <p className="text-blue-600 font-medium">Loading orders...</p>}
        {error && <p className="text-red-600 font-medium">Error: {error}</p>}
        
        {orders.length === 0 && !loading && !error && (
          <div className="p-10 bg-white rounded-xl shadow-lg border-2 border-dashed border-gray-300">
            <Package size={48} className="mx-auto text-gray-400 mb-4" />
            <p className="text-xl font-semibold text-gray-600">No orders found.</p>
          </div>
        )}
        
        {orders.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* --- LEFT COLUMN: Order Details Table --- */}
            <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-lg border border-gray-100">
              
              {/* Table Header */}
              <div className="grid grid-cols-7 py-2 border-b-2 border-gray-300 font-semibold text-gray-600 uppercase text-xs sm:text-sm">
                <div className="col-span-1">Items</div>
                <div className="col-span-2">Title</div>
                <div className="col-span-1">Status</div> 
                <div className="col-span-1 text-center">Price/Unit</div>
                <div className="col-span-1 text-center">Qty</div>
                <div className="col-span-1 text-right">Total</div>
              </div>
              
              {/* Order Items */}
              <div>
                {orders.map(order => (
                  <OrderItemRow 
                    key={order._id} 
                    order={order} 
                    onCancel={handleCancel} 
                  />
                ))}
              </div>
              
              {/* Note about Order Details being simplified */}
              <div className="mt-4 p-3 bg-blue-50 text-blue-800 text-sm rounded-lg flex items-center">
                <Calendar size={18} className="mr-2" /> 
                <p>This page shows your order history. The quantity controls are read-only placeholders and typically cannot modify past orders.</p>
              </div>
            </div>

            {/* --- RIGHT COLUMN: Cart Totals / Summary --- */}
            <div className="lg:col-span-1 space-y-6">
              
              {/* Cart Totals Block */}
              <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                <h2 className="text-xl font-bold text-gray-900 mb-4 border-b pb-3">Transaction Summary</h2>
                
                <div className="space-y-3 text-gray-700">
                  <div className="flex justify-between">
                    <span>Total Item Subtotal:</span>
                    <span className="font-medium text-gray-900">Br {allSubtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Total Delivery Fee:</span>
                    <span className="font-medium text-gray-900">Br {allDeliveryFee.toFixed(2)}</span>
                  </div>
                  {/* NEW SERVICE FEE LINE ITEM */}
                  <div className="flex justify-between text-red-600 font-semibold border-b border-dashed pb-3">
                    <span className='flex items-center'><DollarSign size={16} className="mr-2 text-red-500" />Platform Service Fee (5%):</span>
                    <span>Br {serviceFee.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between pt-4 border-t border-gray-200">
                    <span className="text-lg font-bold">Grand Total:</span>
                    <span className="text-lg font-bold text-orange-600">Br {allFinalTotal.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Promo Code Block */}
              <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                 <p className="text-sm font-medium text-gray-700 mb-3">
                    Apply Promo Code
                 </p>
                 <div className="flex">
                    <input 
                        type="text" 
                        placeholder="Enter promo code" 
                        className="flex-1 p-3 border border-gray-300 rounded-l-lg focus:ring-orange-500 focus:border-orange-500" 
                    />
                    <button 
                        className="bg-gray-900 text-white font-medium px-4 rounded-r-lg hover:bg-gray-700 transition"
                    >
                        Apply
                    </button>
                 </div>
              </div>

              {/* Action Button (Checkout) */}
              <button 
                  className="w-full py-3 bg-orange-600 text-white font-semibold text-lg rounded-lg shadow-md hover:bg-orange-700 transition"
              >
                  PROCEED TO CHECKOUT
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ClientOrder;