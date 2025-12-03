import React, { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Badge } from "./ui/badge";
import {
  Activity,
  Flame,
  TrendingUp,
  Zap,
  User,
  Scale,
  Ruler,
  Calendar,
} from "lucide-react";
import {
  ActivityTracker,
  ActivityLog,
} from "./ActivityTracker";
import { GroupJoin } from "./GroupJoin";
import { api } from "../lib/api";
import { useAuth } from "../context/AuthContext";

interface HealthMetrics {
  bmi: number;
  bmiCategory: string;
  bmr: number;
  tee: number;
  categoryColor: string;
  activityCalories?: number;
}

interface UserDashboardProps {
  userName: string;
  onNavigate: (
    page:
      | "dashboard"
      | "history"
      | "recommendations"
      | "settings",
  ) => void;
}

export function UserDashboard({
  userName,
  onNavigate,
}: UserDashboardProps) {
  const { token } = useAuth();
  const [formData, setFormData] = useState({
    age: "",
    gender: "male",
    height: "",
    weight: "",
    activityLevel: "moderate",
  });

  const [metrics, setMetrics] = useState<HealthMetrics | null>(
    null,
  );
  const [isCalculating, setIsCalculating] = useState(false);
  const [activityLogs, setActivityLogs] = useState<
    ActivityLog[]
  >([]);
  const [currentGroup, setCurrentGroup] = useState<
    | {
        id: string;
        name: string;
        description: string;
        joinCode: string;
      }
    | undefined
  >(undefined);
  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");
  const [saveError, setSaveError] = useState("");
  const [loadingMetrics, setLoadingMetrics] = useState(false);
  const [groupLoading, setGroupLoading] = useState(false);
  const [groupError, setGroupError] = useState("");

  useEffect(() => {
    if (!token) return;
    const fetchInitialData = async () => {
      await Promise.all([loadLatestMetrics(), loadGroup()]);
    };
    fetchInitialData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const handleActivityChange = (activities: ActivityLog[]) => {
    setActivityLogs(activities);
    // Auto-recalculate if metrics exist and user data is complete
    if (
      metrics &&
      formData.age &&
      formData.height &&
      formData.weight
    ) {
      // Trigger recalculation after a short delay to allow state update
      setTimeout(() => calculateMetrics(), 100);
    }
  };

  const loadLatestMetrics = async () => {
    if (!token) return;
    try {
      setLoadingMetrics(true);
      const response = await api.getLatestMetrics(token);
      if (response.metric) {
        const metric = response.metric;
        setFormData({
          age: metric.age.toString(),
          gender: metric.gender,
          height: metric.height_cm.toString(),
          weight: metric.weight_kg.toString(),
          activityLevel: metric.activity_level,
        });
        setActivityLogs(
          (metric.activity_logs as ActivityLog[])?.map((log) => ({
            ...log,
            id: log.id ?? `${Date.now()}_${Math.random()}`,
          })) ?? [],
        );
        setMetrics({
          bmi: metric.bmi,
          bmiCategory: metric.bmi_category,
          bmr: metric.bmr,
          tee: metric.tee,
          categoryColor:
            metric.bmi_category === "Normal"
              ? "bg-green-500"
              : metric.bmi_category === "Overweight"
                ? "bg-orange-500"
                : metric.bmi_category === "Obese"
                  ? "bg-red-500"
                  : "bg-yellow-500",
          activityCalories:
            metric.activity_calories ?? undefined,
        });
      }
    } catch (error) {
      if (
        error instanceof Error &&
        error.message.toLowerCase().includes("no metrics")
      ) {
        setMetrics(null);
      } else {
        console.warn("Failed to load metrics", error);
      }
    } finally {
      setLoadingMetrics(false);
    }
  };

  const mapGroupResponse = (group: any) => ({
    id: String(group.group_id),
    name: group.name,
    description: group.description,
    joinCode: group.join_code,
  });

  const loadGroup = async () => {
    if (!token) return;
    try {
      setGroupLoading(true);
      setGroupError("");
      const response = await api.getMyGroup(token);
      if (response.group) {
        setCurrentGroup(mapGroupResponse(response.group));
      }
    } catch (error) {
      setCurrentGroup(undefined);
      if (
        error instanceof Error &&
        !error.message.toLowerCase().includes("no group")
      ) {
        setGroupError(error.message);
      }
    } finally {
      setGroupLoading(false);
    }
  };

  const handleBackendJoinGroup = async (code: string) => {
    if (!token) throw new Error("You must be logged in to join a group.");
    setGroupError("");
    setGroupLoading(true);
    try {
      const response = await api.joinGroup(token, code);
      setCurrentGroup(mapGroupResponse(response.group));
    } catch (error) {
      if (error instanceof Error) {
        setGroupError(error.message);
        throw error;
      }
      throw new Error("Failed to join group");
    } finally {
      setGroupLoading(false);
    }
  };

  const handleBackendLeaveGroup = async () => {
    if (!token) return;
    setGroupError("");
    setGroupLoading(true);
    try {
      await api.leaveGroup(token);
      setCurrentGroup(undefined);
    } catch (error) {
      if (error instanceof Error) {
        setGroupError(error.message);
        throw error;
      }
      throw new Error("Failed to leave group");
    } finally {
      setGroupLoading(false);
    }
  };

  const activityMultipliers = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725,
    very_active: 1.9,
  };

  const calculateActivityCalories = () => {
    if (activityLogs.length === 0) return 0;

    const weight = parseFloat(formData.weight);
    const totalWeeklyCalories = activityLogs.reduce(
      (total, activity) => {
        const durationHours = activity.durationMinutes / 60;
        const caloriesPerSession =
          activity.mets * weight * durationHours;
        return (
          total + caloriesPerSession * activity.timesPerWeek
        );
      },
      0,
    );

    return Math.round(totalWeeklyCalories / 7); // Average daily calories
  };

  const calculateMetrics = () => {
    setIsCalculating(true);
    setSaveMessage("");
    setSaveError("");

    // Simulate calculation delay
    setTimeout(() => {
      const heightInMeters = parseFloat(formData.height) / 100;
      const weight = parseFloat(formData.weight);
      const age = parseInt(formData.age);

      // BMI Calculation
      const bmi = weight / (heightInMeters * heightInMeters);

      let bmiCategory = "";
      let categoryColor = "";
      if (bmi < 18.5) {
        bmiCategory = "Underweight";
        categoryColor = "bg-yellow-500";
      } else if (bmi < 25) {
        bmiCategory = "Normal";
        categoryColor = "bg-green-500";
      } else if (bmi < 30) {
        bmiCategory = "Overweight";
        categoryColor = "bg-orange-500";
      } else {
        bmiCategory = "Obese";
        categoryColor = "bg-red-500";
      }

      // BMR Calculation (Mifflin-St Jeor Equation)
      let bmr;
      if (formData.gender === "male") {
        bmr =
          10 * weight +
          6.25 * parseFloat(formData.height) -
          5 * age +
          5;
      } else {
        bmr =
          10 * weight +
          6.25 * parseFloat(formData.height) -
          5 * age -
          161;
      }

      // Calculate activity calories from logged activities
      const activityCalories = calculateActivityCalories();

      // TEE Calculation
      let tee;
      if (activityLogs.length > 0) {
        // Use actual activity data
        tee = bmr + activityCalories;
      } else {
        // Fall back to activity level multiplier
        tee =
          bmr *
          activityMultipliers[
            formData.activityLevel as keyof typeof activityMultipliers
          ];
      }

      setMetrics({
        bmi: parseFloat(bmi.toFixed(1)),
        bmiCategory,
        bmr: Math.round(bmr),
        tee: Math.round(tee),
        categoryColor,
        activityCalories:
          activityLogs.length > 0
            ? activityCalories
            : undefined,
      });

      setIsCalculating(false);
    }, 1000);
  };

  const handleSaveMetrics = async () => {
    if (!token || !metrics) {
      setSaveError("Please log in and calculate your metrics first.");
      return;
    }
    setIsSaving(true);
    setSaveMessage("");
    setSaveError("");
    try {
      await api.createMetric(token, {
        age: Number(formData.age),
        gender: formData.gender as "male" | "female",
        heightCm: Number(formData.height),
        weightKg: Number(formData.weight),
        activityLevel: formData.activityLevel,
        activityLogs,
        activityCalories: metrics.activityCalories,
      });
      setSaveMessage("Metrics saved to your history!");
      await loadLatestMetrics();
    } catch (error) {
      if (error instanceof Error) {
        setSaveError(error.message);
      } else {
        setSaveError("Failed to save metrics");
      }
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto">
      {/* Welcome Header */}
      <div className="mb-8">
        <h1 className="text-3xl mb-2">
          Welcome back, {userName}! 👋
        </h1>
        <p className="text-gray-600">
          Track your health metrics and monitor your progress
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Input Form */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="shadow-lg border-0">
            <CardHeader className="bg-gradient-to-r from-[#4FC3F7]/10 to-[#A5D6A7]/10">
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5 text-[#4FC3F7]" />
                Your Health Data
              </CardTitle>
              <CardDescription>
                Enter your current measurements
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label
                    htmlFor="age"
                    className="flex items-center gap-2"
                  >
                    <Calendar className="w-4 h-4 text-[#4FC3F7]" />
                    Age (years)
                  </Label>
                  <Input
                    id="age"
                    type="number"
                    placeholder="25"
                    value={formData.age}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        age: e.target.value,
                      })
                    }
                    className="h-11"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="gender">Gender</Label>
                  <Select
                    value={formData.gender}
                    onValueChange={(value) =>
                      setFormData({
                        ...formData,
                        gender: value,
                      })
                    }
                  >
                    <SelectTrigger id="gender" className="h-11">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">
                        Female
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="height"
                    className="flex items-center gap-2"
                  >
                    <Ruler className="w-4 h-4 text-[#4FC3F7]" />
                    Height (cm)
                  </Label>
                  <Input
                    id="height"
                    type="number"
                    placeholder="170"
                    value={formData.height}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        height: e.target.value,
                      })
                    }
                    className="h-11"
                  />
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="weight"
                    className="flex items-center gap-2"
                  >
                    <Scale className="w-4 h-4 text-[#4FC3F7]" />
                    Weight (kg)
                  </Label>
                  <Input
                    id="weight"
                    type="number"
                    placeholder="70"
                    value={formData.weight}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        weight: e.target.value,
                      })
                    }
                    className="h-11"
                  />
                </div>

                <div className="space-y-2 md:col-span-2">
                  <Label
                    htmlFor="activity"
                    className="flex items-center justify-between"
                  >
                    <span>Activity Level (Baseline)</span>
                    {activityLogs.length > 0 && (
                      <Badge
                        variant="outline"
                        className="text-xs"
                      >
                        Using logged activities instead
                      </Badge>
                    )}
                  </Label>
                  <Select
                    value={formData.activityLevel}
                    onValueChange={(value) =>
                      setFormData({
                        ...formData,
                        activityLevel: value,
                      })
                    }
                  >
                    <SelectTrigger
                      id="activity"
                      className="h-11"
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sedentary">
                        Sedentary (little or no exercise)
                      </SelectItem>
                      <SelectItem value="light">
                        Light (exercise 1-3 days/week)
                      </SelectItem>
                      <SelectItem value="moderate">
                        Moderate (exercise 3-5 days/week)
                      </SelectItem>
                      <SelectItem value="active">
                        Active (exercise 6-7 days/week)
                      </SelectItem>
                      <SelectItem value="very_active">
                        Very Active (intense exercise daily)
                      </SelectItem>
                    </SelectContent>
                  </Select>
                  {activityLogs.length === 0 && (
                    <p className="text-xs text-gray-500 mt-1">
                      For more accurate results, log your
                      specific activities below
                    </p>
                  )}
                </div>
              </div>

              <Button
                onClick={calculateMetrics}
                disabled={
                  !formData.age ||
                  !formData.height ||
                  !formData.weight ||
                  isCalculating
                }
                className="w-full mt-6 h-12 bg-gradient-to-r from-[#4FC3F7] to-[#A5D6A7] hover:opacity-90 text-white"
              >
                {isCalculating ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                    Analyzing your data...
                  </>
                ) : (
                  <>
                    <Activity className="w-5 h-5 mr-2" />
                    Calculate Health Metrics
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Activity Tracker - Only show if weight is entered */}
          {formData.weight &&
            parseFloat(formData.weight) > 0 && (
              <ActivityTracker
                userWeight={parseFloat(formData.weight)}
                onActivitiesChange={handleActivityChange}
              />
            )}
        </div>

        {/* Right Column - Quick Stats */}
        <div className="space-y-6">
          {/* Group Join Component */}
          <GroupJoin
            currentGroup={currentGroup}
            onJoinGroup={async (code) => {
              if (!token) {
                throw new Error('You must be logged in to join a group');
              }
              try {
                const response = await api.joinGroup(token, code);
                if (response.group) {
                  setCurrentGroup(mapGroupResponse(response.group));
                } else {
                  throw new Error('Failed to join group. No group data received.');
                }
              } catch (error) {
                // Clear group state on error
                setCurrentGroup(undefined);
                if (error instanceof Error) {
                  throw error;
                }
                throw new Error('Failed to join group. Please try again.');
              }
            }}
            onLeaveGroup={async () => {
              if (!token) {
                throw new Error('You must be logged in to leave a group');
              }
              try {
                await api.leaveGroup(token);
                setCurrentGroup(undefined);
                // Reload to ensure state is cleared
                await loadGroup();
              } catch (error) {
                if (error instanceof Error) {
                  throw error;
                }
                throw new Error('Failed to leave group. Please try again.');
              }
            }}
            isLoading={groupLoading}
            serverError={groupError}
          />

          <Card className="shadow-lg border-0 bg-gradient-to-br from-[#4FC3F7]/10 to-white">
            <CardHeader>
              <CardTitle className="text-lg">
                Quick Actions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button
                variant="outline"
                className="w-full justify-start h-11 border-[#4FC3F7]/30 hover:bg-[#4FC3F7]/10"
                onClick={() => onNavigate("history")}
              >
                <TrendingUp className="w-4 h-4 mr-2" />
                View My History
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start h-11 border-[#A5D6A7]/30 hover:bg-[#A5D6A7]/10"
                onClick={() => onNavigate("recommendations")}
              >
                <Zap className="w-4 h-4 mr-2" />
                Recommendations
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start h-11 border-purple-300 hover:bg-purple-50"
                onClick={() => onNavigate("ai-assistant")}
              >
                <Activity className="w-4 h-4 mr-2" />
                Ask AI Assistant
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Results Panel */}
      {(metrics || loadingMetrics) && (
        <div className="mt-8 space-y-6">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h2 className="text-2xl flex items-center gap-2">
              <Activity className="w-6 h-6 text-[#4FC3F7]" />
              Your Results
            </h2>
            {loadingMetrics && (
              <Badge className="bg-gray-200 text-gray-700 border-0">
                Refreshing...
              </Badge>
            )}
            {!loadingMetrics && activityLogs.length > 0 && (
              <Badge className="bg-[#A5D6A7] text-white border-0">
                ✓ Using {activityLogs.length} logged activit
                {activityLogs.length === 1 ? "y" : "ies"}
              </Badge>
            )}
          </div>

          {metrics ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* BMI Card */}
                <Card className="shadow-lg border-0 overflow-hidden">
                  <div className="h-2 bg-gradient-to-r from-[#4FC3F7] to-[#A5D6A7]"></div>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm text-gray-600 flex items-center gap-2">
                      <Scale className="w-4 h-4" />
                      Body Mass Index (BMI)
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-4xl mb-2">
                      {metrics.bmi}
                    </div>
                    <Badge
                      className={`${metrics.categoryColor} text-white border-0`}
                    >
                      {metrics.bmiCategory}
                    </Badge>
                    <p className="text-xs text-gray-500 mt-3">
                      Normal range: 18.5 - 24.9
                    </p>
                  </CardContent>
                </Card>

                {/* BMR Card */}
                <Card className="shadow-lg border-0 overflow-hidden">
                  <div className="h-2 bg-gradient-to-r from-[#A5D6A7] to-[#4FC3F7]"></div>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm text-gray-600 flex items-center gap-2">
                      <Flame className="w-4 h-4" />
                      Basal Metabolic Rate (BMR)
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-4xl mb-2">
                      {metrics.bmr}
                    </div>
                    <p className="text-sm text-gray-600">
                      kcal/day
                    </p>
                    <p className="text-xs text-gray-500 mt-3">
                      Calories burned at rest
                    </p>
                  </CardContent>
                </Card>

                {/* TEE Card */}
                <Card className="shadow-lg border-0 overflow-hidden">
                  <div className="h-2 bg-gradient-to-r from-[#4FC3F7] to-[#A5D6A7]"></div>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm text-gray-600 flex items-center gap-2">
                      <Zap className="w-4 h-4" />
                      Total Energy Expenditure (TEE)
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-4xl mb-2">
                      {metrics.tee}
                    </div>
                    <p className="text-sm text-gray-600">
                      kcal/day
                    </p>
                    {metrics.activityCalories !== undefined ? (
                      <div className="text-xs text-gray-500 mt-3">
                        <p>BMR: {metrics.bmr} kcal/day</p>
                        <p className="text-[#A5D6A7]">
                          + Activity: {metrics.activityCalories}{" "}
                          kcal/day
                        </p>
                      </div>
                    ) : (
                      <p className="text-xs text-gray-500 mt-3">
                        Daily calorie needs
                      </p>
                    )}
                  </CardContent>
                </Card>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-2 sm:flex-row sm:gap-4">
                <Button
                  onClick={() => onNavigate("recommendations")}
                  className="bg-[#A5D6A7] hover:bg-[#A5D6A7]/90 text-white"
                >
                  View Recommendations
                </Button>
                <Button
                  variant="outline"
                  onClick={handleSaveMetrics}
                  disabled={!metrics || isSaving}
                  className="border-[#4FC3F7] text-[#4FC3F7] hover:bg-[#4FC3F7]/10"
                >
                  {isSaving ? "Saving..." : "Save to History"}
                </Button>
              </div>
              {saveMessage && (
                <p className="text-sm text-green-600 mt-2">{saveMessage}</p>
              )}
              {saveError && (
                <p className="text-sm text-red-600 mt-2">{saveError}</p>
              )}
            </>
          ) : (
            <p className="text-sm text-gray-500">
              {loadingMetrics
                ? "Loading your latest metrics..."
                : "No saved metrics yet. Enter your details and calculate to see results."}
            </p>
          )}
        </div>
      )}
    </div>
  );
}