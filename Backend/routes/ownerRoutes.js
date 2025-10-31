

import express from "express";
import upload from "../middlewares/upload.js";
import { protect } from "../middlewares/auth.js";
import {  addProduct, reduceStockOnOrder, updateOwnerAdditionalInfo, updateProduct } from "../controllers/ownerController.js";

const router = express.Router();

// Update additional info (after registration)
router.post(
  "/additional-info",
  protect,
  upload.fields([
    { name: "companyImage", maxCount: 1 },
    { name: "tradingLicense", maxCount: 1 },
  ]),
  updateOwnerAdditionalInfo
);
router.post("/add",protect, addProduct);
router.put("/update/:productId",protect, updateProduct);
router.post("/reduce-stock", reduceStockOnOrder);// Reduce stock when order placed by customer


export default router;
