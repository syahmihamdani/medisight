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

interface GroupAnalysisAIProps {
  groups: LecturerGroupSummary[];
}

export function GroupAnalysisAI({ groups }: GroupAnalysisAIProps) {
  const { token } = useAuth();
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
        <h3 className="text-xl font-semibold">AI-Powered Group Analysis</h3>
        <p className="text-sm text-gray-600 mt-1">
          Get AI-generated summaries and insights from multiple student groups for research purposes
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
              Analysis Configuration
            </CardTitle>
            <CardDescription>
              Select one or more groups for comparative analysis
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            {/* Group Selection */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <Label className="text-sm font-medium">Select Groups</Label>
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
                    placeholder="Search groups..."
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
                        <div className="text-[10px] text-gray-500">{group.students} students</div>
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
                    {totalSelectedStudents} students total
                  </Badge>
                </div>
              )}
            </div>

            {/* Analysis Type */}
            <div className="space-y-2">
              <Label htmlFor="analysisType">Analysis Type</Label>
              <div className="flex gap-2">
                <Button
                  variant={analysisType === "summary" ? "default" : "outline"}
                  onClick={() => setAnalysisType("summary")}
                  className={analysisType === "summary" ? "bg-[#4FC3F7] hover:bg-[#29B6F6] flex-1" : "flex-1"}
                  size="sm"
                >
                  Standard Summary
                </Button>
                <Button
                  variant={analysisType === "custom" ? "default" : "outline"}
                  onClick={() => setAnalysisType("custom")}
                  className={analysisType === "custom" ? "bg-[#4FC3F7] hover:bg-[#29B6F6] flex-1" : "flex-1"}
                  size="sm"
                >
                  Custom Analysis
                </Button>
              </div>
            </div>

            {/* Custom Prompt */}
            {analysisType === "custom" && (
              <div className="space-y-2">
                <Label htmlFor="customPrompt">Custom Analysis</Label>
                <Textarea
                  id="customPrompt"
                  value={customPrompt}
                  onChange={(e) => setCustomPrompt(e.target.value)}
                  placeholder="Describe what you want the AI to analyze or focus on..."
                  rows={4}
                  className="resize-none"
                />
                <div className="space-y-1">
                  <p className="text-xs text-gray-500">Example prompts:</p>
                  {examplePrompts.slice(0, 3).map((prompt, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCustomPrompt(prompt)}
                      className="block w-full text-left text-xs p-2 rounded border border-gray-200 hover:border-[#4FC3F7] hover:bg-[#4FC3F7]/5 transition-colors"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <Button
              onClick={handleAnalyze}
              disabled={
                selectedGroupIds.length === 0 ||
                loading ||
                (analysisType === "custom" && !customPrompt.trim())
              }
              className="w-full bg-[#4FC3F7] hover:bg-[#29B6F6]"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 mr-2" />
                  Generate Analysis
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Output Section */}
        <Card className="shadow-lg border-0 bg-white">
          <CardHeader>
            <CardTitle>Analysis Results</CardTitle>
            <CardDescription>
              {groupInfo
                ? `Analysis for ${groupInfo.memberCount} members`
                : "Results will appear here"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {loading && (
              <div className="flex flex-col items-center justify-center py-12 text-gray-500">
                <Loader2 className="w-8 h-8 animate-spin text-[#4FC3F7] mb-4" />
                <p>AI is analyzing the group data...</p>
                <p className="text-sm mt-2">This may take a few moments</p>
              </div>
            )}

            {!loading && !response && (
              <div className="text-center py-12 text-gray-500">
                <Sparkles className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                <p>Select groups and generate analysis to see results</p>
              </div>
            )}

            {response && (
              <div className="space-y-4">
                {groupInfo && (
                  <div className="flex gap-2 flex-wrap pb-4 border-b">
                    <Badge variant="outline" className="text-[10px]">
                      Groups: {groupInfo.groupNames}
                    </Badge>
                    <Badge variant="outline" className="text-[10px]">
                      Members: {groupInfo.memberCount}
                    </Badge>
                    <Badge variant="outline" className="text-[10px]">
                      Metrics: {groupInfo.metricsCount}
                    </Badge>
                  </div>
                )}
                <div className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-lg border border-gray-200 shadow-sm">
                  <div className="prose prose-sm max-w-none text-gray-700 text-justify">
                    {formatAIResponse(response)}
                  </div>
                </div>
                <div className="pt-4 border-t">
                  <Button
                    variant="outline"
                    onClick={() => {
                      const blob = new Blob([response], { type: "text/plain" });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement("a");
                      a.href = url;
                      a.download = `group-analysis-${selectedGroupIds.join("-")}-${new Date().toISOString().split("T")[0]}.txt`;
                      a.click();
                      URL.revokeObjectURL(url);
                    }}
                    className="w-full"
                  >
                    Download Analysis
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
