import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Badge } from "./ui/badge";
import { Loader2, Sparkles, AlertCircle, Search } from "lucide-react";
import { api, LecturerGroupSummary } from "../lib/api";
import { useAuth } from "../context/AuthContext";
import { Alert, AlertDescription } from "./ui/alert";
import { buildGroupFallbackAnalysis } from "../utils/aiFallbacks";
import { formatAIResponse } from "../utils/formatAIResponse";
import { useLanguage } from "../i18n";

interface GroupAnalysisAIProps {
  groups: LecturerGroupSummary[];
}

export function GroupAnalysisAI({ groups }: GroupAnalysisAIProps) {
  const { token } = useAuth();
  const { t } = useLanguage();
  const [selectedGroupIds, setSelectedGroupIds] = useState<string[]>([]);
  const [analysisType, setAnalysisType] = useState<"summary" | "custom">("summary");
  const [customPrompt, setCustomPrompt] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [groupInfo, setGroupInfo] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const selectedGroups = groups.filter((g) =>
    selectedGroupIds.includes(g.group_id.toString())
  );

  const filteredGroups = groups.filter(g =>
    g.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalSelectedStudents = selectedGroups.reduce((acc, g) => acc + g.students, 0);

  const handleToggleGroup = (groupId: string) => {
    setSelectedGroupIds(prev =>
      prev.includes(groupId)
        ? prev.filter(id => id !== groupId)
        : [...prev, groupId]
    );
  };

  const handleAnalyze = async () => {
    if (selectedGroupIds.length === 0 || loading || !token) return;

    if (typeof navigator !== "undefined" && !navigator.onLine) {
      setError("You are offline. Showing quick fallback summary instead.");
      setResponse(buildGroupFallbackAnalysis(selectedGroups[0]));
      setGroupInfo(null);
      return;
    }

    setLoading(true);
    setError("");
    setResponse("");
    setGroupInfo(null);

    try {
      const result = await api.analyzeGroupData(
        token,
        selectedGroupIds.map(id => parseInt(id)),
        analysisType === "custom" && customPrompt.trim()
          ? { customPrompt: customPrompt.trim() }
          : { analysisType: "summary" }
      );

      if (!result.response || result.response.trim().length < 40) {
        setError("AI returned limited insights. Displaying fallback summary.");
        setResponse(buildGroupFallbackAnalysis(selectedGroups[0]));
        setGroupInfo(result.groupInfo);
        return;
      }

      setResponse(result.response);
      setGroupInfo(result.groupInfo);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to analyze group data");
      setResponse(buildGroupFallbackAnalysis(selectedGroups[0]));
    } finally {
      setLoading(false);
    }
  };

  const examplePrompts = [
    "What are the key health trends across these groups?",
    "Compare BMI distribution between these cohorts",
    "Identify outliers and common patterns across all groups",
    "Analyze activity levels and their correlation with BMI",
    "What interventions would benefit these specific groups most?",
  ];

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold">{t("aiGroup.title")}</h3>
        <p className="text-sm text-gray-600 mt-1">
          {t("aiGroup.desc")}
        </p>
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Section */}
        <Card className="shadow-lg border-0 bg-white">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Sparkles className="w-5 h-5 text-[#4FC3F7]" />
              {t("aiGroup.selectCohort")}
            </CardTitle>
            <CardDescription>
              {t("aiGroup.selectAtLeastOne")}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            {/* Group Selection */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <Label className="text-sm font-medium">{t("nav.groups")}</Label>
                <div className="flex gap-3">
                  <button
                    onClick={() => setSelectedGroupIds(selectedGroupIds.length === groups.length ? [] : groups.map(g => g.group_id.toString()))}
                    className="text-xs text-[#4FC3F7] hover:underline"
                  >
                    {selectedGroupIds.length === groups.length ? "Deselect All" : "Select All"}
                  </button>
                </div>
              </div>

              {groups.length > 5 && (
                <div className="relative">
                  <Input
                    placeholder={t("aiGroup.searchCohorts")}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="h-8 text-xs pl-8"
                  />
                  <Search className="absolute left-2.5 top-2 h-3.5 w-3.5 text-gray-400" />
                </div>
              )}

              <div className="max-h-60 overflow-y-auto border rounded-lg p-1.5 space-y-1 bg-gray-50/30">
                {filteredGroups.length > 0 ? (
                  filteredGroups.map((group) => (
                    <label
                      key={group.group_id}
                      className={`flex items-start p-2.5 px-3 rounded-md cursor-pointer transition-colors gap-4 ${selectedGroupIds.includes(group.group_id.toString())
                        ? 'bg-[#4FC3F7]/10 border-[#4FC3F7]/30 border'
                        : 'hover:bg-gray-100 border border-transparent'
                        }`}
                    >
                      <input
                        type="checkbox"
                        className="rounded border-gray-300 text-[#4FC3F7] focus:ring-[#4FC3F7] h-4 w-4 mt-1 shrink-0"
                        checked={selectedGroupIds.includes(group.group_id.toString())}
                        onChange={() => handleToggleGroup(group.group_id.toString())}
                      />
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium truncate">{group.name}</div>
                        <div className="text-[10px] text-gray-500">{group.students} {t("nav.students").toLowerCase()}</div>
                      </div>
                    </label>
                  ))
                ) : (
                  <div className="text-center py-6 text-xs text-gray-500">No groups found</div>
                )}
              </div>

              {selectedGroups.length > 0 && (
                <div className="flex gap-2 flex-wrap pt-1">
                  <Badge variant="outline" className="bg-white text-[10px] py-0">
                    {selectedGroups.length} selected
                  </Badge>
                  <Badge variant="outline" className="bg-white text-[10px] py-0">
                    {t("aiGroup.selectedStudentsCount", { count: totalSelectedStudents })}
                  </Badge>
                </div>
              )}
            </div>

            {/* Analysis Type */}
            <div className="space-y-2">
              <Label htmlFor="analysisType">{t("aiGroup.analysisType")}</Label>
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant={analysisType === "summary" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setAnalysisType("summary")}
                  className={analysisType === "summary" ? "bg-[#4FC3F7] text-white" : ""}
                >
                  {t("aiGroup.overallSummary")}
                </Button>
                <Button
                  type="button"
                  variant={analysisType === "custom" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setAnalysisType("custom")}
                  className={analysisType === "custom" ? "bg-[#4FC3F7] text-white" : ""}
                >
                  {t("aiGroup.customPrompt")}
                </Button>
              </div>
            </div>

            {analysisType === "custom" && (
              <div className="space-y-2">
                <Textarea
                  placeholder={t("aiGroup.customPromptPlaceholder")}
                  value={customPrompt}
                  onChange={(e) => setCustomPrompt(e.target.value)}
                  rows={3}
                  className="text-sm"
                />
                <p className="text-xs text-gray-400">{t("aiGroup.sampleQueries")}</p>
                <div className="space-y-1">
                  {examplePrompts.slice(0, 3).map((prompt, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setCustomPrompt(prompt)}
                      className="text-xs text-left text-[#4FC3F7] hover:underline block truncate w-full"
                    >
                      • {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <Button
              onClick={handleAnalyze}
              disabled={selectedGroupIds.length === 0 || loading}
              className="w-full bg-[#4FC3F7] hover:bg-[#4FC3F7]/90 text-white"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  {t("aiGroup.generating")}
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 mr-2" />
                  {t("aiGroup.runAnalysis")}
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Results Section */}
        <Card className="shadow-lg border-0 bg-white min-h-[400px] flex flex-col">
          <CardHeader className="pb-3 border-b">
            <CardTitle className="text-lg flex items-center justify-between">
              <span>{t("aiGroup.insightsTitle")}</span>
              {groupInfo && (
                <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                  {groupInfo.studentCount} students
                </Badge>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4 flex-1 flex flex-col justify-between">
            {loading ? (
              <div className="flex-1 flex flex-col items-center justify-center text-gray-400 py-12">
                <Loader2 className="w-8 h-8 animate-spin text-[#4FC3F7] mb-3" />
                <p className="text-sm font-medium">{t("aiGroup.generating")}</p>
              </div>
            ) : response ? (
              <div className="prose prose-sm max-w-none space-y-4">
                {formatAIResponse(response)}
              </div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-gray-400 py-12">
                <Sparkles className="w-12 h-12 mb-3 text-gray-200" />
                <p className="text-sm text-gray-500 font-medium">No analysis generated yet</p>
                <p className="text-xs text-gray-400 mt-1 max-w-xs text-center">
                  Select one or more cohorts on the left and click "Run AI Analysis"
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
