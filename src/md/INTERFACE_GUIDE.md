# Activity Tracker Interface Guide

## Visual Overview of the User Interface

This guide shows you what to expect when using the Activity Tracker feature.

---

## 📱 Main Dashboard View

### Top Section: Health Data Form
```
┌─────────────────────────────────────────────────────────┐
│ 👤 Your Health Data                                     │
│ Enter your current measurements                         │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  📅 Age (years)        Gender                          │
│  [    25     ]         [  Male  ▼]                     │
│                                                         │
│  📏 Height (cm)        ⚖️ Weight (kg)                   │
│  [    170    ]         [   70   ]                      │
│                                                         │
│  Activity Level (Baseline) ✓ Using logged activities   │
│  [  Moderate (exercise 3-5 days/week)  ▼]             │
│  💡 For more accurate results, log activities below    │
│                                                         │
│  [ 🔵 Calculate Health Metrics ]                       │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

### Activity Tracker Section (Appears after entering weight)
```
┌─────────────────────────────────────────────────────────┐
│ 🏃 Weekly Activity Tracker                              │
│ Log your physical activities for the past week          │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐  │
│  │ 📅 Activities│ │ ⚡ Weekly Burn│ │ 🕐 Daily Avg │  │
│  │              │ │               │ │              │  │
│  │      3       │ │  1,298 kcal  │ │  185 kcal/day│  │
│  └──────────────┘ └──────────────┘ └──────────────┘  │
│                                                         │
│  Logged Activities                                      │
│  ┌───────────────────────────────────────────────────┐ │
│  │ [Sports] [9.8 METs]                            🗑️ │ │
│  │ running, 6 mph (10 min/mile)                      │ │
│  │ 🕐 30 min  •  3×/week  •  ⚡ 720 kcal/week        │ │
│  │                                                    │ │
│  │ [Conditioning] [3.0 METs]                      🗑️ │ │
│  │ weight lifting, light or moderate effort          │ │
│  │ 🕐 45 min  •  2×/week  •  ⚡ 158 kcal/week        │ │
│  │                                                    │ │
│  │ [Walking] [4.3 METs]                           🗑️ │ │
│  │ walking, 3.5 mph, brisk pace                      │ │
│  │ 🕐 20 min  •  Daily (7×/week)  •  ⚡ 420 kcal/wk  │ │
│  └───────────────────────────────────────────────────┘ │
│                                                         │
│  [ ➕ Add Activity ]                                    │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

---

## ➕ Adding an Activity

### Step 1: Click "Add Activity" Button
```
┌─────────────────────────────────────────────────────────┐
│ Add New Activity                             [ Cancel ] │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  Filter by Category (Optional)                          │
│  [ All categories                              ▼ ]     │
│                                                         │
│  Select Activity *                                      │
│  ┌───────────────────────────────────────────────────┐ │
│  │ Search for an activity...                      🔍 │ │
│  └───────────────────────────────────────────────────┘ │
│                                                         │
│  Duration per Session (minutes) *                       │
│  [ 30                                          ]        │
│                                                         │
│  How often did you do this activity?                    │
│  [ Once this week                              ▼ ]     │
│                                                         │
│  [ ➕ Add to Log ]                                      │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

### Step 2: Search for Activity
```
┌─────────────────────────────────────────────────────────┐
│ Select Activity *                                       │
│ ┌─────────────────────────────────────────────────────┐ │
│ │ 🔍 Search activities... [running___]                │ │
│ ├─────────────────────────────────────────────────────┤ │
│ │ Running                                             │ │
│ │ ┌─────────────────────────────────────────────┐    │ │
│ │ │ running, 4 mph (13 min/mile)       [5.0 METs]│   │ │
│ │ │ running, 5 mph (12 min/mile)       [8.3 METs]│   │ │
│ │ │ running, 6 mph (10 min/mile)       [9.8 METs]│◄──│ │
│ │ │ running, 7 mph (8.5 min/mile)     [11.0 METs]│   │ │
│ │ │ running, 8 mph (7.5 min/mile)     [11.8 METs]│   │ │
│ │ │ running, cross country             [9.0 METs]│   │ │
│ │ │ jogging, general                   [7.0 METs]│   │ │
│ │ └─────────────────────────────────────────────┘    │ │
│ └─────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────┘
```

### Step 3: Fill in Details
```
┌─────────────────────────────────────────────────────────┐
│ Select Activity *                                       │
│ ┌─────────────────────────────────────────────────────┐ │
│ │ running, 6 mph (10 min/mile) (9.8 METs)        🔍 │ │
│ └─────────────────────────────────────────────────────┘ │
│                                                         │
│  Duration per Session (minutes) *                       │
│  [ 30                                          ]        │
│                                                         │
│  How often did you do this activity?                    │
│  [ Custom frequency                            ▼ ]     │
│                                                         │
│  Times per Week                                         │
│  [ 3                                           ]        │
│                                                         │
│  ┌───────────────────────────────────────────────────┐ │
│  │ Estimated calories burned:                        │ │
│  │ 720 kcal/week                                     │ │
│  └───────────────────────────────────────────────────┘ │
│                                                         │
│  [ ➕ Add to Log ]                                      │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

