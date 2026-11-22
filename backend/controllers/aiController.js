import { GoogleGenerativeAI } from "@google/generative-ai";
import { getLatestMetricByUser, getMetricsByUser } from "../models/metricModel.js";
import { getGroupMembers, getGroupById } from "../models/groupModel.js";
import { getLatestMetricsForUsers } from "../models/metricModel.js";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const CANDIDATE_MODELS = [
  process.env.GEMINI_MODEL,
  "gemini-flash-lite-latest",
  "gemini-3.5-flash",
  "gemini-3.5-flash-lite",
  "gemini-flash-latest",
].filter(Boolean);

/**
 * Generate content with automatic model fallback to handle 503 high demand or retired models.
 */
async function generateContentWithFallback(prompt) {
  let lastError = null;

  for (const modelName of CANDIDATE_MODELS) {
    try {
      const model = genAI.getGenerativeModel({ model: modelName });
      const result = await model.generateContent(prompt);
      return result.response.text();
    } catch (err) {
      console.warn(`[Gemini] Model ${modelName} failed (${err.message}). Trying next fallback...`);
      lastError = err;
    }
  }

  throw lastError || new Error("All Gemini models failed to generate content.");
}

/**
 * Handle user health questions based on their calculated metrics
 */
export async function handleUserHealthQuestion(req, res) {
  try {
    const userId = req.user.user_id;
    const { question, conversation = [] } = req.body;

    if (!question || typeof question !== "string" || question.trim().length === 0) {
      return res.status(400).json({ message: "Question is required" });
    }

    // Get user's latest health metrics
    const latestMetric = await getLatestMetricByUser(userId);
    if (!latestMetric) {
      return res.status(404).json({ 
        message: "No health metrics found. Please calculate your health metrics first." 
      });
    }

    // Get user's metric history for context (last 5 records)
    const metricHistory = await getMetricsByUser(userId, { limit: 5 });

    // Format metrics for AI context
    const metricsContext = formatUserMetrics(latestMetric, metricHistory);

    // Build conversation context if available
    let conversationContext = "";
    if (Array.isArray(conversation) && conversation.length > 0) {
      const formatted = conversation
        .filter(
          (msg) =>
            msg &&
            typeof msg.content === "string" &&
            ["user", "assistant"].includes(msg.role),
        )
        .slice(-6)
        .map((msg) => {
          const speaker = msg.role === "assistant" ? "Assistant" : "User";
          return `${speaker}: ${msg.content.trim()}`;
        });
      if (formatted.length > 0) {
        conversationContext = `\nConversation History:\n${formatted.join("\n")}\n`;
      }
    }

    // Create prompt for health questions
    const systemPrompt = `You are a helpful health assistant for Physimetric, a health metrics tracking platform. 
You provide personalized health advice based on the user's calculated health metrics including BMI, BMR, TEE, and activity levels.

IMPORTANT GUIDELINES:
- Provide evidence-based, personalized advice based on the user's specific metrics
- Be encouraging and supportive, but always emphasize consulting healthcare professionals for medical concerns
- Focus on actionable recommendations related to nutrition, exercise, and lifestyle
- Explain health metrics in simple, understandable terms
- Do not provide medical diagnoses or replace professional medical advice
- If the question is unrelated to health, politely redirect to health-related topics

User's Current Health Metrics:
${metricsContext}

${conversationContext ? `${conversationContext}\n` : ""}
User's Question: ${question.trim()}

Please provide a helpful, personalized response based on the user's health metrics.`;

    const response = await generateContentWithFallback(systemPrompt);

    res.json({ 
      response,
      metricsUsed: {
        bmi: latestMetric.bmi,
        bmiCategory: latestMetric.bmi_category,
        bmr: latestMetric.bmr,
        tee: latestMetric.tee,
        activityLevel: latestMetric.activity_level,
      }
    });
  } catch (error) {
    console.error("Error in handleUserHealthQuestion:", error);
    const isOverloaded = error.message?.includes("503") || error.message?.includes("high demand") || error.message?.includes("429");
    const friendlyMessage = isOverloaded
      ? "Layanan asisten AI sedang mengalami lonjakan antrean dari Google. Silakan coba kirim kembali dalam beberapa saat."
      : error.message;
    res.status(500).json({ 
      error: "Failed to process health question",
      message: friendlyMessage 
    });
  }
}

/**
 * Handle lecturer group data analysis and summarization
 */
