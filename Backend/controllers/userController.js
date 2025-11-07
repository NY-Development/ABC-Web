import User from "../models/Users.js";
import Order from "../models/Order.js";
import Cart from "../models/Cart.js";
import Review from "../models/Review.js";
import Owner from "../models/Owner.js";
import Product from "../models/Product.js";

export const deleteCustomerAccount = async (req, res) => {
  try {
    const userId = req.user.id; // assuming authenticated user
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.role !== "customer") {
      return res
        .status(403)
        .json({ message: "Only customers can delete their account" });
    }

    // Check if the user has any active or in-progress orders
    const activeOrders = await Order.find({
      customer: userId,
      status: { $in: ["pending", "in-progress"] },
    });

    if (activeOrders.length > 0) {
      return res.status(400).json({
        message:
          "You cannot delete your account while you have active or in-progress orders.",
      });
    }

    // Delete related data
    await Promise.all([
      Cart.deleteMany({ customer: userId }),
      Review.deleteMany({ customer: userId }),
      Order.deleteMany({ customer: userId }), // delete completed/cancelled ones
    ]);

    // If customer owns any products (in rare case), optionally delete those too
    await Product.deleteMany({ owner: userId });

    // Delete the user itself
    await User.findByIdAndDelete(userId);

    res.status(200).json({
      success: true,
      message: "Your account and related data have been deleted successfully.",
    });
  } catch (error) {
    console.error("Error deleting customer account:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
