import express from "express";
import { handleGetRecommendations } from "../controllers/recommendationController.js";

const router = express.Router();

router.post("/", handleGetRecommendations);

export default router;

