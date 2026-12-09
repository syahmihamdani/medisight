# Activity Tracking Feature

## Overview
The Physimetric platform now includes comprehensive physical activity tracking based on the **Compendium of Physical Activities** research by Ainsworth et al. This allows users to log specific activities with their MET (Metabolic Equivalent of Task) values for accurate calorie expenditure calculations.

## Features

### 1. **Compendium of Physical Activities Database**
- **220+ activities** across 12 major categories
- Based on real research data with accurate MET values
- Categories include:
  - Bicycling
  - Conditioning Exercise
  - Dancing
  - Running
  - Sports
  - Walking
  - Water Activities
  - Winter Activities
  - Home Activities
  - Occupation
  - Inactivity
  - Yoga & Mindful Exercise
  - Outdoor Activities

### 2. **Activity Tracker Component**
Located at: `/components/ActivityTracker.tsx`

**Key Features:**
- **Searchable activity selection** - Find activities by name or category
- **Category filtering** - Browse activities by major category
- **Flexible frequency options**:
  - Once this week
  - Daily (automatically multiplied by 7)
  - Custom frequency (1-7 times per week)
- **Duration tracking** - Log activity duration in minutes
- **Real-time calculations** - See estimated calories burned
- **Activity management** - Add/remove activities easily

### 3. **Accurate Calorie Calculations**

#### Formula:
```
Calories = MET × Weight(kg) × Duration(hours) × Frequency
```

#### Weekly Tracking:
- Users log activities for the past week
- System calculates total weekly calories burned
- Converts to average daily activity calories

#### TEE (Total Energy Expenditure) Calculation:
- **With logged activities**: TEE = BMR + Average Daily Activity Calories
- **Without logged activities**: TEE = BMR × Activity Level Multiplier (fallback)

### 4. **User Interface**

**Summary Cards:**
- Total activities logged
- Weekly calorie burn
- Daily average calories

**Activity Log Display:**
- Category badges
- MET values
- Duration and frequency
- Weekly calorie burn per activity
- Easy removal of activities

**Add Activity Flow:**
1. Click "Add Activity"
2. Optional: Filter by category
3. Search/select specific activity
4. Enter duration (minutes)
5. Select frequency (once/daily/custom)
6. Preview estimated calories
7. Add to log

### 5. **Integration with Health Calculations**

The activity tracker automatically integrates with the User Dashboard:
- Only appears after user enters their weight (required for calculations)
- Provides more accurate TEE than generic activity levels
- Shows breakdown: BMR + Activity Calories = TEE
- Updates calculations when activities are added/removed

## Data Structure

### PhysicalActivity
```typescript
{
  id: string;           // Unique identifier
  category: string;     // Major category
  activity: string;     // Specific activity description
  mets: number;         // Metabolic Equivalent value
}
```

### ActivityLog
```typescript
{
  id: string;
  activityId: string;
  activityName: string;
  category: string;
  mets: number;
  durationMinutes: number;
  frequency: 'once' | 'daily' | 'custom';
  timesPerWeek: number;
}
```

## Examples

### Example 1: Daily Walking
- Activity: "walking, 3.5 mph, brisk pace"
- MET: 4.3
- Duration: 30 minutes
- Frequency: Daily
- Weight: 70 kg
- **Result**: ~632 kcal/week or ~90 kcal/day

### Example 2: Swimming 3x/week
- Activity: "swimming, freestyle, moderate effort"
- MET: 5.8
- Duration: 45 minutes
- Frequency: Custom (3×/week)
- Weight: 70 kg
- **Result**: ~546 kcal/week or ~78 kcal/day

### Example 3: Mixed Activities
- Running (8 mph, 30 min, 3×/week) = ~741 kcal/week
- Weight lifting (moderate, 45 min, 2×/week) = ~158 kcal/week
- Yoga (hatha, 60 min, 2×/week) = ~175 kcal/week
- **Total**: ~1,074 kcal/week or ~153 kcal/day

## Benefits

1. **Accuracy**: Uses research-based MET values instead of generic activity levels
2. **Specificity**: Users can log exact activities rather than general categories
3. **Flexibility**: Supports various frequencies and durations
4. **Transparency**: Shows detailed breakdown of calorie calculations
5. **Education**: Users learn about different activities and their energy costs
6. **Research Ready**: Data structure supports lecturer/researcher analysis

## Future Enhancements

Potential additions:
- Export activity logs to CSV
- Activity history tracking over time
- Common activity templates
- Activity recommendations based on goals
- Integration with wearable devices
- Group activity challenges
- Activity intensity zones
- Progress tracking and achievements

## Technical Notes

- Activity data located in: `/data/physical-activities.ts`
- 220+ activities currently included (can expand to full 821+ compendium)
- Search functionality uses case-insensitive matching
- Category filtering for easier browsing
- Real-time validation and calculation preview
- Responsive design works on mobile and desktop
