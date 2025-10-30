

import express from "express";
import upload from "../middlewares/upload.js";
import { protect } from "../middlewares/auth.js";
import {  addProduct, updateOwnerAdditionalInfo } from "../controllers/ownerController.js";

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

export default router;
