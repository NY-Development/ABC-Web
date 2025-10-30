{/*import Payment from "../models/Payment.js";
import Order from "../models/Order.js";
import Product from "../models/Product.js";
import Owner from "../models/Owner.js";
import { uploadToImageKit } from "../configs/imageKit.js";

// ================== Get Payment Info ==================
export const getPaymentInfo = async (req, res) => {
  try {
    const { orderId } = req.params;

    const order = await Order.findById(orderId);
    if (!order) return res.status(404).json({ message: "Order not found" });

    const product = await Product.findById(order.productId);
    const owner = await Owner.findById(order.ownerId);

    res.status(200).json({
      success: true,
      price: product.price,
      bakeryName: owner.companyName,
      accountNumber: owner.accountNumber, // must exist in Owner model
    });
  } catch (error) {
    console.error("getPaymentInfo error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// ================== Submit Payment Proof ==================
export const submitPayment = async (req, res) => {
  try {
    const { orderId, ownerId, amount, accountNumber } = req.body;

    // ✅ Upload image to ImageKit
    if (!req.files?.paymentImage)
      return res.status(400).json({ message: "Payment screenshot required" });

    const imageUpload = await uploadToImageKit(req.files.paymentImage[0]);

    const payment = await Payment.create({
      orderId,
      ownerId,
      amount,
      accountNumber,
      paymentImage: imageUpload, // ImageKit URL
    });

    return res.status(201).json({
      success: true,
      message: "Payment uploaded successfully",
      payment,
    });
  } catch (error) {
    console.error("submitPayment error:", error);
    res.status(500).json({ message: "Server error" });
  }
};
*/}