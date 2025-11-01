
import express from "express";
import { placeOrder, updateOrderStatus } from "../controllers/orderController.js";
import { protect } from "../middlewares/auth.js";


const router = express.Router();

router.post("/place", protect, placeOrder);
router.put("/:orderId/status", protect, updateOrderStatus);



export default router;
