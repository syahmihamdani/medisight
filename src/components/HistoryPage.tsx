import { useEffect, useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { ArrowLeft, Calendar, Search, TrendingUp, TrendingDown, Loader2 } from 'lucide-react';
import { api, MetricRecord } from '../lib/api';
import { useAuth } from '../context/AuthContext';

interface HistoryPageProps {
  onNavigate: (page: 'dashboard' | 'history' | 'recommendations' | 'settings') => void;
}

export function HistoryPage({ onNavigate }: HistoryPageProps) {
  const [searchDate, setSearchDate] = useState('');
  const [historyData, setHistoryData] = useState<MetricRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { token } = useAuth();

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
        } else {
          setError('Failed to load history');
        }
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, [token]);

  const formattedHistory = useMemo(
    () =>
      historyData.map((metric) => ({
        id: metric.metric_id,
        date: new Date(metric.recorded_at).toISOString().split('T')[0],
        bmi: metric.bmi,
        bmr: metric.bmr,
        tee: metric.tee,
        activity: metric.activity_level,
        status: metric.bmi_category,
      })),
    [historyData],
  );

  const filteredData = useMemo(() => {
    if (!searchDate) return formattedHistory;
    return formattedHistory.filter((record) =>
      record.date.includes(searchDate),
    );
  }, [formattedHistory, searchDate]);

  const chartData = filteredData
    .slice()
    .reverse()
    .map((item) => ({
      date: item.date,
      BMI: item.bmi,
      BMR: item.bmr / 100,
      TEE: item.tee / 100,
    }));

  const latestBMI = formattedHistory[0]?.bmi ?? 0;
  const previousBMI = formattedHistory[1]?.bmi ?? latestBMI;
  const bmiChange = latestBMI - previousBMI;
  const isImproving = bmiChange < 0;

  const hasData = formattedHistory.length > 0;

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
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-3xl mb-2 flex items-center gap-3">
              <TrendingUp className="w-8 h-8 text-[#4FC3F7]" />
              My Health History
            </h1>
            <p className="text-gray-600">Track your health metrics over time</p>
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              type="date"
              placeholder="Search by date"
              value={searchDate}
              onChange={(e) => setSearchDate(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
        {error && (
          <p className="text-sm text-red-600 mt-3">{error}</p>
        )}
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="shadow-lg border-0 bg-gradient-to-br from-[#4FC3F7]/10 to-white">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm text-gray-600">Total Records</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl">{formattedHistory.length}</div>
            <p className="text-xs text-gray-500 mt-2">Measurements recorded</p>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-0 bg-gradient-to-br from-[#A5D6A7]/10 to-white">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm text-gray-600">Latest BMI</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl">{latestBMI?.toFixed ? latestBMI.toFixed(1) : latestBMI}</div>
            <Badge className={`${isImproving ? 'bg-green-500' : 'bg-orange-500'} text-white border-0 mt-2`}>
              {formattedHistory[0]?.status || 'N/A'}
            </Badge>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-0 bg-gradient-to-br from-purple-100 to-white">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm text-gray-600">Weekly Change</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <div className="text-3xl">{Math.abs(bmiChange).toFixed(1)}</div>
              {isImproving ? (
                <TrendingDown className="w-6 h-6 text-green-500" />
              ) : (
                <TrendingUp className="w-6 h-6 text-orange-500" />
              )}
            </div>
            <p className={`text-xs mt-2 ${isImproving ? 'text-green-600' : 'text-orange-600'}`}>
              {isImproving ? 'Improving!' : 'Needs attention'}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Loading State */}
      {loading && !hasData && (
        <div className="flex items-center gap-3 py-12 justify-center text-gray-500">
          <Loader2 className="w-5 h-5 animate-spin" />
          <span>Loading your history...</span>
        </div>
      )}

      {/* BMI Trend Chart */}
      <Card className="mb-8 shadow-lg border-0">
        <CardHeader>
          <CardTitle>BMI Trend Over Time</CardTitle>
        </CardHeader>
        <CardContent>
          {hasData ? (
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorBMI" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4FC3F7" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#4FC3F7" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Area type="monotone" dataKey="BMI" stroke="#4FC3F7" fillOpacity={1} fill="url(#colorBMI)" />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-sm text-gray-500 text-center py-8">
              No data yet. Save your first metrics from the dashboard to see trends.
            </p>
          )}
        </CardContent>
      </Card>

      {/* Metrics Comparison Chart */}
      <Card className="mb-8 shadow-lg border-0">
        <CardHeader>
          <CardTitle>Health Metrics Comparison</CardTitle>
        </CardHeader>
        <CardContent>
          {hasData ? (
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="BMI" stroke="#4FC3F7" strokeWidth={2} />
                <Line type="monotone" dataKey="BMR" stroke="#A5D6A7" strokeWidth={2} name="BMR (×100)" />
                <Line type="monotone" dataKey="TEE" stroke="#9C27B0" strokeWidth={2} name="TEE (×100)" />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-sm text-gray-500 text-center py-8">
              Historical comparisons will appear here after you log metrics.
            </p>
          )}
        </CardContent>
      </Card>

      {/* History Table */}
      <Card className="shadow-lg border-0">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-[#4FC3F7]" />
            Detailed History
          </CardTitle>
        </CardHeader>
        <CardContent>
          {hasData ? (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>BMI</TableHead>
                    <TableHead>BMR (kcal)</TableHead>
                    <TableHead>TEE (kcal)</TableHead>
                    <TableHead>Activity Level</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredData.map((record) => (
                    <TableRow key={record.id}>
                      <TableCell>{record.date}</TableCell>
                      <TableCell className="font-medium">{record.bmi}</TableCell>
                      <TableCell>{record.bmr}</TableCell>
                      <TableCell>{record.tee}</TableCell>
                      <TableCell>{record.activity}</TableCell>
                      <TableCell>
                        <Badge
                          className={`
                            ${record.status === 'Normal' ? 'bg-green-500' : 
                              record.status === 'Overweight' ? 'bg-orange-500' : 
                              'bg-red-500'} 
                            text-white border-0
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
            <p className="text-sm text-gray-500 text-center py-6">
              No records yet. Save a calculation from the dashboard to populate your history.
            </p>
          )}
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="mt-8 flex gap-4 justify-center">
        <Button
          onClick={() => onNavigate('dashboard')}
          className="bg-[#4FC3F7] hover:bg-[#4FC3F7]/90 text-white"
        >
          Add New Record
        </Button>
        <Button
          onClick={() => onNavigate('recommendations')}
          variant="outline"
          className="border-[#A5D6A7] text-[#A5D6A7] hover:bg-[#A5D6A7]/10"
        >
          View Recommendations
        </Button>
      </div>
    </div>
  );
}
