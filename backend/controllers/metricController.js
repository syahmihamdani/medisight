import {
  createMetric,
  getLatestMetricByUser,
  getMetricsByUser,
} from "../models/metricModel.js";

const activityMultipliers = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  very_active: 1.9,
};

function getBmiCategory(bmi) {
  if (bmi < 18.5) return "Underweight";
  if (bmi < 25) return "Normal";
  if (bmi < 30) return "Overweight";
  return "Obese";
}

function calculateBmr({ gender, weightKg, heightCm, age }) {
  if (gender === "male") {
    return 10 * weightKg + 6.25 * heightCm - 5 * age + 5;
  }
  return 10 * weightKg + 6.25 * heightCm - 5 * age - 161;
}

function calculateTee({ bmr, activityLevel, activityCalories }) {
  const baseTee = bmr * 1.2; // Sedentary baseline
  if (activityCalories && activityCalories > 0) {
    return baseTee + activityCalories;
  }
  const multiplier =
    activityMultipliers[activityLevel] ?? activityMultipliers.moderate;
  return bmr * multiplier;
}

export async function handleCreateMetric(req, res) {
  try {
    const userId = req.user.user_id;
    const {
      age,
      gender,
      heightCm,
      weightKg,
      activityLevel,
      activityLogs = [],
      activityCalories,
    } = req.body;

    if (
      !age ||
      !gender ||
      !heightCm ||
      !weightKg ||
      !activityLevel
    ) {
      return res
        .status(400)
        .json({ message: "Missing required metric fields" });
    }

    const heightInMeters = Number(heightCm) / 100;
    const bmi = Number(weightKg) / (heightInMeters * heightInMeters);
    const bmiCategory = getBmiCategory(bmi);
    const bmr = calculateBmr({
      gender,
      weightKg: Number(weightKg),
      heightCm: Number(heightCm),
      age: Number(age),
    });
    const tee = calculateTee({
      bmr,
      activityLevel,
      activityCalories: activityCalories
        ? Number(activityCalories)
        : undefined,
    });

    const metric = await createMetric({
      userId,
      age: Number(age),
      gender,
      heightCm: Number(heightCm),
      weightKg: Number(weightKg),
      bmi: Number(bmi.toFixed(1)),
      bmiCategory,
      bmr: Math.round(bmr),
      tee: Math.round(tee),
      activityLevel,
      activityCalories: activityCalories
        ? Math.round(activityCalories)
        : null,
      activityLogs,
    });

    res.status(201).json({ metric });
  } catch (error) {
    console.error("Failed to create metric", error);
    res.status(500).json({ message: "Failed to create metric" });
  }
}

export async function handleGetMetrics(req, res) {
  try {
    const userId = req.user.user_id;
    const { limit } = req.query;
    const metrics = await getMetricsByUser(userId, {
      limit: limit ? Number(limit) : undefined,
    });
    res.json({ metrics });
  } catch (error) {
    console.error("Failed to fetch metrics", error);
    res.status(500).json({ message: "Failed to fetch metrics" });
  }
}

export async function handleGetLatestMetric(req, res) {
  try {
    const userId = req.user.user_id;
    const metric = await getLatestMetricByUser(userId);
    if (!metric) {
      return res.status(404).json({ message: "No metrics found" });
    }
    res.json({ metric });
  } catch (error) {
    console.error("Failed to fetch latest metric", error);
    res.status(500).json({ message: "Failed to fetch latest metric" });
  }
}

