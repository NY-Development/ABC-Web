import express from "express";
import { getAllOwners, getAllUsers, getOwnerById, verifyCompany } from "../controllers/adminController.js";
import { protect, adminOnly} from "../middlewares/auth.js";


const router = express.Router();

// All routes below are protected & admin-only
router.use(protect, adminOnly);


router.get("/",  getAllUsers);
router.get("/owners",  getAllOwners);
router.get("/owners/:id",  getOwnerById);
router.put('/verify/:ownerId', verifyCompany);


export default router;