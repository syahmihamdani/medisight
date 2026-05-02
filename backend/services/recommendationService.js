const bmiRiskMap = {
  Underweight: { label: "Underweight", risk: "Medium" },
  Normal: { label: "Normal", risk: "Low" },
  Overweight: { label: "Overweight", risk: "Medium" },
  Obese: { label: "Obese", risk: "High" },
};

const suggestionLibrary = {
  Underweight: {
    activity: [
      "Incorporate light resistance training 2-3 times per week to build lean muscle.",
      "Prioritize low-impact cardio such as walking or cycling for 20 minutes daily.",
      "Schedule weekly check-ins to monitor gradual weight gain.",
      "Include balance exercises to support coordination as strength improves.",
    ],
    nutrition: [
      "Increase caloric intake with nutrient-dense foods like nuts, seeds, and dairy.",
      "Add healthy smoothies with protein powder, fruits, and nut butter between meals.",
      "Spread meals across 5-6 smaller servings to improve appetite.",
      "Pair carbohydrates with protein to sustain energy throughout the day.",
    ],
    lifestyle: [
      "Aim for 7-9 hours of sleep to optimize muscle recovery.",
      "Stay hydrated to support digestion and nutrient absorption.",
      "Track weight weekly to ensure steady progress.",
      "Consult a registered dietitian for a tailored meal plan.",
    ],
  },
  Normal: {
    activity: [
      "Maintain 150 minutes of moderate exercise or 75 minutes of vigorous exercise weekly.",
      "Include two strength-training sessions to preserve lean muscle mass.",
      "Add flexibility or mobility workouts at least once per week.",
      "Use wearable trackers to keep daily steps above 8,000.",
    ],
    nutrition: [
      "Continue balanced meals with a focus on whole foods.",
      "Prioritize lean proteins, colorful vegetables, and whole grains.",
      "Monitor portion sizes to maintain current weight.",
      "Limit added sugars and highly processed snacks.",
    ],
    lifestyle: [
      "Schedule routine health screenings each semester.",
      "Practice stress management (deep breathing, mindfulness, journaling).",
      "Keep a hydration goal of 2–3 liters per day.",
      "Maintain consistent sleep and study routines.",
    ],
  },
  Overweight: {
    activity: [
      "Start with 30–45 minutes of brisk walking or cycling 5 days weekly.",
      "Add interval training once you build base endurance.",
      "Incorporate resistance training twice weekly to preserve muscle mass.",
      "Break long sitting periods with 5-minute movement snacks every hour.",
    ],
    nutrition: [
      "Create a modest calorie deficit of ~500 kcal/day.",
      "Fill half your plate with vegetables at lunch and dinner.",
      "Swap sugary beverages for water or unsweetened tea.",
      "Plan meals ahead to limit impulsive snacking.",
    ],
    lifestyle: [
      "Aim for 7+ hours of sleep to regulate appetite hormones.",
      "Track weekly progress to celebrate non-scale victories.",
      "Use accountability partners or campus wellness groups.",
      "Schedule regular breaks to reduce stress-driven eating.",
    ],
  },
  Obese: {
    activity: [
      "Begin with low-impact cardio (elliptical, swimming) 4 times per week.",
      "Gradually add light strength training focusing on major muscle groups.",
      "Incorporate daily stretching to enhance mobility.",
      "Consider supervised exercise programs for additional support.",
    ],
    nutrition: [
      "Consult healthcare providers before major diet changes.",
      "Adopt a nutrient-dense diet rich in fiber and lean protein.",
      "Limit refined carbohydrates and high-sodium foods.",
      "Track meals using an app to maintain awareness.",
    ],
    lifestyle: [
      "Schedule regular medical check-ins to monitor vitals.",
      "Implement stress-reduction practices like yoga or counseling.",
      "Set realistic monthly goals focusing on habits, not just weight.",
      "Seek campus or community support groups for accountability.",
    ],
  },
};

export function buildRecommendations(metric) {
  if (!metric) {
    return null;
  }

  const status =
    bmiRiskMap[metric.bmi_category] ?? bmiRiskMap.Normal;
  const library =
    suggestionLibrary[metric.bmi_category] ??
    suggestionLibrary.Normal;

  // Calculate PAL
  const pal = metric.tee / metric.bmr;

  // Clone recommendations to avoid mutating library
  const recommendations = [
    {
      key: "activity",
      title: "Physical Activity",
      suggestions: [...library.activity],
    },
    {
      key: "nutrition",
      title: "Nutrition & Diet",
      suggestions: [...library.nutrition],
    },
    {
      key: "lifestyle",
      title: "Lifestyle Adjustments",
      suggestions: [...library.lifestyle],
    },
  ];

  // Inject PAL-specific advice
  if (pal < 1.4) {
    recommendations[0].suggestions.push("Focus on increasing non-exercise activity (NEAT) by standing or walking during calls.");
    recommendations[2].suggestions.push("Set a 'movement alarm' every 60 minutes to break long sedentary periods.");
  } else if (pal >= 1.7) {
    recommendations[0].suggestions.push("Monitor for signs of overtraining and prioritize active recovery days.");
    recommendations[1].suggestions.push("Ensure adequate electrolyte and carbohydrate intake to fuel high-intensity sessions.");
  }

  // Inject BMI-specific activity tweaks
  if (metric.bmi_category === "Obese" || metric.bmi_category === "Overweight") {
    recommendations[0].suggestions.unshift("Prioritize joint-friendly activities like swimming or stationary cycling.");
  }

  return {
    status: {
      bmi: metric.bmi,
      category: status.label,
      riskLevel: status.risk,
      tee: metric.tee,
      bmr: metric.bmr,
    },
    recommendations,
  };
}

