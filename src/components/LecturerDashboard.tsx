import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Users, Download, Plus, BarChart3, User, Trash2, Copy, Check } from 'lucide-react';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface Student {
  id: string;
  name: string;
  email: string;
  age: number;
  bmi: number;
  bmr: number;
  tee: number;
  status: string;
  activity: string;
  group: string;
}

interface Group {
  id: string;
  name: string;
  description: string;
  students: number;
  avgBmi: number;
  joinCode: string;
}

export function LecturerDashboard() {
  const [groups, setGroups] = useState<Group[]>([
    { id: '1', name: 'Computer Science Year 3', description: 'Third year CS students', students: 45, avgBmi: 23.8, joinCode: 'CS2025' },
    { id: '2', name: 'Engineering Year 2', description: 'Second year engineering cohort', students: 38, avgBmi: 24.5, joinCode: 'ENG2024' },
    { id: '3', name: 'Business Studies Year 1', description: 'First year business students', students: 52, avgBmi: 22.9, joinCode: 'BUS2025' }
  ]);

  const [students, setStudents] = useState<Student[]>([
    { id: 'S001', name: 'Alice Johnson', email: 'alice@example.com', age: 21, bmi: 22.5, bmr: 1450, tee: 2248, status: 'Normal', activity: 'Moderate', group: 'Computer Science Year 3' },
    { id: 'S002', name: 'Bob Smith', email: 'bob@example.com', age: 20, bmi: 26.3, bmr: 1680, tee: 2604, status: 'Overweight', activity: 'Moderate', group: 'Computer Science Year 3' },
    { id: 'S003', name: 'Carol White', email: 'carol@example.com', age: 22, bmi: 21.8, bmr: 1420, tee: 2201, status: 'Normal', activity: 'Moderate', group: 'Computer Science Year 3' },
    { id: 'S004', name: 'David Lee', email: 'david@example.com', age: 19, bmi: 28.5, bmr: 1720, tee: 2666, status: 'Overweight', activity: 'Light', group: 'Engineering Year 2' },
    { id: 'S005', name: 'Emma Wilson', email: 'emma@example.com', age: 21, bmi: 23.1, bmr: 1460, tee: 2263, status: 'Normal', activity: 'Moderate', group: 'Engineering Year 2' },
    { id: 'S006', name: 'Frank Brown', email: 'frank@example.com', age: 18, bmi: 24.2, bmr: 1590, tee: 2465, status: 'Normal', activity: 'Moderate', group: 'Business Studies Year 1' },
    { id: 'S007', name: 'Grace Kim', email: 'grace@example.com', age: 20, bmi: 20.5, bmr: 1380, tee: 2139, status: 'Normal', activity: 'Moderate', group: 'Business Studies Year 1' },
    { id: 'S008', name: 'Henry Chen', email: 'henry@example.com', age: 22, bmi: 31.2, bmr: 1850, tee: 2868, status: 'Obese', activity: 'Sedentary', group: 'Computer Science Year 3' }
  ]);

  const [selectedGroup, setSelectedGroup] = useState<string>('all');
  const [newGroupName, setNewGroupName] = useState('');
  const [newGroupDesc, setNewGroupDesc] = useState('');
  const [showNewGroupDialog, setShowNewGroupDialog] = useState(false);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const filteredStudents = selectedGroup === 'all' 
    ? students 
    : students.filter(s => s.group === groups.find(g => g.id === selectedGroup)?.name);

  // Statistics
  const totalStudents = filteredStudents.length;
  const avgBmi = filteredStudents.length > 0 
    ? (filteredStudents.reduce((sum, s) => sum + s.bmi, 0) / filteredStudents.length).toFixed(1)
    : '0';
  const normalCount = filteredStudents.filter(s => s.status === 'Normal').length;
  const atRiskCount = filteredStudents.filter(s => s.status === 'Overweight' || s.status === 'Obese').length;

  // Chart data
  const statusDistribution = [
    { name: 'Normal', value: filteredStudents.filter(s => s.status === 'Normal').length, color: '#10b981' },
    { name: 'Underweight', value: filteredStudents.filter(s => s.status === 'Underweight').length, color: '#f59e0b' },
    { name: 'Overweight', value: filteredStudents.filter(s => s.status === 'Overweight').length, color: '#fb923c' },
    { name: 'Obese', value: filteredStudents.filter(s => s.status === 'Obese').length, color: '#ef4444' }
  ].filter(item => item.value > 0);

  const groupComparison = groups.map(group => ({
    name: group.name.split(' ').slice(0, 2).join(' '),
    avgBmi: group.avgBmi,
    students: group.students
  }));

  const handleExportData = () => {
    const csvContent = [
      ['ID', 'Name', 'Email', 'Age', 'Group', 'BMI', 'BMR', 'TEE', 'Status', 'Activity Level'].join(','),
      ...filteredStudents.map(s => [
        s.id, s.name, s.email, s.age, s.group, s.bmi, s.bmr, s.tee, s.status, s.activity
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `medisight_export_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  const generateJoinCode = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let code = '';
    for (let i = 0; i < 6; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
  };

  const copyJoinCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const handleCreateGroup = () => {
    if (newGroupName.trim()) {
      const newGroup: Group = {
        id: (groups.length + 1).toString(),
        name: newGroupName,
        description: newGroupDesc,
        students: 0,
        avgBmi: 0,
        joinCode: generateJoinCode()
      };
      setGroups([...groups, newGroup]);
      setNewGroupName('');
      setNewGroupDesc('');
      setShowNewGroupDialog(false);
    }
  };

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
          </div>
          <Button 
            onClick={handleExportData}
            className="bg-[#A5D6A7] hover:bg-[#A5D6A7]/90 text-white"
          >
            <Download className="w-4 h-4 mr-2" />
            Export Results
          </Button>
        </div>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3 h-12">
          <TabsTrigger value="overview" className="text-sm">📊 Overview</TabsTrigger>
          <TabsTrigger value="students" className="text-sm">👩‍🎓 Student Data</TabsTrigger>
          <TabsTrigger value="groups" className="text-sm">📋 Manage Groups</TabsTrigger>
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
                >
                  <option value="all">All Groups</option>
                  {groups.map(group => (
                    <option key={group.id} value={group.id}>{group.name}</option>
                  ))}
                </select>
              </div>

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
                    {filteredStudents.map(student => (
                      <TableRow key={student.id}>
                        <TableCell className="font-medium">{student.id}</TableCell>
                        <TableCell>{student.name}</TableCell>
                        <TableCell className="text-sm">{student.group}</TableCell>
                        <TableCell>{student.age}</TableCell>
                        <TableCell>{student.bmi}</TableCell>
                        <TableCell>{student.bmr}</TableCell>
                        <TableCell>{student.tee}</TableCell>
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {groups.map(group => (
              <Card key={group.id} className="shadow-lg border-0 hover:shadow-xl transition-shadow">
                <CardHeader>
                  <CardTitle className="text-lg">{group.name}</CardTitle>
                  <CardDescription>{group.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Students:</span>
                    <span className="font-medium">{group.students}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Avg BMI:</span>
                    <span className="font-medium">{group.avgBmi}</span>
                  </div>
                  <div className="pt-2 space-y-2">
                    <Button 
                      variant="outline" 
                      className="w-full text-[#4FC3F7] border-[#4FC3F7] hover:bg-[#4FC3F7]/10"
                      onClick={() => setSelectedGroup(group.id)}
                    >
                      <BarChart3 className="w-4 h-4 mr-2" />
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
