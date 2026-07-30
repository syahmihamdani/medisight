import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import userRoutes from "./routes/userRoutes.js";
import metricsRoutes from "./routes/metricRoutes.js";
import groupRoutes from "./routes/groupRoutes.js";
import recommendationRoutes from "./routes/recommendationRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";
import { verifyToken } from "./middleware/authMiddleware.js";

import { PORT } from "./config/env.js";
const app = express();
const allowedOrigins = "https://medisight.vercel.app";

app.use(
  cors({
    origin: "*",
  }),
);
app.use(express.json({ limit: "1mb" }));

import pool from "./db/db.js";

// Auto-migrate numeric columns in health_metrics if needed
pool.query(`
  ALTER TABLE health_metrics ALTER COLUMN height_cm TYPE NUMERIC(8,2);
  ALTER TABLE health_metrics ALTER COLUMN weight_kg TYPE NUMERIC(8,2);
  ALTER TABLE health_metrics ALTER COLUMN bmi TYPE NUMERIC(8,2);
  ALTER TABLE health_metrics ALTER COLUMN bmr TYPE NUMERIC(8,2);
  ALTER TABLE health_metrics ALTER COLUMN tee TYPE NUMERIC(8,2);
`).catch((err) => console.log("DB migration note:", err.message));

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/users", userRoutes);
app.use("/api/metrics", verifyToken, metricsRoutes);
app.use("/api/groups", verifyToken, groupRoutes);
app.use("/api/recommendations", verifyToken, recommendationRoutes);
app.use("/api/ai", verifyToken, aiRoutes);

if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => console.log(`Ready on port ${PORT}`));
}

export default app;
