import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from './ui/command';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { Activity, Plus, Trash2, Search, Calendar, Clock, Zap } from 'lucide-react';
import { physicalActivities, categories, getActivitiesByCategory, searchActivities } from '../data/physical-activities';

export interface ActivityLog {
  id: string;
  activityId: string;
  activityName: string;
  category: string;
  mets: number;
  durationMinutes: number;
  frequency: 'once' | 'daily' | 'custom';
  timesPerWeek: number;
}

interface ActivityTrackerProps {
  userWeight: number;
  onActivitiesChange: (activities: ActivityLog[]) => void;
}

export function ActivityTracker({ userWeight, onActivitiesChange }: ActivityTrackerProps) {
  const [activities, setActivities] = useState<ActivityLog[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddingActivity, setIsAddingActivity] = useState(false);
  
  // New activity form state
  const [newActivity, setNewActivity] = useState({
    activityId: '',
    durationMinutes: '',
    frequency: 'once' as 'once' | 'daily' | 'custom',
    timesPerWeek: '1'
  });

  const handleAddActivity = () => {
    if (!newActivity.activityId || !newActivity.durationMinutes) return;

    const selectedActivityData = physicalActivities.find(a => a.id === newActivity.activityId);
    if (!selectedActivityData) return;

    let timesPerWeek = 1;
    if (newActivity.frequency === 'daily') {
      timesPerWeek = 7;
    } else if (newActivity.frequency === 'custom') {
      timesPerWeek = parseInt(newActivity.timesPerWeek) || 1;
    }

    const activityLog: ActivityLog = {
      id: `${Date.now()}_${Math.random()}`,
      activityId: selectedActivityData.id,
      activityName: selectedActivityData.activity,
      category: selectedActivityData.category,
      mets: selectedActivityData.mets,
      durationMinutes: parseInt(newActivity.durationMinutes),
      frequency: newActivity.frequency,
      timesPerWeek
    };

    const updatedActivities = [...activities, activityLog];
    setActivities(updatedActivities);
    onActivitiesChange(updatedActivities);

    // Reset form
    setNewActivity({
      activityId: '',
      durationMinutes: '',
      frequency: 'once',
      timesPerWeek: '1'
    });
    setIsAddingActivity(false);
    setSearchQuery('');
    setSelectedCategory('all');
  };

  const handleRemoveActivity = (id: string) => {
    const updatedActivities = activities.filter(a => a.id !== id);
    setActivities(updatedActivities);
    onActivitiesChange(updatedActivities);
  };

  const calculateWeeklyCalories = (activity: ActivityLog) => {
    // Calories = MET × weight(kg) × duration(hours) × frequency
    const durationHours = activity.durationMinutes / 60;
    const caloriesPerSession = activity.mets * userWeight * durationHours;
    const weeklyCalories = caloriesPerSession * activity.timesPerWeek;
    return Math.round(weeklyCalories);
  };

  const getTotalWeeklyCalories = () => {
    return activities.reduce((total, activity) => total + calculateWeeklyCalories(activity), 0);
  };

  const getAverageDailyCalories = () => {
    return Math.round(getTotalWeeklyCalories() / 7);
  };

  // Filter activities based on category or search
  const getFilteredActivities = () => {
    if (searchQuery) {
      return searchActivities(searchQuery);
    }
    if (selectedCategory && selectedCategory !== 'all') {
      return getActivitiesByCategory(selectedCategory);
    }
    return physicalActivities;
  };

  const selectedActivityData = newActivity.activityId 
    ? physicalActivities.find(a => a.id === newActivity.activityId)
    : null;

  return (
    <Card className="shadow-lg border-0">
      <CardHeader className="bg-gradient-to-r from-[#A5D6A7]/10 to-[#4FC3F7]/10">
        <CardTitle className="flex items-center gap-2">
          <Activity className="w-5 h-5 text-[#A5D6A7]" />
          Weekly Activity Tracker
        </CardTitle>
        <CardDescription>
          Log your physical activities for the past week based on the Compendium of Physical Activities
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-6">
        {/* Summary Cards */}
        {activities.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <Card className="bg-gradient-to-br from-[#4FC3F7]/10 to-white border-[#4FC3F7]/20">
              <CardContent className="pt-4">
                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="w-4 h-4 text-[#4FC3F7]" />
                  <p className="text-sm text-gray-600">Activities Logged</p>
                </div>
                <p className="text-2xl">{activities.length}</p>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-[#A5D6A7]/10 to-white border-[#A5D6A7]/20">
              <CardContent className="pt-4">
                <div className="flex items-center gap-2 mb-2">
                  <Zap className="w-4 h-4 text-[#A5D6A7]" />
                  <p className="text-sm text-gray-600">Weekly Burn</p>
                </div>
                <p className="text-2xl">{getTotalWeeklyCalories()} kcal</p>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-[#4FC3F7]/10 to-white border-[#4FC3F7]/20">
              <CardContent className="pt-4">
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="w-4 h-4 text-[#4FC3F7]" />
                  <p className="text-sm text-gray-600">Daily Average</p>
                </div>
                <p className="text-2xl">{getAverageDailyCalories()} kcal/day</p>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Activity List */}
        {activities.length > 0 && (
          <div className="mb-6 space-y-3">
            <h3 className="text-sm">Logged Activities</h3>
            <ScrollArea className="h-[200px] rounded-lg border p-4">
              <div className="space-y-2">
                {activities.map((activity) => (
                  <div
                    key={activity.id}
                    className="flex items-start justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <Badge variant="outline" className="text-xs bg-white">
                          {activity.category}
                        </Badge>
                        <Badge className="text-xs bg-[#4FC3F7] text-white border-0">
                          {activity.mets} METs
                        </Badge>
                      </div>
                      <p className="text-sm mb-1">{activity.activityName}</p>
                      <div className="flex items-center gap-3 text-xs text-gray-600">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {activity.durationMinutes} min
                        </span>
                        <span>
                          {activity.frequency === 'daily' 
                            ? 'Daily (7×/week)' 
                            : activity.frequency === 'custom'
                            ? `${activity.timesPerWeek}×/week`
                            : 'Once this week'}
                        </span>
                        <span className="flex items-center gap-1">
                          <Zap className="w-3 h-3 text-[#A5D6A7]" />
                          {calculateWeeklyCalories(activity)} kcal/week
                        </span>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleRemoveActivity(activity.id)}
                      className="text-red-500 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>
        )}

        {/* Add Activity Button/Form */}
        {!isAddingActivity ? (
          <Button
            onClick={() => setIsAddingActivity(true)}
            className="w-full bg-gradient-to-r from-[#A5D6A7] to-[#4FC3F7] text-white hover:opacity-90"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Activity
          </Button>
        ) : (
          <div className="space-y-4 border rounded-lg p-4 bg-gray-50">
            <div className="flex items-center justify-between">
              <h3 className="text-sm">Add New Activity</h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setIsAddingActivity(false);
                  setNewActivity({
                    activityId: '',
                    durationMinutes: '',
                    frequency: 'once',
                    timesPerWeek: '1'
                  });
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
              >
                Cancel
              </Button>
            </div>

            {/* Category Filter */}
            <div className="space-y-2">
              <Label>Filter by Category (Optional)</Label>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="All categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All categories</SelectItem>
                  {categories.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Activity Search/Select */}
            <div className="space-y-2">
              <Label>Select Activity *</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    role="combobox"
                    className="w-full justify-between h-auto min-h-[44px]"
                  >
                    {selectedActivityData ? (
                      <span className="text-left">
                        {selectedActivityData.activity}
                        <span className="text-xs text-gray-500 ml-2">
                          ({selectedActivityData.mets} METs)
                        </span>
                      </span>
                    ) : (
                      <span className="text-gray-500">Search for an activity...</span>
                    )}
                    <Search className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-[400px] p-0" align="start">
                  <Command shouldFilter={false}>
                    <CommandInput 
                      placeholder="Search activities..." 
                      value={searchQuery}
                      onValueChange={setSearchQuery}
                    />
                    <CommandList>
                      <CommandEmpty>No activity found.</CommandEmpty>
                      {categories.map((category) => {
                        const categoryActivities = getFilteredActivities().filter(
                          a => a.category === category
                        );
                        
                        if (categoryActivities.length === 0) return null;
                        
                        return (
                          <CommandGroup key={category} heading={category}>
                            {categoryActivities.map((activity) => (
                              <CommandItem
                                key={activity.id}
                                value={activity.id}
                                onSelect={() => {
                                  setNewActivity({ ...newActivity, activityId: activity.id });
                                }}
                                className="cursor-pointer"
                              >
                                <div className="flex items-center justify-between w-full">
                                  <span className="text-sm">{activity.activity}</span>
                                  <Badge variant="secondary" className="text-xs">
                                    {activity.mets} METs
                                  </Badge>
                                </div>
                              </CommandItem>
                            ))}
                          </CommandGroup>
                        );
                      })}
                    </CommandList>
                  </Command>
                </PopoverContent>
              </Popover>
            </div>

            {/* Duration */}
            <div className="space-y-2">
              <Label htmlFor="duration">Duration per Session (minutes) *</Label>
              <Input
                id="duration"
                type="number"
                min="1"
                placeholder="30"
                value={newActivity.durationMinutes}
                onChange={(e) => setNewActivity({ ...newActivity, durationMinutes: e.target.value })}
              />
            </div>

            {/* Frequency */}
            <div className="space-y-2">
              <Label htmlFor="frequency">How often did you do this activity?</Label>
              <Select 
                value={newActivity.frequency} 
                onValueChange={(value: 'once' | 'daily' | 'custom') => 
                  setNewActivity({ ...newActivity, frequency: value })
                }
              >
                <SelectTrigger id="frequency">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="once">Once this week</SelectItem>
                  <SelectItem value="daily">Daily (7× per week)</SelectItem>
                  <SelectItem value="custom">Custom frequency</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Custom Frequency */}
            {newActivity.frequency === 'custom' && (
              <div className="space-y-2">
                <Label htmlFor="timesPerWeek">Times per Week</Label>
                <Input
                  id="timesPerWeek"
                  type="number"
                  min="1"
                  max="7"
                  placeholder="3"
                  value={newActivity.timesPerWeek}
                  onChange={(e) => setNewActivity({ ...newActivity, timesPerWeek: e.target.value })}
                />
              </div>
            )}

            {/* Preview Calculation */}
            {selectedActivityData && newActivity.durationMinutes && (
              <div className="p-3 bg-[#4FC3F7]/10 rounded-lg">
                <p className="text-xs text-gray-600 mb-1">Estimated calories burned:</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-lg">
                    {Math.round(
                      selectedActivityData.mets * 
                      userWeight * 
                      (parseInt(newActivity.durationMinutes) / 60) *
                      (newActivity.frequency === 'daily' ? 7 : 
                       newActivity.frequency === 'custom' ? parseInt(newActivity.timesPerWeek) || 1 : 1)
                    )}
                  </span>
                  <span className="text-sm text-gray-600">kcal/week</span>
                </div>
              </div>
            )}

            <Button
              onClick={handleAddActivity}
              disabled={!newActivity.activityId || !newActivity.durationMinutes}
              className="w-full bg-[#A5D6A7] hover:bg-[#A5D6A7]/90 text-white"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add to Log
            </Button>
          </div>
        )}

        {activities.length === 0 && !isAddingActivity && (
          <p className="text-center text-sm text-gray-500 mt-4">
            No activities logged yet. Add your first activity to start tracking!
          </p>
        )}
      </CardContent>
    </Card>
  );
}