export async function handleLecturerGroupAnalysis(req, res) {
  try {
    const lecturerId = req.user.user_id;
    let { groupId, groupIds, analysisType = "summary", customPrompt } = req.body;

    // Support both single groupId and multiple groupIds
    const targetGroupIds = groupIds || (groupId ? [groupId] : []);

    if (targetGroupIds.length === 0) {
      return res.status(400).json({ message: "At least one Group ID is required" });
    }

    // Fetch and verify all groups
    const groups = await Promise.all(targetGroupIds.map(id => getGroupById(id)));
    const unauthorized = groups.some(g => !g || g.owner_id !== lecturerId);
    
    if (unauthorized) {
      return res.status(403).json({ message: "Not authorized to analyze one or more selected groups" });
    }

    // Aggregate members from all groups
    const groupMembersPromises = targetGroupIds.map(id => getGroupMembers(id));
    const membersByGroup = await Promise.all(groupMembersPromises);
    const allMembers = membersByGroup.flat();
    
    if (allMembers.length === 0) {
      return res.status(404).json({ message: "Selected groups have no members" });
    }

    // Remove duplicates if a user is in multiple groups (though schema usually prevents this)
    const uniqueMemberIds = [...new Set(allMembers.map(m => m.user_id))];
    const groupMetrics = await getLatestMetricsForUsers(uniqueMemberIds);

    if (groupMetrics.length === 0) {
      return res.status(404).json({ 
        message: "No health metrics found for members in selected groups" 
      });
    }

    // Format group data for AI analysis
    const groupNames = groups.map(g => g.name).join(", ");
    const groupDataContext = formatGroupData(allMembers, groupMetrics);

    // Create prompt based on analysis type
    let systemPrompt;
    const groupContextLabel = targetGroupIds.length > 1 ? `Multiple Groups (${groupNames})` : `Group: ${groupNames}`;
    
    if (customPrompt) {
      systemPrompt = `You are a research assistant helping a lecturer analyze health metrics data from ${groupContextLabel} for academic research purposes.

IMPORTANT: Do NOT use LaTeX formulas, mathematical notation (like $\\bar{x}$), or complex symbols. Use standard text (e.g., "average", "mean") and plain Markdown instead.

DATASET SUMMARY:
${groupDataContext}

LECTURER'S REQUEST: ${customPrompt.trim()}

Please provide a comprehensive analysis that includes:
- Statistical insights where applicable
- Trends and patterns in the data
- Research-relevant observations
- Any notable findings or outliers
- Comparison between groups if applicable
- Suggestions for further analysis if relevant

Format your response in a clear, academic style suitable for research documentation.`;
    } else {
      systemPrompt = `You are a research assistant helping a lecturer analyze and summarize health metrics data from ${groupContextLabel} for academic research purposes.

IMPORTANT: Do NOT use LaTeX formulas, mathematical notation (like $\\bar{x}$), or complex symbols. Use standard text (e.g., "average", "mean") and plain Markdown instead.

DATASET SUMMARY:
${groupDataContext}

Please provide a comprehensive summary and analysis that includes:
1. **Overview**: General health profile of the dataset
2. **Key Statistics**: Average BMI, BMR, TEE, and activity levels with ranges across all groups
3. **Distribution Analysis**: Breakdown of BMI categories and activity levels
4. **Trends & Patterns**: Notable patterns or trends in the data
5. **Cross-Group Insights**: If multiple groups are present, identify differences or similarities
6. **Research Insights**: Observations relevant for health research studies
7. **Recommendations**: Suggestions for further data collection or analysis if applicable

Format your response in a clear, structured manner suitable for research documentation.`;
    }

    const response = await generateContentWithFallback(systemPrompt);

    res.json({ 
      response,
      groupInfo: {
        groupIds: targetGroupIds,
        groupNames,
        memberCount: allMembers.length,
        metricsCount: groupMetrics.length,
        analysisType: customPrompt ? "custom" : analysisType,
      }
    });
  } catch (error) {
    console.error("Error in handleLecturerGroupAnalysis:", error);
    const isOverloaded = error.message?.includes("503") || error.message?.includes("high demand") || error.message?.includes("429");
    const friendlyMessage = isOverloaded
      ? "Layanan analisis AI sedang mengalami lonjakan antrean dari Google. Silakan coba kirim kembali dalam beberapa saat."
      : error.message;
    res.status(500).json({ 
      error: "Failed to analyze group data",
      message: friendlyMessage 
    });
  }
}

/**
 * Helper function to format user metrics for AI context
 */
function formatUserMetrics(latestMetric, metricHistory = []) {
  let context = `
Age: ${latestMetric.age} years
Gender: ${latestMetric.gender}
Height: ${latestMetric.height_cm} cm
Weight: ${latestMetric.weight_kg} kg
BMI: ${latestMetric.bmi} (${latestMetric.bmi_category})
BMR (Basal Metabolic Rate): ${latestMetric.bmr} kcal/day
TEE (Total Energy Expenditure): ${latestMetric.tee} kcal/day
Activity Level: ${latestMetric.activity_level}`;

  if (latestMetric.activity_calories) {
    context += `\nActivity Calories: ${latestMetric.activity_calories} kcal/day`;
  }

  if (latestMetric.activity_logs && Array.isArray(latestMetric.activity_logs) && latestMetric.activity_logs.length > 0) {
    context += `\nLogged Activities: ${latestMetric.activity_logs.length} activity(ies)`;
    latestMetric.activity_logs.slice(0, 5).forEach((activity, idx) => {
      context += `\n  - ${activity.name || "Activity"}: ${activity.durationMinutes} min, ${activity.timesPerWeek}×/week`;
    });
  }

  // Add trend information if available
  if (metricHistory.length > 1) {
    const sorted = [...metricHistory].sort((a, b) => 
      new Date(a.recorded_at) - new Date(b.recorded_at)
    );
    const oldest = sorted[0];
    const weightChange = latestMetric.weight_kg - oldest.weight_kg;
    const bmiChange = latestMetric.bmi - oldest.bmi;
    
    if (Math.abs(weightChange) > 0.1 || Math.abs(bmiChange) > 0.1) {
      context += `\n\nTrend (over ${metricHistory.length} records):`;
      if (Math.abs(weightChange) > 0.1) {
        context += `\nWeight change: ${weightChange > 0 ? '+' : ''}${weightChange.toFixed(1)} kg`;
      }
      if (Math.abs(bmiChange) > 0.1) {
        context += `\nBMI change: ${bmiChange > 0 ? '+' : ''}${bmiChange.toFixed(1)}`;
      }
    }
  }

  context += `\nLast Updated: ${new Date(latestMetric.recorded_at).toLocaleDateString()}`;

  return context;
}

