import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import userRoutes from "./routes/userRoutes.js";
import metricsRoutes from "./routes/metricRoutes.js";
import groupRoutes from "./routes/groupRoutes.js";
import recommendationRoutes from "./routes/recommendationRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";
import { verifyToken } from "./middleware/authMiddleware.js";

dotenv.config();
const app = express();
const allowedOrigins = "https://medisight.vercel.app";

app.use(
  cors({
    origin: "*",
  }),
);
app.use(express.json({ limit: "1mb" }));

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/users", userRoutes);
app.use("/api/metrics", verifyToken, metricsRoutes);
app.use("/api/groups", verifyToken, groupRoutes);
app.use("/api/recommendations", verifyToken, recommendationRoutes);
app.use("/api/ai", verifyToken, aiRoutes);

if (process.env.NODE_ENV !== 'production') {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => console.log(`Ready on port ${PORT}`));
}

export default app;
