import express from "express";
import passport from "passport";
import "../configs/passport.js"; // make sure strategy is loaded
import {
  register,
  verifyOtp,
  resendOtp,
  requestPasswordReset,
  resetPassword,
  login,
  profile,
  logout,
} from "../controllers/authController.js";
import { protect } from "../middlewares/auth.js";

const router = express.Router();

router.post("/register", register);
router.post("/verify-otp", verifyOtp);
router.post("/resend-otp", resendOtp);
router.post("/request-password-reset", requestPasswordReset);
router.post("/reset-password", resetPassword);
router.post("/login", login);
router.get("/profile", protect, profile);
router.post("/logout", logout)

// Start Google OAuth login
router.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

// Callback route after Google auth
router.get(
  "/google/callback",
  passport.authenticate("google", { session: false }),
  (req, res) => {
    // Send JWT + user back to client
    res.json({
      message: "Google login successful",
      token: req.user.token,
      user: req.user.user,
    });
  }
);

export default router;
