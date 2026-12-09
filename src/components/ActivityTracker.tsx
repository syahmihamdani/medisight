import { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from './ui/command';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { Plus, Trash2, Search, Calendar, Clock, Zap, ChevronDown, X } from 'lucide-react';
import { physicalActivities, categories, getActivitiesByCategory, searchActivities } from '../data/physical-activities';
import { useLanguage } from '../i18n';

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
  initialActivities?: ActivityLog[];
}

// 12 common activities mapping to compendium entries
const QUICK_PICKS = [
  { emoji: '🚶', label: 'Walking',         id: 'act_17151', category: 'Walking' },
  { emoji: '🏃', label: 'Running',         id: 'act_12050', category: 'Running' },
  { emoji: '🚴', label: 'Cycling',         id: 'act_01015', category: 'Bicycling' },
  { emoji: '🏊', label: 'Swimming',        id: 'act_18310', category: 'Water Activities' },
  { emoji: '⚽', label: 'Football',        id: 'act_15610', category: 'Sports' },
  { emoji: '🏋️', label: 'Weight Training', id: 'act_02050', category: 'Conditioning Exercise' },
  { emoji: '🧘', label: 'Yoga',            id: 'act_02160', category: 'Conditioning Exercise' },
  { emoji: '🪜', label: 'Stair Climbing',  id: 'act_17070', category: 'Walking' },
  { emoji: '🏸', label: 'Badminton',       id: 'act_15030', category: 'Sports' },
  { emoji: '🧹', label: 'Housework',       id: 'act_05030', category: 'Home Activities' },
  { emoji: '🚗', label: 'Driving',         id: 'act_16050', category: 'Transportation' },
  { emoji: '💻', label: 'Desk Work',       id: 'act_11580', category: 'Occupation' },
];

