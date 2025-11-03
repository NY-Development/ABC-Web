import { create } from "zustand";
import { toast } from "react-hot-toast";
import {
  createOrder,
  getUserOrders,
  getOwnerOrders,
  updateOrderStatus,
} from "../services/order";

export const useOrderStore = create((set, get) => ({
  orders: [],
  loading: false,
  error: null,

  placeOrder: async (orderData) => {
    set({ loading: true });
    try {
      const res = await createOrder(orderData);
      set((state) => ({
        orders: [...state.orders, res.order],
        loading: false,
      }));
      toast.success("🧁 Order placed successfully!");
      return true;
    } catch (error) {
      const msg = error.response?.data?.message || error.message;
      set({ loading: false, error: msg });
      toast.error(msg);
      return false;
    }
  },

  fetchUserOrders: async (userId) => {
    set({ loading: true });
    try {
      const res = await getUserOrders(userId);
      set({ orders: res.orders, loading: false });
    } catch (error) {
      const msg = error.response?.data?.message || error.message;
      set({ loading: false, error: msg });
      toast.error(msg);
    }
  },

  fetchOwnerOrders: async (ownerId) => {
    set({ loading: true });
    try {
      const res = await getOwnerOrders(ownerId);
      set({ orders: res.orders, loading: false });
    } catch (error) {
      const msg = error.response?.data?.message || error.message;
      set({ loading: false, error: msg });
      toast.error(msg);
    }
  },

  changeOrderStatus: async (orderId, status) => {
    set({ loading: true });
    try {
      const res = await updateOrderStatus(orderId, status);
      set((state) => ({
        orders: state.orders.map((o) =>
          o._id === orderId ? { ...o, status } : o
        ),
        loading: false,
      }));
      toast.success(`✅ Order marked as ${status}`);
    } catch (error) {
      const msg = error.response?.data?.message || error.message;
      set({ loading: false });
      toast.error(msg);
    }
  },
}));