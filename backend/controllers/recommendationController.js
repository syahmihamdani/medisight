import { getLatestMetricByUser } from "../models/metricModel.js";
import { buildRecommendations } from "../services/recommendationService.js";

export async function handleGetRecommendations(req, res) {
  try {
    const userId = req.user.user_id;
    const metric =
      req.body?.metric ?? (await getLatestMetricByUser(userId));

    if (!metric) {
      return res
        .status(404)
        .json({ message: "No health metrics found for recommendations" });
    }

    const payload = buildRecommendations(metric);
    res.json(payload);
  } catch (error) {
    console.error("Failed to build recommendations", error);
    res.status(500).json({ message: "Failed to build recommendations" });
  }
}

