import Order from "../models/Order.js";
import Product from "../models/Product.js";
import User from "../models/Users.js";

/** =============== CUSTOMER PLACES AN ORDER =============== */
export const placeOrder = async (req, res) => {
  try {
    const { productId, ownerId, customerId, quantity, message, date, phoneNumber } = req.body;

    // Verify customer and owner exist
    const customer = await User.findById(customerId);
    const owner = await User.findById(ownerId);
    if (!customer || customer.role !== "customer")
      return res.status(403).json({ message: "Invalid customer." });
    if (!owner || owner.role !== "owner")
      return res.status(403).json({ message: "Invalid owner." });

    // Check product availability
    const product = await Product.findById(productId);
    if (!product || product.availableQuantity < quantity)
      return res.status(400).json({ message: "Not enough stock available." });

    const totalPrice = product.price * quantity;

    const newOrder = new Order({
      product: productId,
      owner: ownerId,
      customer: customerId,
      quantity,
      totalPrice,
      message,
      date,
      phoneNumber,
    });

    await newOrder.save();

    // Reduce product stock immediately (optional: only after payment if you want)
    product.availableQuantity -= quantity;
    if (product.availableQuantity <= 0) product.isActive = false;
    await product.save();

    res.status(201).json({
      message: "Order placed successfully. Awaiting owner approval.",
      order: newOrder,
    });
  } catch (error) {
    console.error("❌ placeOrder error:", error);
    res.status(500).json({ message: "Server error.", error: error.message });
  }
};

/** =============== OWNER ACCEPTS OR REJECTS AN ORDER =============== */
export const updateOrderStatus = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { status, estimatedTime } = req.body; // estimatedTime: time needed to bake

    const order = await Order.findById(orderId).populate("customer").populate("product");
    if (!order) return res.status(404).json({ message: "Order not found." });

    // Only owner can update
    if (String(order.owner) !== String(req.user._id)) {
      return res.status(403).json({ message: "Not authorized to update this order." });
    }

    // Owner updates order status
    order.status = status;
    if (estimatedTime) order.estimatedTime = estimatedTime; // e.g. "2 hours"
    await order.save();

    // Notify customer (later: send email, socket.io, or push)
    res.json({
      message: `Order ${status === "in-progress" ? "accepted" : "rejected"} successfully.`,
      order,
    });
  } catch (error) {
    console.error("❌ updateOrderStatus error:", error);
    res.status(500).json({ message: "Server error.", error: error.message });
  }
};