import User from "../models/User.js";
import Owner from "../models/Owner.js";
import Product from "../models/Product.js";
import Order from "../models/Order.js";
import Cart from "../models/Cart.js";
import Review from "../models/Review.js";

// Get all users (admin only)
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password -__v"); 
    // exclude password & version key for safety
    res.status(200).json(users);
  } catch (err) {
    console.error("getAllUsers error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Get all owners (includes User + Owner fields)
export const getAllOwners = async (req, res) => {
  try {
    const owners = await Owner.find().select("-password -__v"); 
    // exclude sensitive fields like password
    res.status(200).json(owners);
  } catch (err) {
    console.error("getAllOwners error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Get single owner by ID
export const getOwnerById = async (req, res) => {
  try {
    const owner = await Owner.findById(req.params.id).select("-password -__v");
    if (!owner) return res.status(404).json({ message: "Owner not found" });

    res.status(200).json(owner);
  } catch (err) {
    console.error("getOwnerById error:", err);
    res.status(500).json({ message: "Server error" });
  }
};


// Delete user and all related data
export const deleteUserAndRelatedData = async (req, res) => {
  const { userId } = req.params;

  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const user = await User.findById(userId).session(session);
    if (!user) return res.status(404).json({ message: "User not found" });

    // 1️⃣ If user is an owner, delete related Owner info
    if (user.role === "owner") {
      await Owner.deleteOne({ user: user._id }).session(session);

      // Delete all products by this owner
      const products = await Product.find({ owner: user._id }).session(session);
      const productIds = products.map((p) => p._id);

      await Product.deleteMany({ owner: user._id }).session(session);

      // Delete all orders related to these products
      await Order.deleteMany({ product: { $in: productIds } }).session(session);

      // Delete reviews for these products
      await Review.deleteMany({ product: { $in: productIds } }).session(session);
    }

    // 2️⃣ If user is a customer, delete orders, carts, and reviews
    if (user.role === "customer") {
      await Order.deleteMany({ customer: user._id }).session(session);
      await Cart.deleteMany({ customer: user._id }).session(session);
      await Review.deleteMany({ customer: user._id }).session(session);
    }

    // 3️⃣ Delete reviews where the user is the owner
    await Review.deleteMany({ owner: user._id }).session(session);

    // 4️⃣ Finally, delete the user
    await User.deleteOne({ _id: user._id }).session(session);

    await session.commitTransaction();
    session.endSession();

    res.status(200).json({ message: "User and all related data deleted successfully" });
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};


export const deleteAllUsersAndRelatedData = async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    // Get all users
    const users = await User.find().session(session);

    for (const user of users) {
      // 1️⃣ Delete owner-specific data
      if (user.role === "owner") {
        await Owner.deleteOne({ user: user._id }).session(session);

        const products = await Product.find({ owner: user._id }).session(session);
        const productIds = products.map((p) => p._id);

        await Product.deleteMany({ owner: user._id }).session(session);
        await Order.deleteMany({ product: { $in: productIds } }).session(session);
        await Review.deleteMany({ product: { $in: productIds } }).session(session);
      }

      // 2️⃣ Delete customer-specific data
      if (user.role === "customer") {
        await Order.deleteMany({ customer: user._id }).session(session);
        await Cart.deleteMany({ customer: user._id }).session(session);
        await Review.deleteMany({ customer: user._id }).session(session);
      }

      // 3️⃣ Delete reviews where the user is owner
      await Review.deleteMany({ owner: user._id }).session(session);

      // 4️⃣ Delete the user
      await User.deleteOne({ _id: user._id }).session(session);
    }

    await session.commitTransaction();
    session.endSession();

    res.status(200).json({ message: "All users and their related data deleted successfully" });
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Verify owner's company license
export const verifyCompany = async (req, res) => {
  try {
    const { ownerId } = req.params;
    const updated = await Owner.findByIdAndUpdate(
      ownerId,
      { companyVerified: true },
      { new: true }
    );
    if (!updated) return res.status(404).json({ message: "Owner not found" });

    res.status(200).json({ message: "Company verified successfully", owner: updated });
  } catch (error) {
    console.error("verifyCompany error:", error);
    res.status(500).json({ message: "Server error during verification" });
  }
};


/** =============== ADMIN: GET ALL PAYMENTS =============== */
export const getAllPaymentsForAdmin = async (req, res) => {
  try {
    const role = req.user.role;

    if (role !== "admin") {
      return res.status(403).json({ message: "Only admins can view all payments." });
    }

    // Find all paid orders
    const paidOrders = await Order.find({ "payment.isPaid": true })
      .populate("customer", "name email phone")
      .populate("owner", "name email phone")
      .populate("product", "name price image")
      .sort({ "payment.paidAt": -1 });

    if (paidOrders.length === 0) {
      return res.status(200).json({ message: "No payments found.", payments: [] });
    }

    // Format structured payment data
    const payments = paidOrders.map((order) => ({
      orderId: order._id,
      productName: order.product?.name,
      productImage: order.product?.image,
      quantity: order.quantity,
      totalPrice: order.totalPrice,
      customerName: order.customer?.name,
      customerEmail: order.customer?.email,
      customerPhone: order.customer?.phone,
      ownerName: order.owner?.name,
      ownerEmail: order.owner?.email,
      ownerPhone: order.owner?.phone,
      paymentScreenshot: order.payment?.screenshotUrl,
      paidAt: order.payment?.paidAt,
      orderStatus: order.status,
    }));

    res.status(200).json({
      message: "✅ All payments retrieved successfully.",
      count: payments.length,
      payments,
    });
  } catch (error) {
    console.error("❌ getAllPaymentsForAdmin error:", error);
    res.status(500).json({ message: "Server error.", error: error.message });
  }
};