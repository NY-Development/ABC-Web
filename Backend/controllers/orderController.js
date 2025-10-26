// controllers/orderController.js
import Order from "../models/Order.js";

export const createOrder = async (req, res) => {
  try {
    const { bakeryId, productId, phoneNumber, date, messageOnCake } = req.body;

    // Validate
    if (!bakeryId || !productId || !phoneNumber || !date) {
      return res
        .status(400)
        .json({ success: false, message: "Missing required fields" });
    }

    // Create order
    const newOrder = await Order.create({
      bakeryId,
      productId,
      phoneNumber,
      date,
      messageOnCake,
    });

    res.status(201).json({
      success: true,
      message: "Order placed successfully!",
      order: newOrder,
    });
  } catch (err) {
    console.error("createOrder error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Owner responds to order
export const respondToOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body; // 'accepted' or 'rejected'
    const order = await Order.findByIdAndUpdate(id, { status }, { new: true });

    if (!order) return res.status(404).json({ message: "Order not found" });

    res.json({ message: `Order ${status}`, order });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Frontend checks order status
export const getOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const order = await Order.findById(id);
    if (!order) return res.status(404).json({ message: "Order not found" });

    res.json({ status: order.status });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
