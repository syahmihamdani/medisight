import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Lightbulb, Heart, Activity, Apple, TrendingUp, ArrowLeft, Save, Loader2, Zap, Award } from 'lucide-react';
import { api, RecommendationResponse } from '../lib/api';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../i18n';

interface RecommendationsPageProps {
  onNavigate: (page: 'dashboard' | 'history' | 'recommendations' | 'settings') => void;
}

// Read the freshest available metrics: localStorage (written on Calculate) wins over backend
// if both exist, because the auto-save may not have completed yet when the user navigates.
function getLocalMetrics(): { bmi: number; bmr: number; tee: number; bmiCategory: string } | null {
  try {
    const raw = localStorage.getItem('physimetric_metrics') || localStorage.getItem('medisight_metrics');
    if (!raw) return null;
    const m = JSON.parse(raw);
    if (m && typeof m.bmi === 'number' && typeof m.bmr === 'number' && typeof m.tee === 'number') {
      return { bmi: m.bmi, bmr: m.bmr, tee: m.tee, bmiCategory: m.bmiCategory ?? '' };
    }
  } catch { /* ignore */ }
  return null;
}

export function RecommendationsPage({ onNavigate }: RecommendationsPageProps) {
  const { token } = useAuth();
  const [data, setData] = useState<RecommendationResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  // Snapshot of local metrics (written by dashboard on Calculate)
  const [localMetrics] = useState(getLocalMetrics);
  const { t, lang } = useLanguage();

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
          if (err.message.includes("Session expired")) {
            console.error("Session expired on RecommendationsPage");
          }
        } else {
          setError('Failed to load recommendations');
        }
      } finally {
        setLoading(false);
      }
    };
    fetchRecommendations();
  }, [token]);

  const getBMIDetailedAdvice = (category: string) => {
    const cat = category.toLowerCase();
    if (lang === "id") {
      if (cat.includes('underweight') || cat.includes('kurang')) {
        return {
          title: "Fokus Kepadatan Nutrisi",
          advice: "Usahakan sedikit surplus kalori. Fokus pada makanan kaya protein dan karbohidrat kompleks. Sertakan latihan beban untuk membangun massa otot tanpa lemak.",
          color: "border-blue-200 bg-blue-50/50",
          iconColor: "text-blue-500",
          icon: TrendingUp
        };
      } else if (cat.includes('overweight') || cat.includes('berlebih')) {
        return {
          title: "Defisit Kalori Stabil",
          advice: "Fokus pada defisit berkelanjutan 300-500 kkal. Utamakan sayuran tinggi serat dan protein tanpa lemak agar tetap kenyang sambil meningkatkan pergerakan harian.",
          color: "border-orange-200 bg-orange-50/50",
          iconColor: "text-orange-500",
          icon: Activity
        };
      } else if (cat.includes('obese') || cat.includes('obesitas')) {
        return {
          title: "Dukungan Metabolisme",
          advice: "Fokus pada aktivitas berdampak rendah seperti jalan kaki atau berenang untuk melindungi sendi. Utamakan makanan utuh daripada makanan olahan.",
          color: "border-red-200 bg-red-50/50",
          iconColor: "text-red-500",
          icon: Heart
        };
      }
      return {
        title: "Pemeliharaan Sehat",
        advice: "Kerja bagus! Berat badan Anda berada dalam kisaran sehat. Fokus pada nutrisi beragam dan aktivitas fisik konsisten untuk mempertahankan keseimbangan ini.",
        color: "border-green-200 bg-green-50/50",
        iconColor: "text-green-500",
        icon: Award
      };
    }

    if (cat.includes('underweight')) {
      return {
        title: "Nutrient Density Focus",
        advice: "Aim for a slight caloric surplus. Focus on protein-rich foods and complex carbohydrates. Incorporate resistance training to build lean muscle mass.",
        color: "border-blue-200 bg-blue-50/50",
        iconColor: "text-blue-500",
        icon: TrendingUp
      };
    } else if (cat.includes('overweight')) {
      return {
        title: "Steady Caloric Deficit",
        advice: "Focus on a sustainable deficit of 300-500 kcal. Prioritize high-fiber vegetables and lean protein to stay satiated while increasing daily movement.",
        color: "border-orange-200 bg-orange-50/50",
        iconColor: "text-orange-500",
        icon: Activity
      };
    } else if (cat.includes('obese')) {
      return {
        title: "Metabolic Support",
        advice: "Focus on low-impact activities like walking or swimming to protect joints. Prioritize whole foods over processed ones and consider tracking your macro-nutrients.",
        color: "border-red-200 bg-red-50/50",
        iconColor: "text-red-500",
        icon: Heart
      };
    }
    return {
      title: "Healthy Maintenance",
      advice: "Great job! Your weight is in the healthy range. Focus on diverse nutrition and consistent physical activity to maintain this balance long-term.",
      color: "border-green-200 bg-green-50/50",
      iconColor: "text-green-500",
      icon: Award
    };
  };

  const getPALDetailedAdvice = (tee: number, bmr: number) => {
    const pal = tee / bmr;
    if (lang === "id") {
      if (pal < 1.4) {
        return {
          title: "Tingkatkan Langkah Harian",
          advice: "Aktivitas Anda saat ini minimal. Mulailah dengan menargetkan 7.000 langkah sehari. Perubahan kecil seperti naik tangga dapat meningkatkan laju metabolisme Anda secara signifikan.",
          color: "border-slate-200 bg-slate-50",
          iconColor: "text-slate-500"
        };
      } else if (pal < 1.7) {
        return {
          title: "Bangun Kekuatan Struktur",
          advice: "Anda aktif! Untuk mencapai tingkat berikutnya, gabungkan 2-3 sesi latihan kekuatan mingguan untuk meningkatkan sensitivitas insulin dan komposisi tubuh.",
          color: "border-cyan-200 bg-cyan-50",
          iconColor: "text-cyan-500"
        };
      }
      return {
        title: "Optimalkan Pemulihan",
        advice: "Anda sangat aktif! Pastikan Anda makan cukup untuk mendukung permintaan energi yang tinggi ini. Fokus pada kualitas tidur dan hari pemulihan aktif.",
        color: "border-purple-200 bg-purple-50",
        iconColor: "text-purple-500"
      };
    }

    if (pal < 1.4) {
      return {
        title: "Increase Daily Steps",
        advice: "Your current activity is minimal. Start by aiming for 7,000 steps daily. Small changes like taking the stairs can significantly boost your metabolic rate.",
        color: "border-slate-200 bg-slate-50",
        iconColor: "text-slate-500"
      };
    } else if (pal < 1.7) {
      return {
        title: "Build Structural Strength",
        advice: "You are active! To reach the next level, incorporate 2-3 sessions of strength training weekly to improve insulin sensitivity and body composition.",
        color: "border-cyan-200 bg-cyan-50",
        iconColor: "text-cyan-500"
      };
    }
    return {
      title: "Optimize Recovery",
      advice: "You are very active! Ensure you are eating enough to support this high energy demand. Focus on sleep quality and active recovery days.",
      color: "border-purple-200 bg-purple-50",
      iconColor: "text-purple-500"
    };
  };

  const sectionConfig = {
    activity: { icon: Activity, color: 'from-blue-400 to-blue-600', description: t("rec.activityDesc") },
    nutrition: { icon: Apple, color: 'from-green-400 to-green-600', description: t("rec.nutritionDesc") },
    lifestyle: { icon: Heart, color: 'from-pink-400 to-pink-600', description: t("rec.lifestyleDesc") }
  } as const;

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto animate-in fade-in duration-500">
      {/* Header */}
      <div className="mb-8">
        <Button
          variant="ghost"
          onClick={() => onNavigate('dashboard')}
          className="mb-4 text-[#4FC3F7] hover:bg-[#4FC3F7]/10 transition-all"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          {t("rec.backToDashboard")}
        </Button>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl mb-2 flex items-center gap-3">
              <Lightbulb className="w-8 h-8 text-yellow-500" />
              {t("rec.title")}
            </h1>
            <p className="text-gray-600">{t("rec.subtitle")}</p>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 text-gray-500 gap-4">
          <Loader2 className="w-8 h-8 animate-spin text-[#4FC3F7]" />
          <span className="font-medium">{t("rec.loading")}</span>
        </div>
      ) : error ? (
        <Card className="mb-8 shadow-lg border-0 bg-red-50 border-red-100">
          <CardContent className="pt-6">
            <p className="text-red-600 font-medium">{error}</p>
            <Button
              variant="link"
              className="text-[#4FC3F7] mt-2 p-0 h-auto"
              onClick={() => onNavigate('dashboard')}
            >
              {t("rec.goBack")}
            </Button>
          </CardContent>
        </Card>
      ) : data ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-20 items-start">
          <div className="lg:col-span-1 space-y-8 p-6 bg-slate-50/50 rounded-3xl border border-slate-100">
            {/* Status & Detailed Insights */}
            <Card className="shadow-lg border-0 bg-white overflow-hidden">
              <CardHeader className="bg-slate-50 border-b border-slate-100">
                <CardTitle className="text-lg">{t("rec.healthInsights")}</CardTitle>
              </CardHeader>
              <CardContent className="pt-6 space-y-6">
                {/* BMI Insight — prefer localStorage metrics for real-time accuracy */}
                {(() => {
                  const effectiveBmi = localMetrics?.bmi ?? data.status.bmi;
                  const effectiveCategory = localMetrics?.bmiCategory ?? data.status.category;
                  const insight = getBMIDetailedAdvice(effectiveCategory);
                  const InsightIcon = insight.icon;
                  return (
                    <div className={`p-5 rounded-2xl border-l-4 ${insight.color} transition-all hover:scale-[1.02]`}>
                      <div className="flex items-center gap-3 mb-3">
                        <InsightIcon className={`w-5 h-5 ${insight.iconColor}`} />
                        <h4 className="font-bold text-gray-800">{insight.title}</h4>
                      </div>
                      <p className="text-xs text-gray-600 leading-relaxed">{insight.advice}</p>
                      <div className="mt-3 flex items-center justify-between gap-2">
                        <span className="text-[10px] font-bold text-gray-400 uppercase">BMI: {effectiveBmi}</span>
                        <Badge variant="secondary" className="text-[10px] px-2 py-0 h-5 bg-white border border-gray-100">{effectiveCategory}</Badge>
                      </div>
                    </div>
                  );
                })()}

                {/* PAL Insight — prefer localStorage metrics for real-time accuracy */}
                {(() => {
                  const effectiveTee = localMetrics?.tee ?? data.status.tee;
                  const effectiveBmr = localMetrics?.bmr ?? data.status.bmr;
                  const pal = effectiveTee / effectiveBmr;
                  const insight = getPALDetailedAdvice(effectiveTee, effectiveBmr);
                  const palCategory = pal < 1.4 ? t("level.sedentary") : pal < 1.6 ? t("level.lightlyActive") : pal < 1.9 ? t("level.moderatelyActive") : t("level.veryActive");
                  const palColor = pal < 1.4 ? "text-red-600 bg-red-50" : pal < 1.6 ? "text-green-600 bg-green-50" : pal < 1.9 ? "text-green-700 bg-green-100" : "text-purple-600 bg-purple-50";

                  return (
                    <div className={`p-5 rounded-2xl border-l-4 ${insight.color} transition-all hover:scale-[1.02]`}>
                      <div className="flex items-center gap-3 mb-3">
                        <Zap className={`w-5 h-5 ${insight.iconColor}`} />
                        <h4 className="font-bold text-gray-800">{insight.title}</h4>
                      </div>
                      <p className="text-xs text-gray-600 leading-relaxed">{insight.advice}</p>
                      <div className="mt-3 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-bold text-gray-400 uppercase">PAL: {pal.toFixed(2)}</span>
                        </div>
                        <Badge className={`text-[10px] px-2 py-0 h-5 border-0 font-bold ${palColor}`}>{palCategory}</Badge>
                      </div>
                    </div>
                  );
                })()}
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-2 space-y-8">
            {/* Recommendations Cards */}
            <div className="space-y-6">
              {data.recommendations.map((rec, index) => {
                const config = sectionConfig[rec.key as keyof typeof sectionConfig] || sectionConfig.activity;
                const Icon = config.icon;
                return (
                  <Card key={index} className="shadow-lg border-0 overflow-hidden group hover:shadow-xl transition-all duration-300">
                    <div className={`h-1.5 bg-gradient-to-r ${config.color}`}></div>
                    <CardHeader className="pb-2">
                      <CardTitle className="flex items-center gap-4 text-xl">
                        <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${config.color} flex items-center justify-center shadow-md group-hover:scale-110 transition-transform`}>
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        {rec.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-gray-600 leading-relaxed">{config.description}</p>
                      <div className="bg-gray-50 rounded-3xl p-8 md:p-10 border border-gray-100 shadow-inner">
                        <h4 className="mb-6 text-sm font-bold uppercase tracking-widest text-gray-400 flex items-center gap-2">
                          <Zap className="w-4 h-4 text-yellow-500" />
                          {t("rec.actionPlan")}
                        </h4>
                        <ul className="space-y-4">
                          {rec.suggestions.map((suggestion, idx) => (
                            <li key={idx} className="flex items-start gap-4 group">
                              <div className="w-7 h-7 rounded-full bg-white shadow-sm flex items-center justify-center flex-shrink-0 mt-0.5 border border-gray-100 group-hover:border-green-200 transition-colors">
                                <span className="text-green-500 text-sm font-bold">✓</span>
                              </div>
                              <span className="text-base text-gray-700 leading-relaxed">{suggestion}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        <Card className="mb-8 shadow-lg border-0">
          <CardContent className="py-20 text-center text-gray-500">
            <p className="mb-4">{t("rec.noMetrics")}</p>
            <Button
              onClick={() => onNavigate('dashboard')}
              style={{ backgroundColor: '#4FC3F7' }}
              className="text-white rounded-full px-6"
            >
              {t("rec.startMeasuring")}
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