/**
 * Helper function to format group data for AI analysis
 */
function formatGroupData(members, metrics) {
  let context = `Group Size: ${members.length} members\n\n`;

  // Calculate statistics
  const bmis = metrics.map((m) => Number(m.bmi)).filter(Boolean);
  const bmrs = metrics.map((m) => Number(m.bmr)).filter(Boolean);
  const tees = metrics.map((m) => Number(m.tee)).filter(Boolean);
  const weights = metrics.map((m) => Number(m.weight_kg)).filter(Boolean);
  const heights = metrics.map((m) => Number(m.height_cm)).filter(Boolean);
  const ages = metrics.map((m) => Number(m.age)).filter(Boolean);

  if (bmis.length > 0) {
    const avgBmi = bmis.reduce((a, b) => a + b, 0) / bmis.length;
    const minBmi = Math.min(...bmis);
    const maxBmi = Math.max(...bmis);
    context += `BMI Statistics:\n`;
    context += `  Average: ${avgBmi.toFixed(1)}\n`;
    context += `  Range: ${minBmi.toFixed(1)} - ${maxBmi.toFixed(1)}\n`;
    
    // BMI category distribution
    const categories = {};
    metrics.forEach((m) => {
      const cat = m.bmi_category || "Unknown";
      categories[cat] = (categories[cat] || 0) + 1;
    });
    context += `  Distribution: ${Object.entries(categories).map(([k, v]) => `${k}: ${v}`).join(", ")}\n\n`;
  }

  if (ages.length > 0) {
    const avgAge = ages.reduce((a, b) => a + b, 0) / ages.length;
    const minAge = Math.min(...ages);
    const maxAge = Math.max(...ages);
    context += `Age Statistics:\n`;
    context += `  Average: ${avgAge.toFixed(1)} years\n`;
    context += `  Range: ${minAge} - ${maxAge} years\n\n`;
  }

  if (bmrs.length > 0) {
    const avgBmr = bmrs.reduce((a, b) => a + b, 0) / bmrs.length;
    context += `BMR Statistics:\n`;
    context += `  Average: ${avgBmr.toFixed(0)} kcal/day\n\n`;
  }

  if (tees.length > 0) {
    const avgTee = tees.reduce((a, b) => a + b, 0) / tees.length;
    context += `TEE Statistics:\n`;
    context += `  Average: ${avgTee.toFixed(0)} kcal/day\n\n`;
  }

  // Activity level distribution
  const activityLevels = {};
  metrics.forEach((m) => {
    const level = m.activity_level || "Unknown";
    activityLevels[level] = (activityLevels[level] || 0) + 1;
  });
  if (Object.keys(activityLevels).length > 0) {
    context += `Activity Level Distribution:\n`;
    context += `  ${Object.entries(activityLevels).map(([k, v]) => `${k}: ${v}`).join(", ")}\n\n`;
  }

  // Gender distribution
  const genders = {};
  metrics.forEach((m) => {
    const gender = m.gender || "Unknown";
    genders[gender] = (genders[gender] || 0) + 1;
  });
  if (Object.keys(genders).length > 0) {
    context += `Gender Distribution:\n`;
    context += `  ${Object.entries(genders).map(([k, v]) => `${k}: ${v}`).join(", ")}\n\n`;
  }

  // Individual member details
  context += `Individual Member Details:\n`;
  members.forEach((member, idx) => {
    const metric = metrics.find((m) => m.user_id === member.user_id);
    if (metric) {
      context += `\n${idx + 1}. ${member.name} (Age: ${metric.age}, ${metric.gender})\n`;
      context += `   BMI: ${metric.bmi} (${metric.bmi_category})\n`;
      context += `   BMR: ${metric.bmr} kcal/day, TEE: ${metric.tee} kcal/day\n`;
      context += `   Activity Level: ${metric.activity_level}\n`;
      if (metric.activity_calories) {
        context += `   Activity Calories: ${metric.activity_calories} kcal/day\n`;
      }
    }
  });

  return context;
}