export function ActivityTracker({ userWeight, onActivitiesChange, initialActivities }: ActivityTrackerProps) {
  const [activities, setActivities] = useState<ActivityLog[]>(initialActivities ?? []);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddingActivity, setIsAddingActivity] = useState(false);
  const [showFullSearch, setShowFullSearch] = useState(false);
  const { t } = useLanguage();

  const [newActivity, setNewActivity] = useState({
    activityId: '',
    durationMinutes: '',
    frequency: 'once' as 'once' | 'daily' | 'custom',
    timesPerWeek: '1',
  });

  const resetForm = () => {
    setNewActivity({ activityId: '', durationMinutes: '', frequency: 'once', timesPerWeek: '1' });
    setIsAddingActivity(false);
    setShowFullSearch(false);
    setSearchQuery('');
    setSelectedCategory('all');
  };

  const handleAddActivity = () => {
    if (!newActivity.activityId || !newActivity.durationMinutes) return;
    const selectedActivityData = physicalActivities.find(a => a.id === newActivity.activityId);
    if (!selectedActivityData) return;

    let timesPerWeek = 1;
    if (newActivity.frequency === 'daily') timesPerWeek = 7;
    else if (newActivity.frequency === 'custom') timesPerWeek = parseInt(newActivity.timesPerWeek) || 1;

    const activityLog: ActivityLog = {
      id: `${Date.now()}_${Math.random()}`,
      activityId: selectedActivityData.id,
      activityName: selectedActivityData.activity,
      category: selectedActivityData.category,
      mets: selectedActivityData.mets,
      durationMinutes: parseInt(newActivity.durationMinutes),
      frequency: newActivity.frequency,
      timesPerWeek,
    };

    const updatedActivities = [...activities, activityLog];
    setActivities(updatedActivities);
    onActivitiesChange(updatedActivities);
    resetForm();
  };

  const handleQuickPick = (pick: typeof QUICK_PICKS[0]) => {
    const found =
      physicalActivities.find(a => a.id === pick.id) ??
      physicalActivities.find(a => a.category === pick.category);
    setNewActivity({ activityId: found?.id ?? '', durationMinutes: '', frequency: 'once', timesPerWeek: '1' });
    setShowFullSearch(false);
    setIsAddingActivity(true);
  };

  const handleRemoveActivity = (id: string) => {
    const updatedActivities = activities.filter(a => a.id !== id);
    setActivities(updatedActivities);
    onActivitiesChange(updatedActivities);
  };

  const calculateWeeklyCalories = (activity: ActivityLog) => {
    const durationHours = activity.durationMinutes / 60;
    return Math.round(activity.mets * userWeight * durationHours * activity.timesPerWeek);
  };

  const getTotalWeeklyCalories = () =>
    activities.reduce((total, a) => total + calculateWeeklyCalories(a), 0);

  const getAverageDailyCalories = () => Math.round(getTotalWeeklyCalories() / 7);

  const getFilteredActivities = () => {
    if (searchQuery) return searchActivities(searchQuery);
    if (selectedCategory && selectedCategory !== 'all') return getActivitiesByCategory(selectedCategory);
    return physicalActivities;
  };

  const selectedActivityData = newActivity.activityId
    ? physicalActivities.find(a => a.id === newActivity.activityId)
    : null;

  return (
    <div className="space-y-5">

      {/* ─── Summary Stats (shown once activities are logged) ─── */}
      {activities.length > 0 && (
        <div className="grid grid-cols-3 gap-3">
          <Card className="bg-gradient-to-br from-[#4FC3F7]/10 to-white border-[#4FC3F7]/20">
            <CardContent className="pt-4 pb-3">
              <div className="flex items-center gap-1.5 mb-1">
                <Calendar className="w-3.5 h-3.5 text-[#4FC3F7]" />
                <p className="text-xs text-gray-500">{t("tracker.activities")}</p>
              </div>
              <p className="text-2xl font-semibold">{activities.length}</p>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-[#A5D6A7]/10 to-white border-[#A5D6A7]/20">
            <CardContent className="pt-4 pb-3">
              <div className="flex items-center gap-1.5 mb-1">
                <Zap className="w-3.5 h-3.5 text-[#A5D6A7]" />
                <p className="text-xs text-gray-500">{t("tracker.weeklyBurn")}</p>
              </div>
              <p className="text-2xl font-semibold">{getTotalWeeklyCalories()} <span className="text-sm font-normal text-gray-500">kcal</span></p>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-[#4FC3F7]/10 to-white border-[#4FC3F7]/20">
            <CardContent className="pt-4 pb-3">
              <div className="flex items-center gap-1.5 mb-1">
                <Clock className="w-3.5 h-3.5 text-[#4FC3F7]" />
                <p className="text-xs text-gray-500">{t("tracker.dailyAvg")}</p>
              </div>
              <p className="text-2xl font-semibold">{getAverageDailyCalories()} <span className="text-sm font-normal text-gray-500">kcal</span></p>
            </CardContent>
          </Card>
        </div>
      )}

      {/* ─── Logged activity list ─── */}
      {activities.length > 0 && (
        <div className="space-y-2">
          <p className="text-sm font-medium text-gray-600">{t("tracker.loggedActivities")}</p>
          <ScrollArea className="max-h-52 rounded-lg border p-3">
            <div className="space-y-2">
              {activities.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-start justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge variant="outline" className="text-xs bg-white">{activity.category}</Badge>
                      <Badge className="text-xs bg-[#4FC3F7] text-white border-0">{activity.mets} METs</Badge>
                    </div>
                    <p className="text-sm font-medium mb-1">{activity.activityName}</p>
                    <div className="flex items-center gap-3 text-xs text-gray-500">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />{activity.durationMinutes} {t("tracker.min")}
                      </span>
                      <span>
                        {activity.frequency === 'daily'
                          ? t("tracker.dailyLabel")
                          : activity.frequency === 'custom'
                          ? t("tracker.customLabel", { times: activity.timesPerWeek })
                          : t("tracker.onceLabel")}
                      </span>
                      <span className="flex items-center gap-1 text-[#A5D6A7]">
                        <Zap className="w-3 h-3" />{calculateWeeklyCalories(activity)} {t("tracker.kcalWeek")}
                      </span>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleRemoveActivity(activity.id)}
                    className="text-red-400 hover:text-red-600 hover:bg-red-50 ml-2 shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          </ScrollArea>
        </div>
      )}

      {/* ─── Add activity area ─── */}
      {!isAddingActivity ? (
        <div className="space-y-3">
          {/* Quick Pick grid */}
          <p className="text-sm font-medium text-gray-600">
            {activities.length === 0 ? t("tracker.whatDidYouDo") : t("tracker.addAnother")}
          </p>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
            {QUICK_PICKS.map((pick) => (
              <button
                key={pick.id}
                onClick={() => handleQuickPick(pick)}
                className="flex flex-col items-center justify-center gap-1.5 p-3 rounded-xl border border-gray-200 bg-white hover:border-[#4FC3F7] hover:bg-[#4FC3F7]/5 hover:shadow-sm transition-all text-center group"
              >
                <span className="text-2xl leading-none">{pick.emoji}</span>
                <span className="text-xs text-gray-600 group-hover:text-[#4FC3F7] font-medium leading-tight">{pick.label}</span>
              </button>
            ))}
          </div>

          {/* Full search link */}
          <button
            onClick={() => { setShowFullSearch(true); setIsAddingActivity(true); }}
            className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-[#4FC3F7] transition-colors mx-auto"
          >
            <Search className="w-3.5 h-3.5" />
            {t("tracker.browseAll")}
            <ChevronDown className="w-3.5 h-3.5" />
          </button>
        </div>
      ) : (
        /* ─── Duration / Frequency Form ─── */
        <div className="space-y-4 border rounded-xl p-4 bg-gray-50 animate-in fade-in duration-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold">
                {selectedActivityData ? selectedActivityData.activity : t("tracker.selectActivity")}
              </p>
              {selectedActivityData && (
                <p className="text-xs text-gray-500">{selectedActivityData.mets} METs · {selectedActivityData.category}</p>
              )}
            </div>
            <Button variant="ghost" size="sm" onClick={resetForm} className="text-gray-400 hover:text-gray-600">
              <X className="w-4 h-4" />
            </Button>
          </div>

          {/* Full compendium search — only shown when "Browse all" was clicked */}
          {showFullSearch && (
            <div className="space-y-3">
              <div className="space-y-1">
                <Label className="text-xs">{t("tracker.filterByCategory")}</Label>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="h-9 text-sm">
                    <SelectValue placeholder={t("tracker.allCategories")} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">{t("tracker.allCategories")}</SelectItem>
                    {categories.map((cat) => (
                      <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1">
                <Label className="text-xs">{t("tracker.selectActivityLabel")}</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" role="combobox" className="w-full justify-between h-auto min-h-[40px] text-sm">
                      {selectedActivityData ? (
                        <span className="text-left truncate">
                          {selectedActivityData.activity}
                          <span className="text-xs text-gray-400 ml-2">({selectedActivityData.mets} METs)</span>
                        </span>
                      ) : (
                        <span className="text-gray-400">{t("tracker.searchPlaceholder")}</span>
                      )}
                      <Search className="ml-2 h-4 w-4 shrink-0 opacity-40" />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-[380px] p-0" align="start">
                    <Command shouldFilter={false}>
                      <CommandInput
                        placeholder={t("tracker.searchActivities")}
                        value={searchQuery}
                        onValueChange={setSearchQuery}
                      />
                      <CommandList>
                        <CommandEmpty>{t("tracker.noActivityFound")}</CommandEmpty>
                        {categories.map((category) => {
                          const categoryActivities = getFilteredActivities().filter(a => a.category === category);
                          if (categoryActivities.length === 0) return null;
                          return (
                            <CommandGroup key={category} heading={category}>
                              {categoryActivities.map((activity) => (
                                <CommandItem
                                  key={activity.id}
                                  value={activity.id}
                                  onSelect={() => setNewActivity({ ...newActivity, activityId: activity.id })}
                                  className="cursor-pointer"
                                >
                                  <div className="flex items-center justify-between w-full">
                                    <span className="text-sm">{activity.activity}</span>
                                    <Badge variant="secondary" className="text-xs">{activity.mets} METs</Badge>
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
            </div>
          )}

          {/* Duration */}
          <div className="space-y-1">
            <Label htmlFor="duration" className="text-xs">{t("tracker.duration")}</Label>
            <Input
              id="duration"
              type="number"
              min="1"
              placeholder="30"
              className="h-10"
              value={newActivity.durationMinutes}
              onChange={(e) => setNewActivity({ ...newActivity, durationMinutes: e.target.value })}
            />
          </div>

          {/* Frequency */}
          <div className="space-y-1">
            <Label htmlFor="frequency" className="text-xs">{t("tracker.howOften")}</Label>
            <Select
              value={newActivity.frequency}
              onValueChange={(value: 'once' | 'daily' | 'custom') =>
                setNewActivity({ ...newActivity, frequency: value })
              }
            >
              <SelectTrigger id="frequency" className="h-10 text-sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="once">{t("tracker.onceThisWeek")}</SelectItem>
                <SelectItem value="daily">{t("tracker.daily")}</SelectItem>
                <SelectItem value="custom">{t("tracker.customFrequency")}</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {newActivity.frequency === 'custom' && (
            <div className="space-y-1">
              <Label htmlFor="timesPerWeek" className="text-xs">{t("tracker.timesPerWeek")}</Label>
              <Input
                id="timesPerWeek"
                type="number"
                min="1"
                max="7"
                placeholder="3"
                className="h-10"
                value={newActivity.timesPerWeek}
                onChange={(e) => setNewActivity({ ...newActivity, timesPerWeek: e.target.value })}
              />
            </div>
          )}

          {/* Calorie preview */}
          {selectedActivityData && newActivity.durationMinutes && (
            <div className="p-3 bg-[#4FC3F7]/10 rounded-lg">
              <p className="text-xs text-gray-500 mb-1">{t("tracker.estimatedCalories")}</p>
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-semibold">
                  {Math.round(
                    selectedActivityData.mets *
                    userWeight *
                    (parseInt(newActivity.durationMinutes) / 60) *
                    (newActivity.frequency === 'daily' ? 7 : newActivity.frequency === 'custom' ? parseInt(newActivity.timesPerWeek) || 1 : 1)
                  )}
                </span>
                <span className="text-sm text-gray-500">{t("tracker.kcalWeek")}</span>
              </div>
            </div>
          )}

          <Button
            onClick={handleAddActivity}
            disabled={!newActivity.activityId || !newActivity.durationMinutes}
            className="w-full bg-gradient-to-r from-[#A5D6A7] to-[#4FC3F7] text-white hover:opacity-90"
          >
            <Plus className="w-4 h-4 mr-2" />
            {t("tracker.addToLog")}
          </Button>
        </div>
      )}
    </div>
  );
}
