import { useCallback, useEffect, useMemo, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Users, Download, Plus, BarChart3, User, Home, TrendingUp, Lightbulb, Heart } from 'lucide-react';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { api, GroupMemberWithMetrics, LecturerGroupSummary } from '../lib/api';
import { useAuth } from '../context/AuthContext';
import { GroupAnalysisAI } from './GroupAnalysisAI';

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
  members.map((member) => ({
    id: member.user_id.toString(),
    name: member.name,
    email: member.email,
    age: member.metrics?.age,
    bmi: member.metrics?.bmi,
    bmr: member.metrics?.bmr,
    tee: member.metrics?.tee,
    status: member.metrics?.bmi_category ?? 'No data',
    activity: formatActivityLabel(member.metrics?.activity_level),
    group: groupName,
  }));

export function LecturerDashboard() {
  const { token } = useAuth();
  const [groups, setGroups] = useState<LecturerGroupSummary[]>([]);
  const [selectedGroup, setSelectedGroup] = useState<string>('all');
  const [activeTab, setActiveTab] = useState<'overview' | 'students' | 'groups' | 'ai-analysis'>('overview');
  const [groupMembersCache, setGroupMembersCache] = useState<Record<number, GroupMemberWithMetrics[]>>({});
  const [students, setStudents] = useState<StudentRow[]>([]);
  const [loadingGroups, setLoadingGroups] = useState(true);
  const [studentsLoading, setStudentsLoading] = useState(false);
  const [error, setError] = useState('');
  const [newGroupName, setNewGroupName] = useState('');
  const [newGroupDesc, setNewGroupDesc] = useState('');
  const [showNewGroupDialog, setShowNewGroupDialog] = useState(false);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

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
    const csvContent = [
      ['ID', 'Name', 'Email', 'Age', 'Group', 'BMI', 'BMR', 'TEE', 'Status', 'Activity Level'].join(','),
      ...students.map((s) =>
        [
          s.id,
          s.name,
          s.email,
          s.age ?? '',
          s.group,
          s.bmi ?? '',
          s.bmr ?? '',
          s.tee ?? '',
          s.status,
          s.activity,
        ].join(','),
      ),
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `medisight_export_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  const copyJoinCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const handleCreateGroup = async () => {
    if (!token || !newGroupName.trim()) return;
    try {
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
      await refreshStudents(selectedGroup, updatedGroups);
      setNewGroupName('');
      setNewGroupDesc('');
      setShowNewGroupDialog(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create group');
    }
  };

  const totalStudents = students.length;
  const bmiValues = students
    .map((student) => student.bmi)
    .filter((value): value is number => typeof value === 'number');
  const avgBmi =
    bmiValues.length > 0
      ? (bmiValues.reduce((sum, value) => sum + value, 0) / bmiValues.length).toFixed(1)
      : '0';
  const normalCount = students.filter((s) => s.status === 'Normal').length;
  const atRiskCount = students.filter((s) => s.status === 'Overweight' || s.status === 'Obese').length;

  const statusDistribution = useMemo(
    () => [
      { name: 'Normal', value: students.filter((s) => s.status === 'Normal').length, color: '#10b981' },
      { name: 'Underweight', value: students.filter((s) => s.status === 'Underweight').length, color: '#f59e0b' },
      { name: 'Overweight', value: students.filter((s) => s.status === 'Overweight').length, color: '#fb923c' },
      { name: 'Obese', value: students.filter((s) => s.status === 'Obese').length, color: '#ef4444' },
    ].filter((item) => item.value > 0),
    [students],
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

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-3xl mb-2 flex items-center gap-3">
              <Users className="w-8 h-8 text-[#4FC3F7]" />
              Lecturer Dashboard
            </h1>
            <p className="text-gray-600">Monitor and analyze student health data</p>
            {error && <p className="text-sm text-red-600 mt-2">{error}</p>}
          </div>
          <Button 
            onClick={handleExportData}
            className="bg-[#A5D6A7] hover:bg-[#A5D6A7]/90 text-white"
            disabled={students.length === 0}
          >
            <Download className="w-4 h-4 mr-2" />
            Export Results
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as typeof activeTab)} className="space-y-6">
        <TabsList className="w-full h-12 flex gap-2 bg-transparent p-0 border-0">
          <TabsTrigger 
            value="overview" 
            className="flex-1 text-sm h-12 rounded-md data-[state=active]:bg-[#4FC3F7] data-[state=active]:text-white data-[state=inactive]:bg-transparent data-[state=inactive]:text-gray-600 hover:bg-gray-100 transition-colors flex items-center justify-center gap-2"
          >
            <Home className="w-4 h-4" />
            <span>Overview</span>
          </TabsTrigger>
          <TabsTrigger 
            value="students" 
            className="flex-1 text-sm h-12 rounded-md data-[state=active]:bg-[#4FC3F7] data-[state=active]:text-white data-[state=inactive]:bg-transparent data-[state=inactive]:text-gray-600 hover:bg-gray-100 transition-colors flex items-center justify-center gap-2"
          >
            <TrendingUp className="w-4 h-4" />
            <span>Student Data</span>
          </TabsTrigger>
          <TabsTrigger 
            value="groups" 
            className="flex-1 text-sm h-12 rounded-md data-[state=active]:bg-[#4FC3F7] data-[state=active]:text-white data-[state=inactive]:bg-transparent data-[state=inactive]:text-gray-600 hover:bg-gray-100 transition-colors flex items-center justify-center gap-2"
          >
            <Users className="w-4 h-4" />
            <span>Manage Groups</span>
          </TabsTrigger>
          <TabsTrigger 
            value="ai-analysis" 
            className="flex-1 text-sm h-12 rounded-md data-[state=active]:bg-[#4FC3F7] data-[state=active]:text-white data-[state=inactive]:bg-transparent data-[state=inactive]:text-gray-600 hover:bg-gray-100 transition-colors flex items-center justify-center gap-2"
          >
            <Heart className="w-4 h-4" />
            <span>AI Analysis</span>
          </TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="shadow-lg border-0 bg-gradient-to-br from-blue-50 to-white">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm text-gray-600 flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  Total Students
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl text-[#4FC3F7]">{totalStudents}</div>
                <p className="text-xs text-gray-500 mt-1">Active participants</p>
              </CardContent>
            </Card>

            <Card className="shadow-lg border-0 bg-gradient-to-br from-green-50 to-white">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm text-gray-600">Average BMI</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl text-[#A5D6A7]">{avgBmi}</div>
                <p className="text-xs text-gray-500 mt-1">Group average</p>
              </CardContent>
            </Card>

            <Card className="shadow-lg border-0 bg-gradient-to-br from-green-50 to-white">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm text-gray-600">Normal Weight</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl text-green-600">{normalCount}</div>
                <p className="text-xs text-gray-500 mt-1">Healthy students</p>
              </CardContent>
            </Card>

            <Card className="shadow-lg border-0 bg-gradient-to-br from-red-50 to-white">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm text-gray-600">At Risk</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl text-red-600">{atRiskCount}</div>
                <p className="text-xs text-gray-500 mt-1">Need attention</p>
              </CardContent>
            </Card>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="shadow-lg border-0">
              <CardHeader>
                <CardTitle>BMI Status Distribution</CardTitle>
                <CardDescription>Student health status breakdown</CardDescription>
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
                <CardTitle>Average BMI by Group</CardTitle>
                <CardDescription>Compare health metrics across groups</CardDescription>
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
        <TabsContent value="students" className="space-y-6">
          <Card className="shadow-lg border-0">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5 text-[#4FC3F7]" />
                Student Health Records
              </CardTitle>
              <CardDescription>Detailed view of all student health metrics</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="mb-4">
                <Label>Filter by Group</Label>
                <select 
                  className="w-full md:w-64 mt-2 h-10 rounded-md border border-input bg-background px-3"
                  value={selectedGroup}
                  onChange={(e) => setSelectedGroup(e.target.value)}
                  disabled={loadingGroups}
                >
                  <option value="all">All Groups</option>
                  {groups.map(group => (
                    <option key={group.group_id} value={group.group_id.toString()}>
                      {group.name}
                    </option>
                  ))}
                </select>
              </div>

              {loadingGroups || studentsLoading ? (
                <div className="py-8 text-center">
                  <p className="text-sm text-gray-500">Loading student records...</p>
                </div>
              ) : groups.length === 0 ? (
                <div className="py-8 text-center">
                  <p className="text-sm text-gray-500">
                    No groups yet. Create one to start collecting student data.
                  </p>
                </div>
              ) : students.length === 0 ? (
                <div className="py-8 text-center">
                  <p className="text-sm text-gray-500">
                    No student data yet. Ask learners to join your groups and log their metrics.
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>ID</TableHead>
                        <TableHead>Name</TableHead>
                        <TableHead>Group</TableHead>
                        <TableHead>Age</TableHead>
                        <TableHead>BMI</TableHead>
                        <TableHead>BMR</TableHead>
                        <TableHead>TEE</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Activity</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {students.map((student) => (
                        <TableRow key={student.id}>
                          <TableCell className="font-medium">{student.id}</TableCell>
                          <TableCell>{student.name}</TableCell>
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
                              {student.status}
                            </Badge>
                          </TableCell>
                          <TableCell>{student.activity}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Groups Tab */}
        <TabsContent value="groups" className="space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-xl">Manage Student Groups</h3>
              <p className="text-sm text-gray-600 mt-1">Create and organize groups for research cohorts</p>
            </div>
            <Dialog open={showNewGroupDialog} onOpenChange={setShowNewGroupDialog}>
              <DialogTrigger asChild>
                <Button className="bg-[#4FC3F7] hover:bg-[#4FC3F7]/90 text-white">
                  <Plus className="w-4 h-4 mr-2" />
                  New Group
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Create New Group</DialogTitle>
                  <DialogDescription>Add a new student group for monitoring</DialogDescription>
                </DialogHeader>
                <div className="space-y-4 pt-4">
                  <div className="space-y-2">
                    <Label htmlFor="groupName">Group Name</Label>
                    <Input
                      id="groupName"
                      placeholder="e.g., Physics Year 2"
                      value={newGroupName}
                      onChange={(e) => setNewGroupName(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="groupDesc">Description</Label>
                    <Input
                      id="groupDesc"
                      placeholder="Brief description"
                      value={newGroupDesc}
                      onChange={(e) => setNewGroupDesc(e.target.value)}
                    />
                  </div>
                  <Button onClick={handleCreateGroup} className="w-full bg-[#4FC3F7] hover:bg-[#4FC3F7]/90 text-white">
                    Create Group
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {loadingGroups ? (
            <div className="py-12 text-center">
              <p className="text-sm text-gray-500">Loading your groups...</p>
            </div>
          ) : groups.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-sm text-gray-500">
                No groups yet. Create one to start collecting student data.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {groups.map((group) => (
                <Card key={group.group_id} className="shadow-lg border-0 hover:shadow-xl transition-shadow">
                  <CardHeader>
                    <CardTitle className="text-lg">{group.name}</CardTitle>
                    <CardDescription>{group.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Students:</span>
                      <span className="font-medium">{group.students ?? 0}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Avg BMI:</span>
                      <span className="font-medium">{group.avgBmi ?? '—'}</span>
                    </div>
                    <div className="flex justify-between text-sm items-center border rounded-md px-3 py-2">
                      <span className="text-gray-600">Join Code:</span>
                      <button
                        className="text-sm font-mono text-[#4FC3F7]"
                        onClick={() => copyJoinCode(group.join_code)}
                      >
                        {copiedCode === group.join_code ? 'Copied!' : group.join_code}
                      </button>
                    </div>
                    <div className="pt-2 space-y-2">
                      <Button 
                        variant="outline" 
                        className="w-full text-[#4FC3F7] border-[#4FC3F7] hover:bg-[#4FC3F7]/10"
                        onClick={() => {
                          setSelectedGroup(group.group_id.toString());
                          setActiveTab('students');
                        }}
                      >
                        <BarChart3 className="w-4 h-4 mr-2" />
                        View Details
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        {/* AI Analysis Tab */}
        <TabsContent value="ai-analysis" className="space-y-6">
          {groups.length === 0 ? (
            <Card className="shadow-lg border-0">
              <CardContent className="py-12 text-center">
                <p className="text-gray-500 mb-4">
                  Create at least one group to use AI analysis
                </p>
                <Button
                  onClick={() => setShowNewGroupDialog(true)}
                  className="bg-[#4FC3F7] hover:bg-[#4FC3F7]/90 text-white"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Create Your First Group
                </Button>
              </CardContent>
            </Card>
          ) : (
            <GroupAnalysisAI groups={groups} />
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
