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
import { Badge } from "./ui/badge";
import { Loader2, Send, MessageCircle, AlertCircle } from "lucide-react";
import { api, ConversationMessage } from "../lib/api";
import { useAuth } from "../context/AuthContext";
import { Alert, AlertDescription } from "./ui/alert";
import { buildUserFallbackAdvice } from "../utils/aiFallbacks";
import { formatAIResponse } from "../utils/formatAIResponse";

function getLocalMetrics(): { bmi: number; bmr: number; tee: number; bmiCategory: string } | null {
  try {
    const raw = localStorage.getItem('medisight_metrics');
    if (!raw) return null;
    const m = JSON.parse(raw);
    if (m && typeof m.bmi === 'number' && typeof m.bmr === 'number' && typeof m.tee === 'number') {
      return { bmi: m.bmi, bmr: m.bmr, tee: m.tee, bmiCategory: m.bmiCategory ?? '' };
    }
  } catch { /* ignore */ }
  return null;
}

interface HealthAIAssistantProps {
  onNavigate: (page: "dashboard" | "history" | "recommendations" | "settings") => void;
}

interface Message {
  role: "user" | "assistant";
  content: string;
  metricsUsed?: any;
}

export function HealthAIAssistant({ onNavigate }: HealthAIAssistantProps) {
  const { token } = useAuth();
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [hasAskedFirstQuestion, setHasAskedFirstQuestion] = useState(false);
  const [localMetrics] = useState(getLocalMetrics);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedQuestion = question.trim();
    if (!trimmedQuestion || loading || !token) return;

    const userMessage: Message = {
      role: "user",
      content: trimmedQuestion,
    };

    if (typeof navigator !== "undefined" && !navigator.onLine) {
      const fallbackMessage: Message = {
        role: "assistant",
        content: buildUserFallbackAdvice(trimmedQuestion),
      };
      setMessages((prev) => [...prev, userMessage, fallbackMessage]);
      setQuestion("");
      setHasAskedFirstQuestion(true);
      return;
    }

    // Add user message to chat
    setMessages((prev) => [...prev, userMessage]);
    setHasAskedFirstQuestion(true);
    setLoading(true);
    setError("");
    const currentQuestion = trimmedQuestion;
    setQuestion("");

    const conversationHistory: ConversationMessage[] = [...messages, userMessage]
      .slice(-6)
      .map((msg) => ({
        role: msg.role,
        content: msg.content,
      }));

    try {
      const response = await api.askHealthQuestion(
        token,
        currentQuestion,
        conversationHistory,
      );
      
      const assistantMessage: Message = {
        role: "assistant",
        content: response.response,
        metricsUsed: response.metricsUsed,
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to get AI response");
      const fallbackMessage: Message = {
        role: "assistant",
        content: buildUserFallbackAdvice(currentQuestion),
      };
      setMessages((prev) => [...prev, fallbackMessage]);
    } finally {
      setLoading(false);
    }
  };

  const exampleQuestions = [
    "What does my BMI mean for my health?",
    "How can I improve my activity level?",
    "What's a healthy calorie intake for me?",
    "Should I be concerned about my metrics?",
    "How does my TEE compare to recommendations?",
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 md:px-8 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Health AI Assistant
        </h1>
        <p className="text-gray-600">
          Ask questions about your health metrics and get personalized advice
          based on your calculated BMI, BMR, TEE, and activity levels.
        </p>
      </div>

      {error && (
        <Alert variant="destructive" className="mb-6">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chat Area */}
        <div className="lg:col-span-2 space-y-4">
          <Card className="shadow-lg border-0 bg-white">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageCircle className="w-5 h-5 text-[#4FC3F7]" />
                Chat with AI Assistant
              </CardTitle>
              <CardDescription>
                Your questions will be answered based on your latest health metrics
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Messages */}
              <div className="space-y-4 min-h-[400px] max-h-[500px] overflow-y-auto pr-2">
                {messages.length === 0 && !hasAskedFirstQuestion && (
                  <div className="text-center py-12 text-gray-500">
                    <MessageCircle className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                    <p className="mb-2">Start a conversation about your health</p>
                    <p className="text-sm">Ask questions like:</p>
                    <ul className="text-sm mt-2 space-y-1">
                      {exampleQuestions.slice(0, 3).map((q, idx) => (
                        <li key={idx} className="text-gray-400">• {q}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {messages.map((message, idx) => (
                  <div
                    key={idx}
                    className={`flex ${
                      message.role === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-[80%] rounded-lg p-4 ${
                        message.role === "user"
                          ? "bg-[#4FC3F7] text-white"
                          : "bg-white text-gray-900 border border-gray-200 shadow-sm"
                      }`}
                    >
                      {message.role === "user" ? (
                        <p className="whitespace-pre-wrap">{message.content}</p>
                      ) : (
                        <div className="prose prose-sm max-w-none">
                          {formatAIResponse(message.content)}
                        </div>
                      )}
                      {message.metricsUsed && message.role === "assistant" && (
                        <div className="mt-3 pt-3 border-t border-gray-200 flex flex-wrap gap-2">
                          <Badge variant="outline" className="text-xs bg-blue-50 border-blue-200">
                            BMI: {message.metricsUsed.bmi}
                          </Badge>
                          <Badge variant="outline" className="text-xs bg-green-50 border-green-200">
                            {message.metricsUsed.bmiCategory}
                          </Badge>
                          <Badge variant="outline" className="text-xs bg-purple-50 border-purple-200">
                            TEE: {message.metricsUsed.tee} kcal/day
                          </Badge>
                        </div>
                      )}
                    </div>
                  </div>
                ))}

                {loading && (
                  <div className="flex justify-start">
                    <div className="bg-gray-100 rounded-lg p-4 flex items-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin text-[#4FC3F7]" />
                      <span className="text-gray-600">AI is thinking...</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Input Form */}
              <form onSubmit={handleSubmit} className="space-y-2">
                <Textarea
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  placeholder="Ask a question about your health metrics..."
                  rows={3}
                  className="resize-none"
                  disabled={loading}
                />
                <div className="flex justify-between items-center">
                  <p className="text-xs text-gray-500">
                    Responses are based on your latest calculated metrics
                  </p>
                  <Button
                    type="submit"
                    disabled={!question.trim() || loading}
                    className="bg-[#4FC3F7] hover:bg-[#29B6F6]"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2" />
                        Send
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Current Metrics Card */}
          {localMetrics && (() => {
            const pal = localMetrics.tee / localMetrics.bmr;
            const palLabel = pal < 1.4 ? "Sedentary" : pal < 1.6 ? "Lightly Active" : pal < 1.9 ? "Moderately Active" : "Very Active";
            const palColor = pal < 1.4 ? "text-red-600" : pal < 1.6 ? "text-green-600" : pal < 1.9 ? "text-green-700" : "text-purple-600";
            return (
              <Card className="shadow-lg border-0 bg-gradient-to-br from-[#4FC3F7]/10 to-white">
                <CardHeader>
                  <CardTitle className="text-sm">Your Current Metrics</CardTitle>
                  <CardDescription className="text-xs">Data used for AI responses</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">BMI</span>
                    <span className="font-bold">{localMetrics.bmi} <span className="font-normal text-gray-400">({localMetrics.bmiCategory})</span></span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">BMR</span>
                    <span className="font-bold">{localMetrics.bmr} <span className="font-normal text-gray-400">kcal</span></span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">TEE</span>
                    <span className="font-bold">{localMetrics.tee} <span className="font-normal text-gray-400">kcal</span></span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Activity</span>
                    <span className={`font-bold ${palColor}`}>{palLabel}</span>
                  </div>
                </CardContent>
              </Card>
            );
          })()}
          {/* Quick Actions */}
          <Card className="shadow-lg border-0 bg-gradient-to-br from-[#4FC3F7]/10 to-white">
            <CardHeader>
              <CardTitle className="text-lg">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button
                variant="outline"
                className="w-full justify-start h-11 border-[#4FC3F7]/30 hover:bg-[#4FC3F7]/10"
                onClick={() => onNavigate("dashboard")}
              >
                Back to Dashboard
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start h-11 border-[#A5D6A7]/30 hover:bg-[#A5D6A7]/10"
                onClick={() => onNavigate("recommendations")}
              >
                View Recommendations
              </Button>
            </CardContent>
          </Card>

          {/* Example Questions */}
          <Card className="shadow-lg border-0 bg-gradient-to-br from-blue-50 to-white">
            <CardHeader>
              <CardTitle className="text-lg">Example Questions</CardTitle>
              <CardDescription>Click to ask</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              {exampleQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    if (!loading) {
                      setQuestion(q);
                    }
                  }}
                  className="w-full text-left text-sm p-3 rounded-lg border border-gray-200 hover:border-[#4FC3F7] hover:bg-[#4FC3F7]/5 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={loading}
                >
                  {q}
                </button>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

