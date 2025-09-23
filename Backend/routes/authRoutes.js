import express from "express";
import {
  register,
  verifyOtp,
  resendOtp,
  requestPasswordReset,
  resetPassword,
  login,
  profile,
} from "../controllers/authController.js";
import { protect } from "../middelwares/auth.js";

const router = express.Router();

router.post("/register", register);
router.post("/verify-otp", verifyOtp);
router.post("/resend-otp", resendOtp);
router.post("/request-password-reset", requestPasswordReset);
router.post("/reset-password", resetPassword);
router.post("/login", login);
router.get("/profile", protect, profile);

export default router;
