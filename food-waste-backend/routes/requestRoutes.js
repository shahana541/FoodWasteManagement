import express from "express";
import {
  approveRequest,
  createRequest,
  getNGORequests,
  markCollected,
} from "../controllers/requestController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, createRequest); // NGO requests food
router.get("/", protect, getNGORequests); // NGO sees own requests
router.put("/:id/approve", protect, approveRequest); // Restaurant approves
router.put("/:id/collect", protect, markCollected); // NGO marks collected

export default router;
