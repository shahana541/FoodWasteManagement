import express from "express";
import {
  createFood,
  getAvailableFood,
  updateFoodStatus,
} from "../controllers/foodController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, createFood); // Restaurant creates food
router.get("/", getAvailableFood); // NGO can view available food
router.put("/:id", protect, updateFoodStatus); // Update food status

export default router;
