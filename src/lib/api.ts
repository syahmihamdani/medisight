const API_BASE_URL = (import.meta as any).env.VITE_API_BASE_URL || "http://localhost:5000";
// Log the API base URL to help debug token issues
console.log("Using API Base URL:", API_BASE_URL);

interface RequestOptions {
  method?: string;
  token?: string | null;
  body?: Record<string, unknown>;
  signal?: AbortSignal;
}

async function request<T>(
  path: string,
  { method = "GET", token, body, signal }: RequestOptions = {},
): Promise<T> {
  if (typeof navigator !== "undefined" && !navigator.onLine) {
    throw new Error("Network unavailable. Please check your internet connection.");
  }

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
    console.log(`Sending request to ${path} with token length: ${token.length}`);
  }

  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
      signal,
    });
  } catch (error) {
    throw new Error(
      "Unable to reach the backend service. Please verify your connection and try again.",
    );
  }

  let data: any = null;
  try {
    data = await response.json();
  } catch (error) {
    // No body returned
  }

  if (!response.ok) {
    console.error(`Request to ${path} failed:`, data);
    if (response.status === 401 || response.status === 403) {
      throw new Error("Session expired. Please log in again.");
    }
    const message =
      data?.message ||
      data?.error ||
      `Request to ${path} failed with status ${response.status}`;
    throw new Error(message);
  }

  return data as T;
}

export type ConversationMessage = {
  role: "user" | "assistant";
  content: string;
};

export const api = {
  login: (email: string, password: string) =>
    request<{
      token: string;
      user: { id: number; name: string; email: string; role: "user" | "lecturer" };
    }>("/api/users/login", {
      method: "POST",
      body: { email, password },
    }),
  register: (payload: {
    name: string;
    email: string;
    password: string;
    role: "user" | "lecturer";
  }) =>
    request<{ user: any; message: string }>("/api/users/register", {
      method: "POST",
      body: payload,
    }),
  verifyIdentity: (email: string, name: string) =>
    request<{ message: string; verified: boolean }>("/api/users/verify-identity", {
      method: "POST",
      body: { email, name },
    }),
  resetPassword: (email: string, name: string, newPassword: string) =>
    request<{ message: string }>("/api/users/reset-password", {
      method: "POST",
      body: { email, name, newPassword },
    }),
  getProfile: (token: string) =>
    request<{ user: { id: number; name: string; email: string; role: "user" | "lecturer" } }>(
      "/api/users/me",
      { token },
    ),
  getLatestMetrics: (token: string) =>
    request<{ metric: MetricRecord }>("/api/metrics/latest", {
      token,
    }),
  getMetrics: (token: string) =>
    request<{ metrics: MetricRecord[] }>("/api/metrics", { token }),
  createMetric: (token: string, payload: MetricPayload) =>
    request<{ metric: MetricRecord }>("/api/metrics", {
      method: "POST",
      token,
      body: payload,
    }),
  getRecommendations: (token: string) =>
    request<RecommendationResponse>("/api/recommendations", {
      method: "POST",
      token,
      body: {}, // Sending empty body instead of undefined
    }),
  joinGroup: (token: string, joinCode: string) =>
    request<{ group: GroupResponse }>("/api/groups/join", {
      method: "POST",
      token,
      body: { joinCode },
    }),
  leaveGroup: (token: string) =>
    request<{ message: string }>("/api/groups/leave", {
      method: "POST",
      token,
    }),
  getMyGroup: (token: string) =>
    request<{ group: GroupResponse }>("/api/groups/mine", { token }),
  listLecturerGroups: (token: string) =>
    request<{ groups: LecturerGroupSummary[] }>("/api/groups", {
      token,
    }),
  createLecturerGroup: (token: string, payload: { name: string; description?: string }) =>
    request<{ group: GroupResponse }>("/api/groups", {
      method: "POST",
      token,
      body: payload,
    }),
  updateLecturerGroup: (token: string, groupId: number, payload: { name: string; description?: string }) =>
    request<{ group: GroupResponse }>(`/api/groups/${groupId}`, {
      method: "PUT",
      token,
      body: payload,
    }),
  deleteLecturerGroup: (token: string, groupId: number) =>
    request<{ message: string }>(`/api/groups/${groupId}`, {
      method: "DELETE",
      token,
    }),
  getGroupMembers: (token: string, groupId: number) =>
    request<{ group: GroupResponse; members: GroupMemberWithMetrics[] }>(
      `/api/groups/${groupId}/members`,
      { token },
    ),
  askHealthQuestion: (
    token: string,
    question: string,
    conversation?: ConversationMessage[],
  ) =>
    request<{ response: string; metricsUsed: any }>("/api/ai/health-question", {
      method: "POST",
      token,
      body: { question, conversation },
    }),
  analyzeGroupData: (
    token: string,
    groupId: number | number[],
    options?: { analysisType?: string; customPrompt?: string },
  ) =>
    request<{ response: string; groupInfo: any }>("/api/ai/group-analysis", {
      method: "POST",
      token,
      body: { 
        ...(Array.isArray(groupId) ? { groupIds: groupId } : { groupId }), 
        ...options 
      },
    }),
};

export type MetricRecord = {
  metric_id: number;
  user_id: number;
  age: number;
  gender: "male" | "female";
  height_cm: number;
  weight_kg: number;
  bmi: number;
  bmi_category: string;
  bmr: number;
  tee: number;
  activity_level: string;
  activity_calories?: number | null;
  activity_logs?: any[];
  recorded_at: string;
};

export type MetricPayload = {
  age: number;
  gender: "male" | "female";
  heightCm: number;
  weightKg: number;
  activityLevel: string;
  activityLogs?: any[];
  activityCalories?: number;
};

export type RecommendationResponse = {
  status: {
    bmi: number;
    category: string;
    riskLevel: string;
    tee: number;
    bmr: number;
  };
  recommendations: {
    key: string;
    title: string;
    suggestions: string[];
  }[];
};

export type GroupResponse = {
  group_id: number;
  name: string;
  description?: string;
  join_code: string;
};

export type LecturerGroupSummary = GroupResponse & {
  students: number;
  avgBmi: number | null;
};

export type GroupMemberWithMetrics = {
  user_id: number;
  name: string;
  email: string;
  role: string;
  joined_at: string;
  metrics: MetricRecord | null;
};

export { API_BASE_URL };

