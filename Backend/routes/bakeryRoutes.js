// routes/bakery.js
import express from "express";
import {
  getAllBakeries,
  getBakeryWithProducts,
} from "../controllers/bakeryController.js";

const router = express.Router();

// Get all bakeries (for customer list)
router.get("/", getAllBakeries);

// Get a single bakery with its products
router.get("/:id", getBakeryWithProducts);

export default router;
