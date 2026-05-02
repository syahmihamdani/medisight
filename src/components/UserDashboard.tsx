import React, { useEffect, useRef, useState } from "react";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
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
  isPartial?: boolean;
}

interface UserDashboardProps {
  userName: string;
  onNavigate: (
    page:
      | "dashboard"
      | "history"
      | "recommendations"
      | "settings"
      | "ai-assistant",
  ) => void;
}

export function UserDashboard({
  userName,
  onNavigate,
}: UserDashboardProps) {
  const { token } = useAuth();
  
  // Initialize state from localStorage or defaults
  const [formData, setFormData] = useState(() => {
    const saved = localStorage.getItem('medisight_form_data');
    return saved ? JSON.parse(saved) : {
      age: "",
      gender: "male",
      height: "",
      weight: "",
    };
  });

  const [metrics, setMetrics] = useState<HealthMetrics | null>(() => {
    const saved = localStorage.getItem('medisight_metrics');
    return saved ? JSON.parse(saved) : null;
  });

  const [isCalculating, setIsCalculating] = useState(false);
  const [activeTab, setActiveTab] = useState(() => {
    const saved = localStorage.getItem('medisight_active_tab');
    return saved || "body";
  });
  const resultsPanelRef = useRef<HTMLDivElement>(null);
  
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>(() => {
    const saved = localStorage.getItem('medisight_activity_logs');
    return saved ? JSON.parse(saved) : [];
  });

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
  const lastSavedDataRef = useRef<string | null>(null);

  // Persist to localStorage whenever data changes
  useEffect(() => {
    localStorage.setItem('medisight_form_data', JSON.stringify(formData));
  }, [formData]);

  useEffect(() => {
    localStorage.setItem('medisight_activity_logs', JSON.stringify(activityLogs));
  }, [activityLogs]);

  useEffect(() => {
    localStorage.setItem('medisight_metrics', JSON.stringify(metrics));
  }, [metrics]);

  useEffect(() => {
    localStorage.setItem('medisight_active_tab', activeTab);
  }, [activeTab]);

  useEffect(() => {
    if (!token) return;
    const fetchInitialData = async () => {
      // Always prioritize backend data for the current account to ensure persistence
      await Promise.all([
        loadLatestMetrics(),
        loadGroup()
      ]);
    };
    fetchInitialData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  // Auto-scroll to results if they exist (only when returning to the dashboard, not during activity logging)
  useEffect(() => {
    if (metrics && activeTab === "body" && !isCalculating && resultsPanelRef.current) {
      const timer = setTimeout(() => {
        resultsPanelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [metrics, isCalculating, activeTab]);

  const handleActivityChange = (activities: ActivityLog[]) => {
    setActivityLogs(activities);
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
      if (error instanceof Error && error.message.includes("Session expired")) {
        // useAuth logout is handled via a wrapper or by calling it here
        // For simplicity, we'll just log it and let the user know, 
        // but ideally we should redirect to login.
        console.error("Session expired");
      } else if (
        error instanceof Error &&
        error.message.toLowerCase().includes("no metrics")
      ) {
        setMetrics(null);
      } else {
        console.warn("Failed to load metrics", error);
      }
    } finally {
      setLoadingMetrics(false);
      // Initialize the last saved ref if it's the first time we're loading
      if (lastSavedDataRef.current === null && formData.age && formData.height && formData.weight) {
        lastSavedDataRef.current = JSON.stringify({
          age: formData.age,
          gender: formData.gender,
          height: formData.height,
          weight: formData.weight,
          activityLogs: activityLogs.map(l => ({ id: l.activityId, dur: l.durationMinutes, freq: l.timesPerWeek }))
        });
      }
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

  const calculateMetrics = (shouldScroll = false, isFinal = false) => {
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
      // Base survival (Sedentary baseline 1.2) + Logged Workout Calories
      const baselineTee = bmr * 1.2;
      const tee = baselineTee + activityCalories;
      
      // Physical Activity Level (PAL)
      const pal = tee / bmr;
      let palCategory = "Unknown";
      if (pal < 1.4) palCategory = "Sedentary";
      else if (pal < 1.6) palCategory = "Lightly Active";
      else if (pal < 1.9) palCategory = "Moderately Active";
      else palCategory = "Very Active";

      const newMetrics = {
        bmi: parseFloat(bmi.toFixed(1)),
        bmiCategory,
        bmr: Math.round(bmr),
        tee: Math.round(tee),
        categoryColor,
        isPartial: !isFinal,
        activityCalories:
          activityLogs.length > 0
            ? activityCalories
            : undefined,
      };
      // Prepare data for change detection
      const currentDataHash = JSON.stringify({
        age: formData.age,
        gender: formData.gender,
        height: formData.height,
        weight: formData.weight,
        activityLogs: activityLogs.map(l => ({ id: l.activityId, dur: l.durationMinutes, freq: l.timesPerWeek }))
      });

      const hasSubstantialChange = lastSavedDataRef.current !== currentDataHash;

      setMetrics(newMetrics);
      setIsCalculating(false);
      
      if (shouldScroll) {
        setTimeout(() => {
          resultsPanelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 100);
      }

      // Auto-save to history only if it's the final calculation and data has actually changed from what we last saved
      if (token && isFinal && hasSubstantialChange) {
        const pal = tee / bmr;
        const derivedLevel = pal >= 1.9 ? "very_active" : pal >= 1.6 ? "moderate" : pal >= 1.4 ? "light" : "sedentary";
        api.createMetric(token, {
          age: Number(formData.age),
          gender: formData.gender as "male" | "female",
          heightCm: Number(formData.height),
          weightKg: Number(formData.weight),
          activityLevel: derivedLevel,
          activityLogs,
          activityCalories: activityLogs.length > 0 ? activityCalories : undefined,
        }).then(() => {
          lastSavedDataRef.current = currentDataHash; // Track that we successfully saved this state
          setSaveMessage("Saved to history!");
          loadLatestMetrics();
        }).catch(() => {
          // silent — auto-save failure is non-blocking
        });
      } else if (token && isFinal && !hasSubstantialChange) {
        console.log("No substantial changes detected since last save, skipping history update.");
      }
    }, 1000);
  };

  const handleSaveMetrics = async () => {
    if (!token || !metrics) {
      setSaveError("Please log in and calculate your metrics first.");
      return;
    }

    const currentDataHash = JSON.stringify({
      age: formData.age,
      gender: formData.gender,
      height: formData.height,
      weight: formData.weight,
      activityLogs: activityLogs.map(l => ({ id: l.activityId, dur: l.durationMinutes, freq: l.timesPerWeek }))
    });

    if (lastSavedDataRef.current === currentDataHash) {
      setSaveMessage("This measurement is already saved!");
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
        activityLevel: (metrics.tee / metrics.bmr) >= 1.9 ? "very_active" : (metrics.tee / metrics.bmr) >= 1.6 ? "moderate" : (metrics.tee / metrics.bmr) >= 1.4 ? "light" : "sedentary",
        activityLogs,
        activityCalories: metrics.activityCalories,
      });
      lastSavedDataRef.current = currentDataHash;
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
        <div className="lg:col-span-2 space-y-6 relative overflow-hidden">
          {activeTab === "body" ? (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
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
                    onValueChange={(value: "male" | "female") =>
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

              </div>

              <Button
                onClick={() => {
                  calculateMetrics(false, false); // Partial calculation
                  setActiveTab("activity");
                }}
                disabled={
                  !formData.age ||
                  !formData.height ||
                  !formData.weight ||
                  isCalculating
                }
                className="w-full mt-6 h-12 hover:opacity-90 text-white shadow-md transition-all active:scale-95"
                style={{ backgroundColor: '#4FC3F7' }}
              >
                {isCalculating ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                    Analyzing your data...
                  </>
                ) : (
                  <>
                    <Activity className="w-5 h-5 mr-2" />
                    Calculate & Next Step
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
          </div>
        ) : (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <Card className="shadow-lg border-0">
              <CardHeader className="bg-gradient-to-r from-[#A5D6A7]/10 to-[#4FC3F7]/10">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Zap className="w-5 h-5 text-[#A5D6A7]" />
                      Physical Activity Log
                    </CardTitle>
                    <CardDescription className="mt-1">
                      Log what you did over the last 7 days. Your Physical Activity Level will be calculated automatically!
                    </CardDescription>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => setActiveTab("body")} className="shrink-0 text-gray-500">
                    ← Back
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                {formData.weight && parseFloat(formData.weight) > 0 && (
                  <ActivityTracker
                    userWeight={parseFloat(formData.weight)}
                    onActivitiesChange={handleActivityChange}
                    initialActivities={activityLogs}
                  />
                )}
                <div className="flex justify-end items-center gap-3 mt-6 pt-4 border-t border-gray-100">
                  <Button
                    variant="outline"
                    className="text-gray-500 border-dashed"
                    onClick={() => {
                      calculateMetrics(true, false); // Keep as partial calculation (Skip)
                    }}
                    disabled={isCalculating}
                  >
                    Skip & View Results →
                  </Button>
                  <Button
                    className="bg-[#A5D6A7] hover:bg-[#81c784] text-white shadow-md transition-all active:scale-95"
                    onClick={() => {
                      calculateMetrics(true, true); // Final calculation (Done)
                    }}
                    disabled={isCalculating}
                  >
                    <Badge variant="outline" className="mr-2 bg-white/20 border-white/30 text-white hover:bg-white/30">
                      {activityLogs.length}
                    </Badge>
                    Done & View Results
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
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
        <div ref={resultsPanelRef} id="results-panel" className="mt-8 space-y-6 animate-in fade-in duration-500" style={{ scrollMarginTop: '80px' }}>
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
            {!loadingMetrics && activityLogs.length === 0 && (
               <Badge variant="outline" className="text-gray-500 border-dashed">
                 No activities logged (Using Sedentary Baseline)
               </Badge>
            )}
          </div>

          {metrics ? (
            <>
              {/* Row 1: Physical Activity Level — full width */}
              {(() => {
                const pal = metrics.tee / metrics.bmr;
                const level = metrics.isPartial ? "Not Determined" : (pal < 1.4 ? "Sedentary" : pal < 1.6 ? "Lightly Active" : pal < 1.9 ? "Moderately Active" : "Very Active");
                const gradient = metrics.isPartial ? "from-slate-100 to-slate-50 border-slate-200"
                  : pal < 1.4 ? "from-red-100 to-red-50 border-red-200"
                  : pal < 1.6 ? "from-green-100 to-green-50 border-green-200"
                  : pal < 1.9 ? "from-green-200 to-green-100 border-green-300"
                  : "from-purple-100 to-purple-50 border-purple-200";
                const textColor = metrics.isPartial ? "text-slate-500"
                  : pal < 1.4 ? "text-red-700"
                  : pal < 1.6 ? "text-green-700"
                  : pal < 1.9 ? "text-green-800"
                  : "text-purple-700";
                const iconColor = metrics.isPartial ? "text-slate-400"
                  : pal < 1.4 ? "text-red-500"
                  : pal < 1.6 ? "text-green-500"
                  : pal < 1.9 ? "text-green-600"
                  : "text-purple-500";
                
                return (
                  <Card className={`shadow-xl border overflow-hidden bg-gradient-to-br ${gradient} transition-all duration-500`}>
                    <CardContent className="p-8">
                      <div className="flex flex-col sm:flex-row items-center gap-6">
                        <div className="w-16 h-16 rounded-full bg-white shadow-sm flex items-center justify-center shrink-0">
                          <Activity className={`w-8 h-8 ${iconColor}`} />
                        </div>
                        <div className="flex-1 text-center sm:text-left">
                          <p className="text-sm text-gray-500 font-medium uppercase tracking-wide mb-1">Physical Activity Level</p>
                          <div className={`text-4xl font-bold mb-1 ${textColor}`}>{level}</div>
                          <p className="text-xs text-gray-400">
                            {metrics.isPartial ? "Pending Step 2 completion" : `PAL Score: ${pal.toFixed(2)}`}
                            {!metrics.isPartial && activityLogs.length > 0 && ` · Based on ${activityLogs.length} logged activit${activityLogs.length === 1 ? "y" : "ies"}`}
                          </p>
                        </div>
                        {metrics.isPartial ? (
                          <div className="inline-flex items-center gap-2 bg-white/50 px-4 py-2 rounded-full border border-slate-200 shrink-0">
                            <Zap className="w-4 h-4 text-slate-400" />
                            <span className="text-xs font-medium text-slate-500 italic">Complete Step 2 to determine level</span>
                          </div>
                        ) : metrics.activityCalories !== undefined && metrics.activityCalories > 0 && (
                          <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm shrink-0">
                            <Flame className="w-4 h-4 text-orange-500" />
                            <span className="text-sm text-gray-600">
                              +<span className="font-bold text-[#A5D6A7]">{metrics.activityCalories} kcal/day</span> from exercise
                            </span>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                );
              })()}

              {/* Row 2: BMI · TEE · BMR */}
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
                    <div className="text-4xl mb-2">{metrics.bmi}</div>
                    <Badge className={`${metrics.categoryColor} text-white border-0`}>
                      {metrics.bmiCategory}
                    </Badge>
                    <p className="text-xs text-gray-500 mt-3">Normal range: 18.5 – 24.9</p>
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
                    <div className="text-4xl mb-2">{metrics.tee}</div>
                    <p className="text-sm text-gray-600">kcal/day</p>
                    {metrics.activityCalories !== undefined && metrics.activityCalories > 0 ? (
                      <div className="text-xs text-gray-500 mt-3">
                        <p>Baseline: {Math.round(metrics.tee - metrics.activityCalories)} kcal/day</p>
                        <p className="text-[#A5D6A7]">+ Exercise: {metrics.activityCalories} kcal/day</p>
                      </div>
                    ) : (
                      <p className="text-xs text-gray-500 mt-3">Sedentary baseline only</p>
                    )}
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
                    <div className="text-4xl mb-2">{metrics.bmr}</div>
                    <p className="text-sm text-gray-600">kcal/day</p>
                    <p className="text-xs text-gray-500 mt-3">Calories burned at rest</p>
                  </CardContent>
                </Card>
              </div>


              {/* Action Buttons */}
              <div className="flex flex-col gap-2 sm:flex-row sm:gap-4">
                <Button
                  onClick={() => onNavigate("recommendations")}
                  className="hover:bg-sky-400 text-white shadow-md transition-all"
                  style={{ backgroundColor: '#4FC3F7' }}
                >
                  View Recommendations
                </Button>
              </div>
              {saveMessage && (
                <p className="text-xs text-green-600 flex items-center gap-1 mt-1">✓ {saveMessage}</p>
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