---

## 📊 Results Display

### After Calculating Metrics
```
┌─────────────────────────────────────────────────────────┐
│ 🏃 Your Results     ✓ Using 3 logged activities        │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  ┌────────────────┐ ┌────────────────┐ ┌─────────────┐│
│  │ ⚖️ BMI         │ │ 🔥 BMR         │ │ ⚡ TEE      ││
│  │                │ │                │ │             ││
│  │     24.2       │ │    1,740       │ │   1,925     ││
│  │   [Normal]     │ │   kcal/day     │ │  kcal/day   ││
│  │                │ │                │ │             ││
│  │ Normal range:  │ │ Calories      │ │ BMR: 1740   ││
│  │ 18.5 - 24.9    │ │ burned at rest │ │ +Activity:  ││
│  │                │ │                │ │ 185 kcal/day││
│  └────────────────┘ └────────────────┘ └─────────────┘│
│                                                         │
│  [ View Recommendations ]  [ Save to History ]         │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

---

## 🎨 Color Coding

### Activity Categories
- **Bicycling**: Blue badge
- **Running**: Red badge
- **Walking**: Green badge
- **Sports**: Orange badge
- **Swimming**: Cyan badge
- **Conditioning**: Purple badge
- **Dancing**: Pink badge
- **Yoga**: Lavender badge

### MET Value Badges
- **1-3 METs**: Gray (Light intensity)
- **3-6 METs**: Blue (Moderate intensity)
- **6-9 METs**: Green (Vigorous intensity)
- **9+ METs**: Orange/Red (Very vigorous)

### Status Indicators
- **Green checkmark** ✓ - Using logged activities
- **Blue highlight** - Selected/active items
- **Gray background** - Inactive/neutral items
- **Red trash icon** 🗑️ - Delete action

---

## 📋 Activity List Details

### What You See for Each Activity:
```
┌───────────────────────────────────────────────────────┐
│ [Category Badge] [MET Badge]                     🗑️ │
│ Activity Name (full description)                     │
│ 🕐 Duration • Frequency • ⚡ Calories/week           │
└───────────────────────────────────────────────────────┘
```

### Example:
```
┌───────────────────────────────────────────────────────┐
│ [Sports] [8.0 METs]                               🗑️ │
│ basketball, game                                     │
│ 🕐 60 min • 2×/week • ⚡ 560 kcal/week               │
└───────────────────────────────────────────────────────┘
```

---

## 🔄 Interactive Elements

### Clickable Areas:
1. **Add Activity Button** → Opens activity form
2. **Activity Search Box** → Opens searchable dropdown
3. **Category Filter** → Filters activity list
4. **Trash Icon** → Removes activity
5. **Add to Log Button** → Saves activity
6. **Cancel Button** → Closes form

### Hover Effects:
- Buttons change color on hover
- Activity items highlight on hover
- Delete button turns red on hover
- Links underline on hover

### Responsive Behavior:
- Cards stack on mobile
- Search dropdown adapts to screen size
- Activity list scrolls if many items
- Summary cards resize for small screens

---

## 💬 User Feedback

### Success Messages:
- ✅ "Activity added successfully"
- ✅ "Activity removed"
- ✅ "Metrics calculated"

### Validation Messages:
- ⚠️ "Please select an activity"
- ⚠️ "Please enter duration"
- ⚠️ "Please enter weight first"

### Information Tooltips:
- ℹ️ MET value explanation on hover
- ℹ️ Activity guidelines
- ℹ️ Calculation breakdown

---

## 📱 Mobile View

### Responsive Layout:
```
┌──────────────────────┐
│ Your Health Data     │
├──────────────────────┤
│ Age:     [ 25 ]     │
│ Gender:  [Male ▼]   │
│ Height:  [ 170 ]    │
│ Weight:  [ 70 ]     │
│ Activity: [Mod ▼]   │
│ [Calculate Metrics] │
└──────────────────────┘

┌──────────────────────┐
│ Activity Tracker     │
├──────────────────────┤
│ Activities: 3        │
│ Weekly: 1,298 kcal   │
│ Daily: 185 kcal/day  │
│                      │
│ [Activity 1]         │
│ [Activity 2]         │
│ [Activity 3]         │
│                      │
│ [➕ Add Activity]    │
└──────────────────────┘
```

---

## 🎯 Quick Tips

### For Best Experience:
1. **Use search** for faster activity finding
2. **Check MET value** to ensure correct activity
3. **Preview calories** before adding
4. **Review summary** cards for totals
5. **Recalculate** after adding activities

### Visual Cues:
- **Blue/Green colors** = Health theme
- **Bold numbers** = Key metrics
- **Badges** = Category/intensity
- **Icons** = Quick recognition
- **Cards** = Organized sections

---

## ✨ Design Philosophy

The interface is designed to be:
- **Clean**: Minimal clutter, focused content
- **Intuitive**: Logical flow and organization
- **Informative**: Clear labels and descriptions
- **Responsive**: Works on all devices
- **Accessible**: Easy to read and navigate
- **Professional**: Medical/health aesthetic

---

**Enjoy your enhanced Physimetric experience!** 🎉
