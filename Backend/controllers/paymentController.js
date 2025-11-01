import Order from "../models/Order.js";
import ImageKit from "imagekit";

const imagekit = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
  urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,
});

/** =============== CUSTOMER UPLOADS PAYMENT (with Image Upload) =============== */
export const uploadPaymentScreenshot = async (req, res) => {
  try {
    const { orderId } = req.params;
    const file = req.file;

    if (!file) {
      return res.status(400).json({ message: "Please upload a screenshot." });
    }

    const order = await Order.findById(orderId);
    if (!order) return res.status(404).json({ message: "Order not found." });

    // Only customer can upload payment
    if (String(order.customer) !== String(req.user._id)) {
      return res.status(403).json({ message: "Not authorized." });
    }

    // Upload image to ImageKit
    const uploadResponse = await imagekit.upload({
      file: file.buffer, // file data from multer memoryStorage
      fileName: `payment_${orderId}_${Date.now()}.jpg`,
      folder: "/order-payments",
    });

    // Update order payment info
    order.payment = {
      screenshotUrl: uploadResponse.url,
      isPaid: true,
      paidAt: new Date(),
      confirmedByOwner: false,
    };
    order.status = "in-progress"; // update order status after payment
    await order.save();

    res.status(200).json({
      message: "✅ Payment screenshot uploaded successfully.",
      order,
    });
  } catch (error) {
    console.error("❌ uploadPaymentScreenshot error:", error);
    res.status(500).json({ message: "Server error.", error: error.message });
  }
};

