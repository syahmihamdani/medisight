import { useCallback, useEffect, useMemo, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Users, Download, Plus, BarChart3, User, Home, TrendingUp, Lightbulb, Heart, Pencil, Trash2, ChevronDown, Activity, Clock, Zap } from 'lucide-react';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { api, GroupMemberWithMetrics, LecturerGroupSummary } from '../lib/api';
import { useAuth } from '../context/AuthContext';
import { GroupAnalysisAI } from './GroupAnalysisAI';
import { useLanguage } from '../i18n';

type ActivityLogEntry = {
  activityName: string;
  category: string;
  mets: number;
  durationMinutes: number;
  frequency: string;
  timesPerWeek: number;
};

type StudentRow = {
  id: string;
  name: string;
  email: string;
  age?: number;
  bmi?: number;
  bmr?: number;
  tee?: number;
  status: string;
  activity: string;
  activityCalories?: number;
  activityLogs: ActivityLogEntry[];
  weightKg?: number;
  group: string;
};

const formatActivityLabel = (value?: string | null) => {
  if (!value) return 'Unknown';
  return value
    .toLowerCase()
    .split('_')
    .map((segment) => segment.charAt(0).toUpperCase() + segment.slice(1))
    .join(' ');
};

const mapMembersToStudents = (
  members: GroupMemberWithMetrics[],
  groupName: string,
): StudentRow[] =>
  members.map((member) => {
    const rawLogs = member.metrics?.activity_logs;
    const logs: ActivityLogEntry[] = Array.isArray(rawLogs)
      ? rawLogs.map((log: any) => ({
          activityName: log.activityName ?? 'Unknown',
          category: log.category ?? '',
          mets: Number(log.mets) || 0,
          durationMinutes: Number(log.durationMinutes) || 0,
          frequency: log.frequency ?? 'once',
          timesPerWeek: Number(log.timesPerWeek) || 1,
        }))
      : [];

    return {
      id: member.user_id.toString(),
      name: member.name,
      email: member.email,
      age: member.metrics?.age,
      bmi: member.metrics?.bmi ? Number(member.metrics.bmi) : undefined,
      bmr: member.metrics?.bmr ? Number(member.metrics.bmr) : undefined,
      tee: member.metrics?.tee ? Number(member.metrics.tee) : undefined,
      status: member.metrics?.bmi_category ?? 'No data',
      activity: formatActivityLabel(member.metrics?.activity_level),
      activityCalories: member.metrics?.activity_calories ? Number(member.metrics.activity_calories) : undefined,
      activityLogs: logs,
      weightKg: member.metrics?.weight_kg ? Number(member.metrics.weight_kg) : undefined,
      group: groupName,
    };
  });

interface LecturerDashboardProps {
  activeTab: 'overview' | 'students' | 'groups' | 'ai-analysis';
  onTabChange: (tab: 'overview' | 'students' | 'groups' | 'ai-analysis') => void;
}

