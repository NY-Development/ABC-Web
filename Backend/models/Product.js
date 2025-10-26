// models/productModel.js
import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  ownerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Owner",
    required: true,
  },
  name: { type: String, required: true },
  image: { type: String },
  price: { type: Number, required: true },
  description: { type: String },
  category: { type: String, default: "Cake" },
});

export default mongoose.model("Product", productSchema);
