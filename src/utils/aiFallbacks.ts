import { LecturerGroupSummary } from "../lib/api";

const defaultTips = [
  "Prioritize consistent sleep and hydration to support metabolism.",
  "Aim for balanced meals that combine lean protein, colorful vegetables, and whole grains.",
  "Log daily activity to identify patterns and celebrate improvements.",
];

export function buildUserFallbackAdvice(question?: string) {
  const trimmedQuestion = question?.trim();
  const intro = trimmedQuestion
    ? `I couldn't reach the AI service to answer "${trimmedQuestion}".`
    : "I couldn't reach the AI service right now.";

  return [
    `${intro} Here's a reliable checklist you can follow in the meantime:`,
    "",
    "1. Review your latest BMI, BMR, and TEE values in the dashboard.",
    "2. Compare your daily calorie intake with the recommended TEE range.",
    "3. Plan 150 minutes of moderate exercise or 75 minutes of vigorous activity per week.",
    "4. Record meals and sleep in the tracker to spot trends.",
    "",
    "When you're back online, try asking the AI again for a tailored suggestion.",
  ].join("\n");
}

export function buildGroupFallbackAnalysis(group?: LecturerGroupSummary) {
  if (!group) {
    return [
      "AI analysis is currently unavailable.",
      "",
      "Quick actions you can take:",
      "- Export the latest metrics CSV and review average BMI manually.",
      "- Identify groups with the highest BMI spread for targeted coaching.",
      "- Encourage students to refresh their health logs to improve data quality.",
    ].join("\n");
  }

  const studentsInfo =
    typeof group.students === "number"
      ? `${group.students} active participant${group.students === 1 ? "" : "s"}`
      : "an active cohort";

  const avgBmiInfo =
    typeof group.avgBmi === "number"
      ? `Average BMI: ${group.avgBmi.toFixed(1)}`
      : "Average BMI pending more data";

  return [
    `AI analysis for "${group.name}" is temporarily unavailable.`,
    "",
    `Group snapshot: ${studentsInfo}. ${avgBmiInfo}.`,
    "Recommended manual checks:",
    "1. Review BMI distribution in the lecturer dashboard charts.",
    "2. Identify outliers (BMI < 18.5 or > 27.5) and plan follow-up conversations.",
    "3. Encourage additional measurements to strengthen future AI summaries.",
  ].join("\n");
}

export function buildGenericGuidance() {
  return [
    "AI-powered insights are offline. Here's a safe checklist:",
    ...defaultTips.map((tip, idx) => `${idx + 1}. ${tip}`),
  ].join("\n");
}


