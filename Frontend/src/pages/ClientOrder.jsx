import React, { useEffect } from 'react';
import { useOrderStore } from '../store/orderStore';

const ClientOrder = () => {
  const { orders, loading, error, fetchCustomerOrders } = useOrderStore();

  useEffect(() => {
    // Fetch customer orders when the component mounts
    fetchCustomerOrders();
  }, [fetchCustomerOrders]);

  return (
    <div className="font-bold text-center mt-4 text-2xl">
      Client Orders
      {loading && <p>Loading orders...</p>}
      {error && <p className="text-red-500">{error}</p>}
      {orders.length === 0 && !loading && <p>No orders found.</p>}
      {orders.length > 0 && (
        <ul className="mt-4 space-y-4">
          {orders.map(order => (
            <li key={order._id} className="border rounded-lg shadow-md p-4 bg-white">
              <h3 className="text-lg font-semibold">{order.product.name}</h3>
              <img src={order.product.image} alt={order.product.name} className="w-32 h-32 object-cover rounded-md" />
              <p className="text-gray-700">Owner: {order.owner.name}</p>
              <p className="text-gray-700">Status: {order.status}</p>
              <p className="text-gray-700">Quantity: {order.quantity}</p>
              <p className="text-gray-700">Total Price: Br {order.totalPrice}</p>
              <p className="text-gray-500">Ordered on: {new Date(order.createdAt).toLocaleDateString()}</p>
              {/* Add more order details as needed */}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ClientOrder;