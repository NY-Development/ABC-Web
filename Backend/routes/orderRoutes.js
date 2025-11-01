
import express from "express";
import { placeOrder } from "../controllers/orderController.js";
import { protect } from "../middlewares/auth.js";


const router = express.Router();

router.post("/place", protect, placeOrder);



export default router;
