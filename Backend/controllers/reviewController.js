import Review from "../models/Review.js";
import User from "../models/Users.js";
import Order from "../models/Order.js";

/** =============== ADD REVIEW =============== */
export const addReview = async (req, res) => {
  try {
    const { ownerId, productId, rating, comment } = req.body;
    const customerId = req.user._id;

    // Validate rating
    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ message: "Rating must be between 1 and 5." });
    }

    // Check if the customer's account is verified
    const customer = await User.findById(customerId);
    if (!customer || !customer.isAccountVerified) {
      return res
        .status(403)
        .json({ message: "You must verify your account before submitting a review." });
    }

    // Optional: Ensure the owner exists
    const ownerExists = await User.findById(ownerId);
    if (!ownerExists || ownerExists.role !== "owner") {
      return res.status(404).json({ message: "Owner not found." });
    }

    // Create review
    const newReview = new Review({
      customer: customerId,
      owner: ownerId,
      product: productId || null,
      rating,
      comment,
    });

    await newReview.save();

    res.status(201).json({
      message: "Review added successfully.",
      review: newReview,
    });
  } catch (error) {
    console.error("❌ addReview error:", error);
    res.status(500).json({ message: "Server error.", error: error.message });
  }
};
