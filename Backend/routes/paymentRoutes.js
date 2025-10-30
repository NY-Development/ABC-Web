{/*import express from "express";
import {
  getPaymentInfo,
  submitPayment,
} from "../controllers/paymentController.js";
import { protect } from "../middlewares/auth.js";
import multer from "multer";

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

router.get("/:orderId", protect, getPaymentInfo);
router.post(
  "/",
  protect,
  upload.fields([{ name: "paymentImage", maxCount: 1 }]),
  submitPayment
);

export default router; */}
