// services/order.js
import API from "./axios";

// ✅ Create new order
export const createOrder = async (orderData) => {
  const res = await API.post("/order/create", orderData);
  return res.data;
};

// ✅ Get orders of a specific user
export const getUserOrders = async (userId) => {
  const res = await API.get(`/order/user/${userId}`);
  return res.data;
};

// ✅ Get all orders for an owner (for dashboard)
export const getOwnerOrders = async (ownerId) => {
  const res = await API.get(`/order/owner/${ownerId}`);
  return res.data;
};

// ✅ Update order status
export const updateOrderStatus = async (orderId, status) => {
  const res = await API.put(`/order/update/${orderId}`, { status });
  return res.data;
};