import { useEffect, useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { ArrowLeft, Calendar, TrendingUp, TrendingDown, Loader2, ChevronLeft, ChevronRight } from 'lucide-react';
import { api, MetricRecord } from '../lib/api';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../i18n';

function getLocalMetrics() {
  try {
    const raw = localStorage.getItem('physimetric_metrics') || localStorage.getItem('medisight_metrics');
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

interface HistoryPageProps {
  onNavigate: (page: 'dashboard' | 'history' | 'recommendations' | 'settings') => void;
}

export function HistoryPage({ onNavigate }: HistoryPageProps) {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [historyData, setHistoryData] = useState<MetricRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const { token } = useAuth();
  const [localMetrics] = useState(getLocalMetrics);
  const { t } = useLanguage();

  useEffect(() => {
    if (!token) return;
    const fetchHistory = async () => {
      try {
        setLoading(true);
        setError('');
        const response = await api.getMetrics(token);
        setHistoryData(response.metrics);
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message);
          if (err.message.includes("Session expired")) {
            console.error("Session expired on HistoryPage");
          }
        } else {
          setError('Failed to load history');
        }
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, [token]);

  const levelMap: Record<string, string> = {
    sedentary: t("level.sedentary"),
    light: t("level.lightlyActive"),
    moderate: t("level.moderatelyActive"),
    very_active: t("level.veryActive"),
  };

  const categoryMap: Record<string, string> = {
    Underweight: t("bmi.underweight"),
    Normal: t("bmi.normal"),
    Overweight: t("bmi.overweight"),
    Obese: t("bmi.obese"),
  };

  const formattedHistory = useMemo(
    () => {
      let combined = historyData.map((metric) => ({
        id: metric.metric_id,
        date: new Date(metric.recorded_at).toLocaleString([], { 
          year: 'numeric', 
          month: 'short', 
          day: 'numeric', 
          hour: '2-digit', 
          minute: '2-digit' 
        }),
        bmi: metric.bmi,
        bmr: metric.bmr,
        tee: metric.tee,
        activity: levelMap[metric.activity_level] || metric.activity_level,
        status: categoryMap[metric.bmi_category] || metric.bmi_category,
        rawStatus: metric.bmi_category,
        rawDate: metric.recorded_at,
      }));

      return combined;
    },
    [historyData, t],
  );

  const filteredData = useMemo(() => {
    return formattedHistory.filter((record) => {
      const recordDate = record.rawDate.split('T')[0];
      if (startDate && recordDate < startDate) return false;
      if (endDate && recordDate > endDate) return false;
      return true;
    });
  }, [formattedHistory, startDate, endDate]);

  useEffect(() => {
    setCurrentPage(1);
  }, [startDate, endDate]);

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredData.slice(start, start + itemsPerPage);
  }, [filteredData, currentPage]);

  const chartData = useMemo(() => {
    return [...filteredData]
      .reverse()
      .map(item => {
        const dateObj = new Date(item.rawDate);
        return {
          date: item.date,
          displayDate: dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
          BMI: item.bmi,
          BMR: item.bmr / 100,
          TEE: item.tee / 100,
        };
      });
  }, [filteredData]);

  const latestBMI = formattedHistory[0]?.bmi ?? 0;
  const hasData = formattedHistory.length > 0;

  const getBmiCategoryLabel = (cat: string) => categoryMap[cat] || cat;

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto animate-in fade-in duration-500">
      <div className="mb-10">
        <Button
          variant="ghost"
          onClick={() => onNavigate('dashboard')}
          className="mb-6 text-[#4FC3F7] hover:bg-[#4FC3F7]/10 p-0"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          {t("history.backToDashboard")}
        </Button>
        <div className="flex items-center justify-between flex-wrap gap-6">
          <div>
            <h1 className="text-3xl mb-1 flex items-center gap-3 font-bold text-slate-800">
              <TrendingUp className="w-8 h-8 text-[#4FC3F7]" />
              {t("history.title")}
            </h1>
            <p className="text-slate-500">{t("history.subtitle")}</p>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="flex items-center bg-slate-100/50 p-1 rounded-xl border border-slate-200/60">
              <div className="flex items-center px-3 gap-2">
                <span className="text-[10px] font-semibold text-slate-400 uppercase">{t("history.from")}</span>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="bg-transparent text-sm text-slate-600 focus:outline-none cursor-pointer"
                />
              </div>
              <div className="w-[1px] h-4 bg-slate-200"></div>
              <div className="flex items-center px-3 gap-2">
                <span className="text-[10px] font-semibold text-slate-400 uppercase">{t("history.to")}</span>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="bg-transparent text-sm text-slate-600 focus:outline-none cursor-pointer"
                />
              </div>
              {(startDate || endDate) && (
                <button 
                  onClick={() => { setStartDate(''); setEndDate(''); }}
                  className="ml-2 mr-2 p-1 text-slate-400 hover:text-red-500 transition-colors"
                  title="Reset filters"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                </button>
              )}
            </div>
          </div>
        </div>
        {error && (
          <p className="text-sm text-red-600 mt-4 p-3 bg-red-50 rounded-lg border border-red-100">{error}</p>
        )}
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <Card className="shadow-lg border-0 bg-white group hover:scale-[1.02] transition-all">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-bold uppercase tracking-wider text-slate-400">{t("history.totalRecords")}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-slate-800">{formattedHistory.length}</div>
            <p className="text-xs text-slate-500 mt-2">{t("history.measurementsRecorded")}</p>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-0 bg-white group hover:scale-[1.02] transition-all">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-bold uppercase tracking-wider text-slate-400">{t("history.latestBMI")}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-slate-800">{localMetrics?.bmi?.toFixed ? localMetrics.bmi.toFixed(1) : (latestBMI?.toFixed ? latestBMI.toFixed(1) : latestBMI)}</div>
            <Badge className={`${(localMetrics?.bmiCategory || formattedHistory[0]?.rawStatus) === 'Normal' ? 'bg-green-500' : (localMetrics?.bmiCategory || formattedHistory[0]?.rawStatus) === 'Overweight' ? 'bg-orange-500' : 'bg-red-500'} text-white border-0 mt-2 rounded-full px-3`}>
              {getBmiCategoryLabel(localMetrics?.bmiCategory || formattedHistory[0]?.rawStatus || 'N/A')}
            </Badge>
          </CardContent>
        </Card>
      </div>

      {/* Loading State */}
      {loading && !hasData && (
        <div className="flex flex-col items-center gap-3 py-20 justify-center text-slate-400">
          <Loader2 className="w-8 h-8 animate-spin text-green-500" />
          <span className="font-medium">{t("history.loadingHistory")}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* BMI Trend Chart */}
        <Card className="shadow-lg border-0 overflow-hidden">
          <CardHeader className="bg-slate-50/50">
            <CardTitle className="text-lg">{t("history.bmiTrend")}</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            {hasData ? (
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorBMI" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4FC3F7" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#4FC3F7" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="displayDate" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                  <Tooltip 
                    contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                  />
                  <Area type="monotone" dataKey="BMI" stroke="#4FC3F7" strokeWidth={3} fillOpacity={1} fill="url(#colorBMI)" />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="text-center py-20 bg-slate-50 rounded-2xl">
                <TrendingUp className="w-12 h-12 text-slate-200 mx-auto mb-4" />
                <p className="text-sm text-slate-400">{t("history.noTrendData")}</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Metrics Comparison Chart */}
        <Card className="shadow-lg border-0 overflow-hidden">
          <CardHeader className="bg-slate-50/50">
            <CardTitle className="text-lg">{t("history.dailyBurnComparison")}</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            {hasData ? (
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                  <Tooltip 
                    contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                  />
                  <Legend iconType="circle" />
                  <Line type="monotone" dataKey="BMI" stroke="#4FC3F7" strokeWidth={3} dot={{r: 4}} activeDot={{r: 6}} />
                  <Line type="monotone" dataKey="TEE" stroke="#9333ea" strokeWidth={3} name="TEE (×100)" dot={{r: 4}} />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="text-center py-20 bg-slate-50 rounded-2xl">
                <Calendar className="w-12 h-12 text-slate-200 mx-auto mb-4" />
                <p className="text-sm text-slate-400">{t("history.historicalComparisons")}</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* History Table */}
      <Card className="shadow-lg border-0 overflow-hidden mb-12">
        <CardHeader className="bg-slate-50/50 flex flex-row items-center justify-between py-4 px-6">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Calendar className="w-5 h-5 text-[#4FC3F7]" />
            {t("history.detailedHistory")}
          </CardTitle>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              className="h-8 w-8 p-0 rounded-lg"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              {t("history.page")} {currentPage} {t("history.of")} {totalPages || 1}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages || totalPages === 0}
              className="h-8 w-8 p-0 rounded-lg"
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {hasData ? (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader className="bg-slate-50/30">
                  <TableRow>
                    <TableHead className="font-bold text-slate-600 px-6">{t("history.date")}</TableHead>
                    <TableHead className="font-bold text-slate-600">BMI</TableHead>
                    <TableHead className="font-bold text-slate-600">BMR (kcal)</TableHead>
                    <TableHead className="font-bold text-slate-600">TEE (kcal)</TableHead>
                    <TableHead className="font-bold text-slate-600">{t("history.activityLevel")}</TableHead>
                    <TableHead className="font-bold text-slate-600 px-6 text-right">{t("history.status")}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody key={currentPage} className="animate-in fade-in duration-500 slide-in-from-bottom-1">
                  {/* Current session row — injected at top of page 1 from localStorage */}
                  {currentPage === 1 && localMetrics && (() => {
                    const pal = localMetrics.tee / localMetrics.bmr;
                    const palLabel = pal < 1.4 ? t("level.sedentary") : pal < 1.6 ? t("level.lightlyActive") : pal < 1.9 ? t("level.moderatelyActive") : t("level.veryActive");
                    const bmiStatusColor = localMetrics.bmiCategory === 'Normal' ? 'bg-green-500' : localMetrics.bmiCategory === 'Overweight' ? 'bg-orange-500' : 'bg-red-500';
                    return (
                      <TableRow className="bg-[#4FC3F7]/8 border-l-4 border-l-[#4FC3F7] border-slate-100">
                        <TableCell className="font-semibold px-6 text-[#4FC3F7]">
                          <span className="block text-xs">{t("history.todayCurrent")}</span>
                        </TableCell>
                        <TableCell className="font-bold text-slate-800">{localMetrics.bmi}</TableCell>
                        <TableCell className="text-slate-600">{localMetrics.bmr}</TableCell>
                        <TableCell className="text-slate-600">{localMetrics.tee}</TableCell>
                        <TableCell className="text-slate-500 text-xs">{palLabel}</TableCell>
                        <TableCell className="px-6 text-right">
                          <Badge className={`${bmiStatusColor} text-white border-0 rounded-full px-3 py-0.5 text-[10px] font-bold`}>
                            {getBmiCategoryLabel(localMetrics.bmiCategory)}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    );
                  })()}
                  {paginatedData.map((record) => (
                    <TableRow key={record.id} className="hover:bg-slate-50/50 transition-colors border-slate-50">
                      <TableCell className="text-slate-600 font-medium px-6">{record.date}</TableCell>
                      <TableCell className="font-bold text-slate-800">{record.bmi}</TableCell>
                      <TableCell className="text-slate-600">{record.bmr}</TableCell>
                      <TableCell className="text-slate-600">{record.tee}</TableCell>
                      <TableCell className="text-slate-500 text-xs">{record.activity}</TableCell>
                      <TableCell className="px-6 text-right">
                        <Badge
                          className={`
                            ${record.rawStatus === 'Normal' ? 'bg-green-500' : 
                              record.rawStatus === 'Overweight' ? 'bg-orange-500' : 
                              'bg-red-500'} 
                            text-white border-0 rounded-full px-3 py-0.5 text-[10px] font-bold
                          `}
                        >
                          {record.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="text-center py-20 text-slate-400">
              <p>{t("history.noRecords")}</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
