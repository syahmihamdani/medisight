import express from "express";
import {
  handleUserHealthQuestion,
  handleLecturerGroupAnalysis,
} from "../controllers/aiController.js";
import { requireRole } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/health-question", handleUserHealthQuestion);
router.post("/group-analysis", requireRole("lecturer"), handleLecturerGroupAnalysis);

export default router;

