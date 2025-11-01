
import express from "express";
import { confirmAgreement, markAsReady, placeOrder, updateOrderStatus } from "../controllers/orderController.js";
import { protect } from "../middlewares/auth.js";


const router = express.Router();

router.post("/place", protect, placeOrder);
router.put("/:orderId/status", protect, updateOrderStatus);
router.put("/:orderId/confirm", protect, confirmAgreement); //by customer
router.put("/:orderId/ready", protect, markAsReady); //by owner



export default router;
