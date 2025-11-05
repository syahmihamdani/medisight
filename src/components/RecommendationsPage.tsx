import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Lightbulb, Heart, Activity, Apple, TrendingUp, ArrowLeft, Save } from 'lucide-react';

interface RecommendationsPageProps {
  onNavigate: (page: 'dashboard' | 'history' | 'recommendations' | 'settings') => void;
}

export function RecommendationsPage({ onNavigate }: RecommendationsPageProps) {
  // Mock data - in real app this would come from AI module based on user's metrics
  const userStatus = {
    bmi: 26.3,
    category: 'Overweight',
    riskLevel: 'Medium'
  };

  const recommendations = [
    {
      icon: Activity,
      title: 'Physical Activity',
      description: 'Your BMI is in the overweight category. Regular physical activity can help you achieve a healthier weight.',
      suggestions: [
        'Start with 30 minutes of brisk walking 5 times a week',
        'Gradually increase intensity with jogging or cycling',
        'Include strength training exercises 2-3 times per week',
        'Take the stairs instead of elevators when possible'
      ],
      color: 'from-blue-400 to-blue-600'
    },
    {
      icon: Apple,
      title: 'Nutrition & Diet',
      description: 'Balanced nutrition is key to maintaining a healthy weight and improving overall health.',
      suggestions: [
        'Reduce daily calorie intake by 500 kcal for gradual weight loss',
        'Increase intake of fruits, vegetables, and whole grains',
        'Limit processed foods, sugary drinks, and high-fat snacks',
        'Stay hydrated - drink at least 8 glasses of water daily'
      ],
      color: 'from-green-400 to-green-600'
    },
    {
      icon: Heart,
      title: 'Lifestyle Changes',
      description: 'Small lifestyle modifications can make a significant difference in your health journey.',
      suggestions: [
        'Aim for 7-8 hours of quality sleep each night',
        'Practice stress management through meditation or yoga',
        'Track your progress weekly to stay motivated',
        'Consider consulting a nutritionist for personalized advice'
      ],
      color: 'from-pink-400 to-pink-600'
    }
  ];

  const handleSaveRecommendation = () => {
    alert('Recommendations saved to your profile!');
  };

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

      {/* Status Overview */}
      <Card className="mb-8 shadow-lg border-0 bg-gradient-to-r from-orange-50 to-yellow-50">
        <CardContent className="pt-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h3 className="mb-2 text-gray-600">Current Status</h3>
              <div className="flex items-center gap-4">
                <div>
                  <span className="text-sm text-gray-600">BMI: </span>
                  <span className="text-2xl">{userStatus.bmi}</span>
                </div>
                <Badge className="bg-orange-500 text-white border-0 h-7">
                  {userStatus.category}
                </Badge>
                <Badge variant="outline" className="border-yellow-600 text-yellow-700 h-7">
                  Risk: {userStatus.riskLevel}
                </Badge>
              </div>
            </div>
            <div className="text-center p-4 bg-white rounded-lg">
              <TrendingUp className="w-8 h-8 text-green-500 mx-auto mb-1" />
              <p className="text-xs text-gray-600">Target: Normal BMI</p>
              <p className="text-sm">(18.5 - 24.9)</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recommendations Cards */}
      <div className="space-y-6">
        {recommendations.map((rec, index) => (
          <Card key={index} className="shadow-lg border-0 overflow-hidden">
            <div className={`h-2 bg-gradient-to-r ${rec.color}`}></div>
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${rec.color} flex items-center justify-center`}>
                  <rec.icon className="w-6 h-6 text-white" />
                </div>
                {rec.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700">{rec.description}</p>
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
        ))}
      </div>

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
