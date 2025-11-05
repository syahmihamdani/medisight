import { useState } from "react";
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
            onJoinGroup={(code) => {
              // Mock groups
              const groups = [
                {
                  id: "1",
                  name: "Computer Science Year 3",
                  description: "Third year CS students",
                  joinCode: "CS2025",
                },
                {
                  id: "2",
                  name: "Engineering Year 2",
                  description: "Second year engineering cohort",
                  joinCode: "ENG2024",
                },
                {
                  id: "3",
                  name: "Business Studies Year 1",
                  description: "First year business students",
                  joinCode: "BUS2025",
                },
              ];
              const group = groups.find(
                (g) => g.joinCode === code,
              );
              if (group) {
                setCurrentGroup(group);
              }
            }}
            onLeaveGroup={() => setCurrentGroup(undefined)}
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
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Results Panel */}
      {metrics && (
        <div className="mt-8 space-y-6">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h2 className="text-2xl flex items-center gap-2">
              <Activity className="w-6 h-6 text-[#4FC3F7]" />
              Your Results
            </h2>
            {activityLogs.length > 0 && (
              <Badge className="bg-[#A5D6A7] text-white border-0">
                ✓ Using {activityLogs.length} logged activit
                {activityLogs.length === 1 ? "y" : "ies"}
              </Badge>
            )}
          </div>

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
          <div className="flex gap-4">
            <Button
              onClick={() => onNavigate("recommendations")}
              className="bg-[#A5D6A7] hover:bg-[#A5D6A7]/90 text-white"
            >
              View Recommendations
            </Button>
            <Button
              variant="outline"
              onClick={() => onNavigate("history")}
              className="border-[#4FC3F7] text-[#4FC3F7] hover:bg-[#4FC3F7]/10"
            >
              Save to History
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}