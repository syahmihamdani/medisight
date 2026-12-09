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
const allowedOrigins = [
  "https://medisight.vercel.app",
  "https://physimetric.app",
  "https://www.physimetric.app",
  "http://localhost:5173",
  "capacitor://localhost",
];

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

// Auto-migrate email verification columns
pool.query(`
  ALTER TABLE users ADD COLUMN IF NOT EXISTS is_verified BOOLEAN DEFAULT false;
  ALTER TABLE users ADD COLUMN IF NOT EXISTS verification_otp VARCHAR(6);
  ALTER TABLE users ADD COLUMN IF NOT EXISTS otp_expires_at TIMESTAMPTZ;
  UPDATE users SET is_verified = true WHERE is_verified IS NULL;
`).catch((err) => console.log("DB verification migration note:", err.message));

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/users", userRoutes);
app.use("/api/metrics", verifyToken, metricsRoutes);
app.use("/api/groups", verifyToken, groupRoutes);
app.use("/api/recommendations", verifyToken, recommendationRoutes);
app.use("/api/ai", verifyToken, aiRoutes);

if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, "0.0.0.0", () => console.log(`Ready on port ${PORT} (0.0.0.0)`));
}

export default app;

