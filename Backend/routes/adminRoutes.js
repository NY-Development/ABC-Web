import express from "express";
import { deleteAllUsersAndRelatedData, deleteUserAndRelatedData, getAdminDashboardStats, getAllOwners, getAllPaymentsForAdmin, getAllUsers, getOwnerById, getUserAndRelatedData, verifyCompany } from "../controllers/adminController.js";
import { protect, adminOnly} from "../middlewares/auth.js";


const router = express.Router();

// All routes below are protected & admin-only
router.use(protect, adminOnly);

router.get("/dashboard",  getAdminDashboardStats);
router.get("/",  getAllUsers);
router.get("/owners",  getAllOwners);
router.get("/owners/:id",  getOwnerById);
router.get("/:userId/details", getUserAndRelatedData);
router.delete("/users/:userId", deleteUserAndRelatedData);
router.delete("/users", deleteAllUsersAndRelatedData);
router.put('/verify/:ownerId', verifyCompany);
router.get("/all-payments", protect, getAllPaymentsForAdmin);


export default router;