export function LecturerDashboard({ activeTab, onTabChange }: LecturerDashboardProps) {
  const { token, user } = useAuth();
  const { t } = useLanguage();
  const userName = user?.name || user?.email?.split('@')[0] || "Lecturer";
  const [groups, setGroups] = useState<LecturerGroupSummary[]>([]);
  const [selectedGroup, setSelectedGroup] = useState<string>('all');
  const [groupMembersCache, setGroupMembersCache] = useState<Record<number, GroupMemberWithMetrics[]>>({});
  const [students, setStudents] = useState<StudentRow[]>([]);
  const [loadingGroups, setLoadingGroups] = useState(true);
  const [studentsLoading, setStudentsLoading] = useState(false);
  const [error, setError] = useState('');
  const [newGroupName, setNewGroupName] = useState('');
  const [newGroupDesc, setNewGroupDesc] = useState('');
  const [showNewGroupDialog, setShowNewGroupDialog] = useState(false);
  const [editingGroup, setEditingGroup] = useState<LecturerGroupSummary | null>(null);
  const [showEditGroupDialog, setShowEditGroupDialog] = useState(false);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [expandedStudent, setExpandedStudent] = useState<string | null>(null);

  const ensureGroupMembers = useCallback(
    async (groupId: number) => {
      if (groupMembersCache[groupId]) {
        return groupMembersCache[groupId];
      }
      if (!token) return [];
      const response = await api.getGroupMembers(token, groupId);
      setGroupMembersCache((prev) => ({ ...prev, [groupId]: response.members }));
      return response.members;
    },
    [groupMembersCache, token],
  );

  const refreshStudents = useCallback(
    async (groupSelection: string, groupList?: LecturerGroupSummary[]) => {
      if (!token) {
        setStudents([]);
        setStudentsLoading(false);
        return;
      }
      const activeGroups = groupList ?? groups;
      if (activeGroups.length === 0) {
        setStudents([]);
        setStudentsLoading(false);
        return;
      }
      setStudentsLoading(true);
      try {
        if (groupSelection === 'all') {
          const memberLists = await Promise.all(
            activeGroups.map((group) => ensureGroupMembers(group.group_id)),
          );
          const flattened = memberLists.flatMap((members, idx) =>
            mapMembersToStudents(members, activeGroups[idx].name),
          );
          setStudents(flattened);
        } else {
          const group = activeGroups.find(
            (g) => g.group_id.toString() === groupSelection,
          );
          if (!group) {
            setStudents([]);
            setStudentsLoading(false);
            return;
          }
          const members = await ensureGroupMembers(group.group_id);
          setStudents(mapMembersToStudents(members, group.name));
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load members');
        setStudents([]);
      } finally {
        setStudentsLoading(false);
      }
    },
    [ensureGroupMembers, groups, token],
  );

  const loadGroups = useCallback(async () => {
    if (!token) return;
    try {
      setLoadingGroups(true);
      setError('');
      const response = await api.listLecturerGroups(token);
      setGroups(response.groups);
      // Only refresh students if groups were loaded successfully
      if (response.groups.length > 0) {
        await refreshStudents(selectedGroup, response.groups);
      } else {
        setStudents([]);
        setStudentsLoading(false);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load groups');
      setStudents([]);
      setStudentsLoading(false);
    } finally {
      setLoadingGroups(false);
    }
  }, [refreshStudents, selectedGroup, token]);

  useEffect(() => {
    loadGroups();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  useEffect(() => {
    // Only refresh students if groups are already loaded and not currently loading groups
    if (!loadingGroups && groups.length > 0) {
      refreshStudents(selectedGroup);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedGroup]);

  const handleExportData = () => {
    const headers = ['ID', 'Name', 'Email', 'Age', 'Group', 'BMI', 'BMR', 'TEE', 'Status', 'Activity Level'];
    const csvContent = [
      headers.join(','),
      ...students.map((s) =>
        [
          `"${s.id}"`,
          `"${s.name}"`,
          `"${s.email}"`,
          `"${s.age ?? ''}"`,
          `"${s.group}"`,
          `"${s.bmi ?? ''}"`,
          `"${s.bmr ?? ''}"`,
          `"${s.tee ?? ''}"`,
          `"${s.status}"`,
          `"${s.activity}"`,
        ].join(','),
      ),
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `physimetric_export_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  const [isCreatingGroup, setIsCreatingGroup] = useState(false);
  const [isUpdatingGroup, setIsUpdatingGroup] = useState(false);

  const copyJoinCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const handleCreateGroup = async () => {
    if (!token || !newGroupName.trim() || isCreatingGroup) return;
    try {
      setIsCreatingGroup(true);
      const response = await api.createLecturerGroup(token, {
        name: newGroupName,
        description: newGroupDesc,
      });
      const newGroup: LecturerGroupSummary = {
        ...response.group,
        students: 0,
        avgBmi: null,
      };
      const updatedGroups = [newGroup, ...groups];
      setGroups(updatedGroups);
      setNewGroupName('');
      setNewGroupDesc('');
      setShowNewGroupDialog(false);
      refreshStudents(selectedGroup, updatedGroups).catch(() => {});
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Failed to create group');
      }
    } finally {
      setIsCreatingGroup(false);
    }
  };

  const handleUpdateGroup = async () => {
    if (!token || !editingGroup || !editingGroup.name.trim() || isUpdatingGroup) return;
    try {
      setIsUpdatingGroup(true);
      await api.updateLecturerGroup(token, editingGroup.group_id, {
        name: editingGroup.name,
        description: editingGroup.description || '',
      });
      const updatedGroups = groups.map((g) =>
        g.group_id === editingGroup.group_id ? editingGroup : g,
      );
      setGroups(updatedGroups);
      setEditingGroup(null);
      setShowEditGroupDialog(false);
      refreshStudents(selectedGroup, updatedGroups).catch(() => {});
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Failed to update group');
      }
    } finally {
      setIsUpdatingGroup(false);
    }
  };

  const handleDeleteGroup = async (groupId: number) => {
    if (!token || !window.confirm('Are you sure you want to delete this group?')) return;
    try {
      await api.deleteLecturerGroup(token, groupId);
      const updatedGroups = groups.filter((g) => g.group_id !== groupId);
      setGroups(updatedGroups);
      const newSelection = selectedGroup === groupId.toString() ? 'all' : selectedGroup;
      setSelectedGroup(newSelection);
      await refreshStudents(newSelection, updatedGroups);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Failed to delete group');
      }
    }
  };

  // Metrics for overview
  const totalStudents = students.length;
  const avgBmi = useMemo(() => {
    const validBmis = students.map((s) => s.bmi).filter((b): b is number => b !== undefined);
    if (validBmis.length === 0) return '—';
    const sum = validBmis.reduce((acc, curr) => acc + curr, 0);
    return (sum / validBmis.length).toFixed(1);
  }, [students]);

  const normalCount = students.filter((s) => s.status === 'Normal').length;
  const atRiskCount = students.filter((s) => s.status === 'Overweight' || s.status === 'Obese').length;

  const statusDistribution = useMemo(
    () => [
      { name: t("bmi.normal"), value: students.filter((s) => s.status === 'Normal').length, color: '#10b981' },
      { name: t("bmi.underweight"), value: students.filter((s) => s.status === 'Underweight').length, color: '#f59e0b' },
      { name: t("bmi.overweight"), value: students.filter((s) => s.status === 'Overweight').length, color: '#fb923c' },
      { name: t("bmi.obese"), value: students.filter((s) => s.status === 'Obese').length, color: '#ef4444' },
    ].filter((item) => item.value > 0),
    [students, t],
  );

  const groupComparison = useMemo(
    () =>
      groups.map((group) => ({
        name: group.name.split(' ').slice(0, 2).join(' '),
        avgBmi: group.avgBmi ?? 0,
        students: group.students ?? 0,
      })),
    [groups],
  );

  const getBmiCategoryLabel = (status: string) => {
    if (status === 'Normal') return t("bmi.normal");
    if (status === 'Underweight') return t("bmi.underweight");
    if (status === 'Overweight') return t("bmi.overweight");
    if (status === 'Obese') return t("bmi.obese");
    return status;
  };

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="animate-in slide-in-from-left duration-700">
            <h1 
              className="text-3xl text-gray-900 mb-2 flex items-center gap-3"
              style={{ fontWeight: 600 }}
            >
              {t("lecturer.welcome", { name: userName })}
            </h1>
            <p className="text-gray-600 flex items-center gap-2 mb-4">
              <Users className="w-4 h-4 text-[#4FC3F7]" />
              {t("lecturer.subtitle")}
            </p>
            {error && <p className="text-sm text-red-600 mt-3 p-3 bg-red-50 rounded-lg border border-red-100 animate-in fade-in">{error}</p>}
          </div>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={(val: any) => onTabChange(val)} className="space-y-6">

        {/* Overview Tab */}
        <TabsContent value="overview" className="flex flex-col gap-y-20 page-transition pt-8">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="shadow-lg border-0 bg-gradient-to-br from-[#4FC3F7]/10 to-white transition-all hover:scale-[1.02] duration-300">
              <CardHeader className="p-4 pb-2">
                <CardTitle className="text-xs text-gray-600 flex items-center gap-2 uppercase tracking-wider font-semibold">
                  <Users className="w-3.5 h-3.5" />
                  {t("lecturer.totalStudents")}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 pt-0">
                <div className="text-2xl font-bold text-[#0288D1]">{totalStudents}</div>
                <p className="text-[10px] text-gray-500 mt-0.5">{t("lecturer.activeParticipants")}</p>
              </CardContent>
            </Card>

            <Card className="shadow-lg border-0 bg-gradient-to-br from-[#A5D6A7]/10 to-white transition-all hover:scale-[1.02] duration-300">
              <CardHeader className="p-4 pb-2">
                <CardTitle className="text-xs text-gray-600 uppercase tracking-wider font-semibold">{t("lecturer.avgBmi")}</CardTitle>
              </CardHeader>
              <CardContent className="p-4 pt-0">
                <div className="text-2xl font-bold text-[#2E7D32]">{avgBmi}</div>
                <p className="text-[10px] text-gray-500 mt-0.5">{t("lecturer.groupAverage")}</p>
              </CardContent>
            </Card>

            <Card className="shadow-lg border-0 bg-gradient-to-br from-green-50/30 to-white transition-all hover:scale-[1.02] duration-300">
              <CardHeader className="p-4 pb-2">
                <CardTitle className="text-xs text-gray-600 uppercase tracking-wider font-semibold">{t("lecturer.normalWeight")}</CardTitle>
              </CardHeader>
              <CardContent className="p-4 pt-0">
                <div className="text-2xl font-bold text-green-600">{normalCount}</div>
                <p className="text-[10px] text-gray-500 mt-0.5">{t("lecturer.healthyStudents")}</p>
              </CardContent>
            </Card>

            <Card className="shadow-lg border-0 bg-gradient-to-br from-red-50 to-white transition-all hover:scale-[1.02] duration-300">
              <CardHeader className="p-4 pb-2">
                <CardTitle className="text-xs text-gray-600 uppercase tracking-wider font-semibold">{t("lecturer.atRisk")}</CardTitle>
              </CardHeader>
              <CardContent className="p-4 pt-0">
                <div className="text-2xl font-bold text-red-600">{atRiskCount}</div>
                <p className="text-[10px] text-gray-500 mt-0.5">{t("lecturer.needAttention")}</p>
              </CardContent>
            </Card>
          </div>

          <div className="py-6" />

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card className="shadow-lg border-0">
              <CardHeader>
                <CardTitle>{t("lecturer.bmiDistribution")}</CardTitle>
                <CardDescription>{t("lecturer.studentBreakdown")}</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={statusDistribution}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={(entry) => `${entry.name}: ${entry.value}`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {statusDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="shadow-lg border-0">
              <CardHeader>
                <CardTitle>{t("lecturer.avgBmiByGroup")}</CardTitle>
                <CardDescription>{t("lecturer.compareMetrics")}</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={groupComparison}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="avgBmi" fill="#4FC3F7" name="Average BMI" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Student Data Tab */}
        <TabsContent value="students" className="space-y-10 page-transition">
          <Card className="shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-7">
              <div className="space-y-1">
                <CardTitle className="flex items-center gap-2 text-xl">
                  <User className="w-5 h-5 text-[#4FC3F7]" />
                  {t("lecturer.studentHealthRecords")}
                </CardTitle>
                <CardDescription>{t("lecturer.detailedView")}</CardDescription>
              </div>
              <Button
                onClick={handleExportData}
                size="sm"
                className="bg-[#A5D6A7] hover:bg-[#A5D6A7]/90 text-white shadow-sm"
                disabled={students.length === 0}
              >
                <Download className="w-4 h-4 mr-2" />
                {t("lecturer.exportResults")}
              </Button>
            </CardHeader>
            <CardContent>
              <div className="mb-4">
                <Label>{t("lecturer.filterByGroup")}</Label>
                <select
                  className="w-full md:w-64 mt-2 h-10 rounded-md border border-input bg-background px-3"
                  value={selectedGroup}
                  onChange={(e) => setSelectedGroup(e.target.value)}
                  disabled={loadingGroups}
                >
                  <option value="all">{t("lecturer.allGroups")}</option>
                  {groups.map(group => (
                    <option key={group.group_id} value={group.group_id.toString()}>
                      {group.name}
                    </option>
                  ))}
                </select>
              </div>

              {loadingGroups || studentsLoading ? (
                <div className="py-8 text-center">
                  <p className="text-sm text-gray-500">{t("lecturer.loadingRecords")}</p>
                </div>
              ) : groups.length === 0 ? (
                <div className="py-8 text-center">
                  <p className="text-sm text-gray-500">
                    {t("lecturer.noGroupsYet")}
                  </p>
                </div>
              ) : students.length === 0 ? (
                <div className="py-8 text-center">
                  <p className="text-sm text-gray-500">
                    {t("lecturer.noStudentDataYet")}
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>ID</TableHead>
                        <TableHead>{t("login.fullName")}</TableHead>
                        <TableHead>{t("nav.groups")}</TableHead>
                        <TableHead>{t("dashboard.age")}</TableHead>
                        <TableHead>BMI</TableHead>
                        <TableHead>BMR</TableHead>
                        <TableHead>TEE</TableHead>
                        <TableHead>{t("history.status")}</TableHead>
                        <TableHead>{t("history.activityLevel")}</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {students.map((student) => (
                        <>
                          <TableRow
                            key={student.id}
                            className={`cursor-pointer hover:bg-[#4FC3F7]/5 transition-colors ${expandedStudent === student.id ? 'bg-[#4FC3F7]/5' : ''}`}
                            onClick={() => setExpandedStudent(expandedStudent === student.id ? null : student.id)}
                          >
                            <TableCell className="font-medium">{student.id}</TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <span>{student.name}</span>
                                {student.activityLogs.length > 0 && (
                                  <Badge variant="outline" className="text-[10px] px-1.5 py-0 text-[#4FC3F7] border-[#4FC3F7]/30">
                                    {t("lecturer.activitiesCount", { count: student.activityLogs.length })}
                                  </Badge>
                                )}
                                <ChevronDown className={`w-3.5 h-3.5 text-gray-400 transition-transform duration-200 ${expandedStudent === student.id ? 'rotate-180' : ''}`} />
                              </div>
                            </TableCell>
                            <TableCell className="text-sm">{student.group}</TableCell>
                            <TableCell>{student.age ?? '—'}</TableCell>
                            <TableCell>{student.bmi ?? '—'}</TableCell>
                            <TableCell>{student.bmr ?? '—'}</TableCell>
                            <TableCell>{student.tee ?? '—'}</TableCell>
                            <TableCell>
                              <Badge
                                className={`
                                  ${student.status === 'Normal' ? 'bg-green-500' :
                                    student.status === 'Overweight' ? 'bg-orange-500' :
                                      student.status === 'Obese' ? 'bg-red-500' :
                                        'bg-yellow-500'} 
                                  text-white border-0
                                `}
                              >
                                {getBmiCategoryLabel(student.status)}
                              </Badge>
                            </TableCell>
                            <TableCell>{student.activity}</TableCell>
                          </TableRow>
                          {expandedStudent === student.id && (
                            <TableRow key={`${student.id}-details`}>
                              <TableCell colSpan={9} className="p-0">
                                <div className="bg-gradient-to-r from-[#4FC3F7]/5 to-[#A5D6A7]/5 border-t border-b border-[#4FC3F7]/10 px-6 py-4 animate-in fade-in slide-in-from-top-2 duration-200">
                                  <div className="flex items-center gap-2 mb-3">
                                    <Activity className="w-4 h-4 text-[#4FC3F7]" />
                                    <h4 className="text-sm font-semibold text-gray-700">{t("lecturer.activityLogFor", { name: student.name })}</h4>
                                    {student.activityCalories != null && (
                                      <Badge className="bg-[#A5D6A7] text-white border-0 text-xs ml-auto">
                                        <Zap className="w-3 h-3 mr-1" />
                                        {t("lecturer.kcalFromActivities", { kcal: Math.round(student.activityCalories) })}
                                      </Badge>
                                    )}
                                  </div>
                                  {student.activityLogs.length === 0 ? (
                                    <p className="text-sm text-gray-400 italic">{t("lecturer.noActivitiesLoggedYet")}</p>
                                  ) : (
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                      {student.activityLogs.map((log, idx) => {
                                        const weeklyCalories = student.weightKg
                                          ? Math.round(log.mets * student.weightKg * (log.durationMinutes / 60) * log.timesPerWeek)
                                          : null;
                                        return (
                                          <div
                                            key={idx}
                                            className="flex items-start gap-3 p-3 bg-white rounded-lg border border-gray-100 shadow-sm"
                                          >
                                            <div className="flex-1 min-w-0">
                                              <p className="text-sm font-medium text-gray-800 truncate">{log.activityName}</p>
                                              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-xs text-gray-500">
                                                <span className="flex items-center gap-1">
                                                  <Badge variant="outline" className="text-[10px] px-1.5 py-0">{log.category}</Badge>
                                                </span>
                                                <span className="flex items-center gap-1">
                                                  <Clock className="w-3 h-3" />
                                                  {log.durationMinutes} min
                                                </span>
                                                <span>
                                                  {log.frequency === 'daily'
                                                    ? 'Daily (7×/wk)'
                                                    : log.timesPerWeek > 1
                                                    ? `${log.timesPerWeek}×/wk`
                                                    : 'Once/wk'}
                                                </span>
                                                <span className="text-[#4FC3F7] font-medium">{log.mets} METs</span>
                                                {weeklyCalories != null && (
                                                  <span className="flex items-center gap-1 text-[#A5D6A7] font-medium">
                                                    <Zap className="w-3 h-3" />
                                                    {weeklyCalories} kcal/wk
                                                  </span>
                                                )}
                                              </div>
                                            </div>
                                          </div>
                                        );
                                      })}
                                    </div>
                                  )}
                                </div>
                              </TableCell>
                            </TableRow>
                          )}
                        </>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Groups Tab */}
        <TabsContent value="groups" className="space-y-10 page-transition">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-xl">{t("lecturer.manageGroups")}</h3>
              <p className="text-sm text-gray-600 mt-1">{t("lecturer.manageGroupsDesc")}</p>
            </div>
            <Button onClick={() => setShowNewGroupDialog(true)} className="bg-[#4FC3F7] hover:bg-[#4FC3F7]/90 text-white">
              <Plus className="w-4 h-4 mr-2" />
              {t("lecturer.newGroup")}
            </Button>
          </div>

          {loadingGroups ? (
            <div className="py-12 text-center">
              <p className="text-sm text-gray-500">{t("lecturer.loadingGroups")}</p>
            </div>
          ) : groups.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-sm text-gray-500">
                {t("lecturer.noGroupsYet")}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {groups.map((group) => (
                <Card key={group.group_id} className="shadow-lg border-0 hover:shadow-xl transition-shadow">
                  <CardHeader>
                    <CardTitle className="text-lg">{group.name}</CardTitle>
                    <CardDescription>{group.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">{t("lecturer.studentsCount")}</span>
                      <span className="font-medium">{group.students ?? 0}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">{t("lecturer.avgBmi")}:</span>
                      <span className="font-medium">{group.avgBmi ?? '—'}</span>
                    </div>
                    <div className="flex justify-between text-sm items-center border rounded-md px-3 py-2">
                      <span className="text-gray-600">{t("lecturer.joinCodeLabel")}</span>
                      <button
                        className="text-sm font-mono text-[#4FC3F7]"
                        onClick={() => copyJoinCode(group.join_code)}
                      >
                        {copiedCode === group.join_code ? t("lecturer.copied") : group.join_code}
                      </button>
                    </div>
                    <div className="pt-2 flex gap-2">
                      <Button
                        variant="outline"
                        className="flex-1 text-[#4FC3F7] border-[#4FC3F7] hover:bg-[#4FC3F7]/10"
                        onClick={() => {
                          setSelectedGroup(group.group_id.toString());
                          onTabChange('students');
                        }}
                      >
                        <BarChart3 className="w-4 h-4 mr-2" />
                        {t("lecturer.details")}
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        className="text-gray-400 hover:text-[#4FC3F7] hover:border-[#4FC3F7]"
                        onClick={() => {
                          setEditingGroup(group);
                          setShowEditGroupDialog(true);
                        }}
                      >
                        <Pencil className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        className="text-gray-400 hover:text-red-500 hover:border-red-500"
                        onClick={() => handleDeleteGroup(group.group_id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        {/* AI Analysis Tab */}
        <TabsContent value="ai-analysis" className="space-y-10 page-transition">
          {groups.length === 0 ? (
            <Card className="shadow-lg border-0">
              <CardContent className="py-12 text-center">
                <p className="text-gray-500 mb-4">
                  {t("lecturer.createAtLeastOneGroup")}
                </p>
                <Button
                  onClick={() => setShowNewGroupDialog(true)}
                  className="bg-[#4FC3F7] hover:bg-[#4FC3F7]/90 text-white"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  {t("lecturer.createFirstGroup")}
                </Button>
              </CardContent>
            </Card>
          ) : (
            <GroupAnalysisAI groups={groups} />
          )}
        </TabsContent>
      </Tabs>
      <Dialog open={showNewGroupDialog} onOpenChange={setShowNewGroupDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t("lecturer.createNewGroup")}</DialogTitle>
            <DialogDescription>{t("lecturer.addGroupDesc")}</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 pt-4">
            <div className="space-y-2">
              <Label htmlFor="groupName">{t("lecturer.groupName")}</Label>
              <Input
                id="groupName"
                placeholder={t("lecturer.groupNamePlaceholder")}
                value={newGroupName}
                onChange={(e) => setNewGroupName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="groupDesc">{t("lecturer.description")}</Label>
              <Input
                id="groupDesc"
                placeholder={t("lecturer.descPlaceholder")}
                value={newGroupDesc}
                onChange={(e) => setNewGroupDesc(e.target.value)}
              />
            </div>
            <Button onClick={handleCreateGroup} disabled={isCreatingGroup} className="w-full bg-[#4FC3F7] hover:bg-[#4FC3F7]/90 text-white">
              {isCreatingGroup ? t("common.pleaseWait") || "Creating..." : t("lecturer.createGroupBtn")}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={showEditGroupDialog} onOpenChange={setShowEditGroupDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t("lecturer.editGroup")}</DialogTitle>
            <DialogDescription>{t("lecturer.updateGroupDesc")}</DialogDescription>
          </DialogHeader>
          {editingGroup && (
            <div className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label htmlFor="editGroupName">{t("lecturer.groupName")}</Label>
                <Input
                  id="editGroupName"
                  value={editingGroup.name}
                  onChange={(e) => setEditingGroup({ ...editingGroup, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="editGroupDesc">{t("lecturer.description")}</Label>
                <Input
                  id="editGroupDesc"
                  value={editingGroup.description || ''}
                  onChange={(e) => setEditingGroup({ ...editingGroup, description: e.target.value })}
                />
              </div>
              <Button onClick={handleUpdateGroup} disabled={isUpdatingGroup} className="w-full bg-[#4FC3F7] hover:bg-[#4FC3F7]/90 text-white">
                {isUpdatingGroup ? t("common.pleaseWait") || "Saving..." : t("lecturer.saveChanges")}
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
