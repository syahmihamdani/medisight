import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Lightbulb, Heart, Activity, Apple, TrendingUp, ArrowLeft, Save, Loader2 } from 'lucide-react';
import { api, RecommendationResponse } from '../lib/api';
import { useAuth } from '../context/AuthContext';

interface RecommendationsPageProps {
  onNavigate: (page: 'dashboard' | 'history' | 'recommendations' | 'settings') => void;
}

export function RecommendationsPage({ onNavigate }: RecommendationsPageProps) {
  const { token } = useAuth();
  const [data, setData] = useState<RecommendationResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!token) return;
    const fetchRecommendations = async () => {
      try {
        setLoading(true);
        setError('');
        const response = await api.getRecommendations(token);
        setData(response);
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError('Failed to load recommendations');
        }
      } finally {
        setLoading(false);
      }
    };
    fetchRecommendations();
  }, [token]);

  const handleSaveRecommendation = () => {
    alert('Recommendations saved to your profile!');
  };

  const sectionConfig = {
    activity: { icon: Activity, color: 'from-blue-400 to-blue-600', description: 'Improve your weekly movement and exercise routine.' },
    nutrition: { icon: Apple, color: 'from-green-400 to-green-600', description: 'Dial in your food choices to support your goals.' },
    lifestyle: { icon: Heart, color: 'from-pink-400 to-pink-600', description: 'Habits outside of the gym influence your progress.' }
  } as const;

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <Button
          variant="ghost"
          onClick={() => onNavigate('dashboard')}
          className="mb-4 text-[#4FC3F7] hover:bg-[#4FC3F7]/10"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Button>
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl mb-2 flex items-center gap-3">
              <Lightbulb className="w-8 h-8 text-yellow-500" />
              Your Health Recommendations
            </h1>
            <p className="text-gray-600">Personalized advice based on your health metrics</p>
          </div>
          <Button 
            onClick={handleSaveRecommendation}
            className="bg-[#4FC3F7] hover:bg-[#4FC3F7]/90 text-white"
          >
            <Save className="w-4 h-4 mr-2" />
            Save Recommendations
          </Button>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-12 text-gray-500 gap-3">
          <Loader2 className="w-5 h-5 animate-spin" />
          <span>Building your recommendations...</span>
        </div>
      ) : error ? (
        <Card className="mb-8 shadow-lg border-0 bg-red-50 border-red-100">
          <CardContent className="pt-6">
            <p className="text-red-600">{error}</p>
            <Button
              variant="link"
              className="text-[#4FC3F7] mt-2"
              onClick={() => onNavigate('dashboard')}
            >
              Go back to dashboard
            </Button>
          </CardContent>
        </Card>
      ) : data ? (
        <>
          {/* Status Overview */}
          <Card className="mb-8 shadow-lg border-0 bg-gradient-to-r from-orange-50 to-yellow-50">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                  <h3 className="mb-2 text-gray-600">Current Status</h3>
                  <div className="flex items-center gap-4">
                    <div>
                      <span className="text-sm text-gray-600">BMI: </span>
                      <span className="text-2xl">{data.status.bmi}</span>
                    </div>
                    <Badge className="bg-orange-500 text-white border-0 h-7">
                      {data.status.category}
                    </Badge>
                    <Badge variant="outline" className="border-yellow-600 text-yellow-700 h-7">
                      Risk: {data.status.riskLevel}
                    </Badge>
                  </div>
                </div>
                <div className="text-center p-4 bg-white rounded-lg">
                  <TrendingUp className="w-8 h-8 text-green-500 mx-auto mb-1" />
                  <p className="text-xs text-gray-600">BMR: {data.status.bmr} kcal</p>
                  <p className="text-xs text-gray-600">TEE: {data.status.tee} kcal</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recommendations Cards */}
          <div className="space-y-6">
            {data.recommendations.map((rec, index) => {
              const config = sectionConfig[rec.key as keyof typeof sectionConfig] || sectionConfig.activity;
              const Icon = config.icon;
              return (
                <Card key={index} className="shadow-lg border-0 overflow-hidden">
                  <div className={`h-2 bg-gradient-to-r ${config.color}`}></div>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${config.color} flex items-center justify-center`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      {rec.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-700">{config.description}</p>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h4 className="mb-3 text-sm text-gray-600">Recommended Actions:</h4>
                      <ul className="space-y-2">
                        {rec.suggestions.map((suggestion, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <div className="w-5 h-5 rounded-full bg-[#A5D6A7] flex items-center justify-center flex-shrink-0 mt-0.5">
                              <span className="text-white text-xs">✓</span>
                            </div>
                            <span className="text-sm text-gray-700">{suggestion}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </>
      ) : (
        <Card className="mb-8 shadow-lg border-0">
          <CardContent className="py-8 text-center text-gray-600">
            <p>No recommendations yet. Calculate and save your metrics to generate personalized guidance.</p>
          </CardContent>
        </Card>
      )}

      {/* Additional Resources */}
      <Card className="mt-8 shadow-lg border-0 bg-gradient-to-br from-[#4FC3F7]/10 to-[#A5D6A7]/10">
        <CardHeader>
          <CardTitle className="text-lg">Important Notes</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex gap-3">
            <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0">
              <span className="text-white text-xs">!</span>
            </div>
            <p className="text-sm text-gray-700">
              These recommendations are based on general health guidelines. Always consult with a healthcare professional before making significant changes to your diet or exercise routine.
            </p>
          </div>
          <div className="flex gap-3">
            <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0">
              <span className="text-white text-xs">✓</span>
            </div>
            <p className="text-sm text-gray-700">
              Consistency is key. Small, sustainable changes over time lead to better long-term results than drastic short-term measures.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Action Button */}
      <div className="mt-8 text-center">
        <Button
          onClick={() => onNavigate('dashboard')}
          variant="outline"
          className="border-[#4FC3F7] text-[#4FC3F7] hover:bg-[#4FC3F7]/10"
        >
          Return to Dashboard
        </Button>
      </div>
    </div>
  );
}
