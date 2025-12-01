import express from "express";
import { getAllRequests, getSummary } from "../controllers/adminController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/summary", protect, getSummary);
router.get("/requests", protect, getAllRequests);

export default router;
