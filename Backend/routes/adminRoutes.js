import express from "express";
import { getAllUsers } from "../controllers/adminController.js";
import { protect, adminOnly} from "../middlewares/auth.js";


const router = express.Router();

// All routes below are protected & admin-only
router.use(protect, adminOnly);


router.get("/",  getAllUsers);

export default router;