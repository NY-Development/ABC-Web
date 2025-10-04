import express from "express";
import upload from "../middlewares/upload.js";
import { createOwner, updateOwner } from "../controllers/ownerController.js";
import { protect } from "../middlewares/auth.js";

const router = express.Router();


router.post("/", protect, upload.fields([{ name: "companyImage", maxCount: 1 }, { name: "tradingLicense", maxCount: 1 }]), createOwner);
router.put("/:id", protect, upload.fields([{ name: "companyImage", maxCount: 1 }, { name: "tradingLicense", maxCount: 1 }]), updateOwner);



export default router;