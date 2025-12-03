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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Label } from "./ui/label";
import { Badge } from "./ui/badge";
import { Loader2, Send, Sparkles, AlertCircle } from "lucide-react";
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
  const [selectedGroupId, setSelectedGroupId] = useState<string>("");
  const [analysisType, setAnalysisType] = useState<"summary" | "custom">("summary");
  const [customPrompt, setCustomPrompt] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [groupInfo, setGroupInfo] = useState<any>(null);

  const selectedGroup = groups.find(
    (g) => g.group_id.toString() === selectedGroupId,
  );

  const handleAnalyze = async () => {
    if (!selectedGroupId || loading || !token) return;

    if (typeof navigator !== "undefined" && !navigator.onLine) {
      setError("You are offline. Showing quick fallback summary instead.");
      setResponse(buildGroupFallbackAnalysis(selectedGroup));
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
        parseInt(selectedGroupId),
        analysisType === "custom" && customPrompt.trim()
          ? { customPrompt: customPrompt.trim() }
          : { analysisType: "summary" }
      );

      if (!result.response || result.response.trim().length < 40) {
        setError("AI returned limited insights. Displaying fallback summary.");
        setResponse(buildGroupFallbackAnalysis(selectedGroup));
        setGroupInfo(result.groupInfo);
        return;
      }

      setResponse(result.response);
      setGroupInfo(result.groupInfo);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to analyze group data");
      setResponse(buildGroupFallbackAnalysis(selectedGroup));
    } finally {
      setLoading(false);
    }
  };

  const examplePrompts = [
    "What are the key health trends in this group?",
    "Compare BMI distribution and identify outliers",
    "Analyze activity levels and their correlation with BMI",
    "Provide insights for research publication",
    "What interventions would benefit this group most?",
  ];

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold">AI-Powered Group Analysis</h3>
        <p className="text-sm text-gray-600 mt-1">
          Get AI-generated summaries and insights from your student group data for research purposes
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
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#4FC3F7]" />
              Analysis Configuration
            </CardTitle>
            <CardDescription>
              Select a group and choose analysis type
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Group Selection */}
            <div className="space-y-2">
              <Label htmlFor="group">Select Group</Label>
              <Select value={selectedGroupId} onValueChange={setSelectedGroupId}>
                <SelectTrigger id="group">
                  <SelectValue placeholder="Choose a group to analyze" />
                </SelectTrigger>
                <SelectContent>
                  {groups.map((group) => (
                    <SelectItem
                      key={group.group_id}
                      value={group.group_id.toString()}
                    >
                      {group.name} ({group.students} students)
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {selectedGroup && (
                <div className="flex gap-2 flex-wrap mt-2">
                  <Badge variant="outline">
                    {selectedGroup.students} students
                  </Badge>
                  {selectedGroup.avgBmi && (
                    <Badge variant="outline">
                      Avg BMI: {selectedGroup.avgBmi}
                    </Badge>
                  )}
                </div>
              )}
            </div>

            {/* Analysis Type */}
            <div className="space-y-2">
              <Label htmlFor="analysisType">Analysis Type</Label>
              <Select
                value={analysisType}
                onValueChange={(value: "summary" | "custom") =>
                  setAnalysisType(value)
                }
              >
                <SelectTrigger id="analysisType">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="summary">
                    Default Summary & Insights
                  </SelectItem>
                  <SelectItem value="custom">Custom Analysis</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Custom Prompt */}
            {analysisType === "custom" && (
              <div className="space-y-2">
                <Label htmlFor="customPrompt">Custom Analysis Request</Label>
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
                !selectedGroupId ||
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
                <p>Select a group and generate analysis to see results</p>
              </div>
            )}

            {response && (
              <div className="space-y-4">
                {groupInfo && (
                  <div className="flex gap-2 flex-wrap pb-4 border-b">
                    <Badge variant="outline">
                      Group: {groupInfo.groupId}
                    </Badge>
                    <Badge variant="outline">
                      Members: {groupInfo.memberCount}
                    </Badge>
                    <Badge variant="outline">
                      Metrics: {groupInfo.metricsCount}
                    </Badge>
                    <Badge variant="outline">
                      Type: {groupInfo.analysisType}
                    </Badge>
                  </div>
                )}
                <div className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-lg border border-gray-200 shadow-sm">
                  <div className="prose prose-sm max-w-none text-gray-700">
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
                      a.download = `group-analysis-${selectedGroupId}-${new Date().toISOString().split("T")[0]}.txt`;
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

      {/* Info Card */}
      <Card className="shadow-lg border-0 bg-gradient-to-br from-blue-50 to-white">
        <CardHeader>
          <CardTitle className="text-lg">ℹ️ About AI Analysis</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-gray-600">
          <p>
            The AI analysis tool provides comprehensive summaries and insights
            from your student group health metrics data. Use it for:
          </p>
          <ul className="list-disc list-inside space-y-1 text-xs text-gray-500 mt-2">
            <li>Research documentation and publications</li>
            <li>Identifying trends and patterns in student health data</li>
            <li>Generating insights for academic presentations</li>
            <li>Custom analysis based on specific research questions</li>
          </ul>
          <p className="text-xs text-gray-500 pt-2 border-t border-gray-200">
            All analysis is based on aggregated, anonymized group metrics.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

