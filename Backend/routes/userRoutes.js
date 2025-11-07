import express from "express";
import { deleteCustomerAccount } from "../controllers/userController.js";
import { protect } from "../middlewares/auth.js";

const router = express.Router();


router.delete("/delete-account-customer", protect, deleteCustomerAccount);

export default router;
