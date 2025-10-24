// import express from "express";
// import upload from "../middlewares/upload.js";
// import { createOwner, updateOwner, updateOwnerAdditionalInfo } from "../controllers/ownerController.js";
// import { protect } from "../middlewares/auth.js";

// const router = express.Router();

// router.post("/", protect, upload.fields([{ name: "companyImage", maxCount: 1 }, { name: "tradingLicense", maxCount: 1 }]), createOwner);
// router.put("/:id", protect, upload.fields([{ name: "companyImage", maxCount: 1 }, { name: "tradingLicense", maxCount: 1 }]), updateOwner);
// // POST /api/owner/additional-info
// router.post(
//   "/additional-info",
//   protect,
//   upload.fields([
//     { name: "companyImage", maxCount: 1 },
//     { name: "tradingLicense", maxCount: 1 },
//   ]),
//   updateOwnerAdditionalInfo
// );

// export default router;

import express from "express";
import upload from "../middlewares/upload.js";
import { protect } from "../middlewares/auth.js";
import {
  createOwner,
  updateOwner,
  updateOwnerAdditionalInfo,
  getAllBakeries,
} from "../controllers/ownerController.js";

const router = express.Router();

// Create new owner
router.post(
  "/",
  protect,
  upload.fields([
    { name: "companyImage", maxCount: 1 },
    { name: "tradingLicense", maxCount: 1 },
  ]),
  createOwner
);

// Update owner info
router.put(
  "/:id",
  protect,
  upload.fields([
    { name: "companyImage", maxCount: 1 },
    { name: "tradingLicense", maxCount: 1 },
  ]),
  updateOwner
);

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

// Public route for customers to view bakeries
router.get("/", getAllBakeries);

export default router;
