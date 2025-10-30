// routes/order.js
import express from "express";
import { createOrder, getOrderStatus } from "../controllers/orderController.js";

const router = express.Router();

// POST /api/orders
router.post("/", createOrder);
router.get("/:id/status", getOrderStatus); // frontend checks order status

export default router;
