// controllers/bakeryController.js
import Owner from "../models/Owner.js";
import Product from "../models/Product.js";

export const getAllBakeries = async (req, res) => {
  try {
    const bakeries = await Owner.find(
      {},
      "companyName companyImage location address"
    );

    res.status(200).json({
      success: true,
      count: bakeries.length,
      bakeries,
    });
  } catch (err) {
    console.error("getAllBakeries error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

export const getBakeryWithProducts = async (req, res) => {
  try {
    const { id } = req.params; // bakery id from URL

    // 1. Find the bakery by ID (only public info)
    const bakery = await Owner.findById(
      id,
      "companyName companyImage location address"
    );
    if (!bakery) {
      return res
        .status(404)
        .json({ success: false, message: "Bakery not found" });
    }

    // 2. Find products linked to that bakery
    const products = await Product.find({ ownerId: id });

    res.status(200).json({
      success: true,
      bakery,
      products,
    });
  } catch (err) {
    console.error("getBakeryWithProducts error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
