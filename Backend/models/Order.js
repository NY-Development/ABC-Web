import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    quantity: { type: Number, required: true },
    totalPrice: { type: Number, required: true },
    status: {
      type: String,
      enum: ["pending", "in-progress", "delivered", "cancelled"],
      default: "pending",
    },
    estimatedCompletionTime: {
      type: Date, // owner sets this when accepting order
    },
    customerAgreementTime: {
      type: Date, // when customer agrees to owner's estimate
    },
    pickupLocation: { type: String },
    mapUrl: { type: String }, // optional Google Maps link
    readyAt: { type: Date },

  },
  { timestamps: true }
);

const Order = mongoose.model("Order", orderSchema);
export default Order;
