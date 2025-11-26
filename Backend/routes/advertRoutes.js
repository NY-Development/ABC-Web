import express from "express";
import upload from "../middlewares/upload.js";
import { protect } from "../middlewares/auth.js";

import {
  requestAdvertise,
  getActiveAds
} from "../controllers/advertController.js";

const router = express.Router();

// OWNER: Request advertisement
router.post(
  "/request",
  protect,
  upload.single("paymentScreenshot"),
  requestAdvertise
);

// PUBLIC: fetch active ads for homepage
router.get("/active", getActiveAds);

export default router;
