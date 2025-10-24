import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    product_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },
    owner_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "confirmed", "in_progress", "completed", "cancelled"],
      default: "pending",
    },
    pre_payment: {
      type: String,
      required: true,
      min: 0,
    },
    final_payment: {
      type: String,
      required: false,
      min: 0,
    },
  },
  {
    timestamps: true, // adds createdAt & updatedAt fields
  }
);

const Order = mongoose.model("Order", orderSchema);

export default Order;
