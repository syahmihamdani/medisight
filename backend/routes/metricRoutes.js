import express from "express";
import {
  handleCreateMetric,
  handleGetLatestMetric,
  handleGetMetrics,
} from "../controllers/metricController.js";

const router = express.Router();

router.get("/", handleGetMetrics);
router.get("/latest", handleGetLatestMetric);
router.post("/", handleCreateMetric);

export default router;

