# Lecturer Guide: Activity Tracking for Research

## Overview for Physical Education Lecturers & Researchers

This document explains how the Activity Tracking feature in Physimetric supports physical education research and student health monitoring.

---

## Research-Based Foundation

### Compendium of Physical Activities
The system uses the **Compendium of Physical Activities** (Ainsworth et al., 2011), which provides:
- **821 total activities** (220+ currently implemented, expandable)
- **Validated MET values** from scientific research
- **Standardized classifications** by activity type
- **Internationally recognized** measurement system

### Why This Matters
✅ **Scientific Validity**: Data is research-grade, not self-reported estimates  
✅ **Reproducible**: Uses standardized measurement units  
✅ **Comparable**: Can compare across students, groups, and time periods  
✅ **Publishable**: Suitable for research papers and reports  

---

## Data Collection Structure

### What Students Log
1. **Specific Activities**: From 220+ validated activities
2. **Duration**: Minutes per session
3. **Frequency**: Times per week (1-7, including daily option)
4. **Personal Data**: Weight, age, gender (for calculations)

### What You Receive
From the Lecturer Dashboard, you can access:
- **Individual student activity logs**
- **Group aggregated data**
- **Weekly energy expenditure totals**
- **Average daily activity calories**
- **Activity category breakdowns**
- **MET value distributions**

---

## Research Applications

### 1. Physical Activity Patterns
**Research Questions:**
- What types of activities do students engage in most?
- How many students meet WHO activity guidelines?
- What's the average weekly energy expenditure?
- Are there gender differences in activity choices?

**Data Points:**
- Activity categories frequency
- Total METs per week
- Activity diversity index
- Compliance rates

### 2. Energy Expenditure Analysis
**Research Questions:**
- What's the average daily calorie burn from activities?
- How does activity level correlate with BMI/BMR?
- Are students accurately estimating their activity levels?
- What's the energy cost of different sports/activities?

**Data Points:**
- Average daily activity calories
- Weekly total expenditure
- MET-minutes per week
- Activity intensity distribution

### 3. Intervention Studies
**Use Cases:**
- Measure baseline activity before intervention
- Track changes during exercise programs
- Compare experimental vs control groups
- Assess program effectiveness

**Metrics:**
- Pre/post activity levels
- Adherence rates
- Activity type shifts
- Energy expenditure changes

### 4. Health Correlations
**Research Questions:**
- How does activity level relate to BMI category?
- Do active students have better health metrics?
- What activities provide optimal health benefits?
- Are sedentary students at higher health risk?

**Analysis:**
- Activity vs BMI correlations
- BMR/TEE relationships
- Health outcome associations
- Risk factor identification

---

## Data Export & Analysis

### Current Export Capabilities
From the Lecturer Dashboard, you can:
1. **View Individual Data**: See each student's complete activity log
2. **Group Statistics**: Aggregate data across student groups
3. **Export Functionality**: Download data for external analysis

### Data Format
Exported data includes:
```
Student ID | Activity | Category | METs | Duration | Frequency | Weekly Kcal | Date
```

### Analysis Recommendations

**Statistical Software:**
- SPSS: For comprehensive statistical analysis
- Excel: For basic calculations and charts
- R/Python: For advanced analytics and visualization
- GraphPad Prism: For publication-quality graphs

**Key Metrics to Calculate:**
- Mean weekly MET-minutes
- Median daily activity calories
- Standard deviations and ranges
- Category distributions (%)
- Correlation coefficients
- Compliance percentages

---

## Activity Categories Breakdown

### Available Categories (12 Major Groups)

1. **Bicycling** (11 activities)
   - Road cycling, stationary, mountain, BMX
   - Range: 3.5-15.8 METs

2. **Conditioning Exercise** (20 activities)
   - Aerobics, weight training, machines
   - Range: 2.3-12.0 METs

3. **Dancing** (10 activities)
   - Ballet, ballroom, aerobic, cultural
   - Range: 3.0-7.3 METs

4. **Running** (16 activities)
   - Various paces, terrain types
   - Range: 5.0-15.0 METs

5. **Sports** (30 activities)
   - Team sports, racquet sports, martial arts
   - Range: 3.5-12.8 METs

6. **Walking** (13 activities)
   - Various speeds and terrains
   - Range: 2.8-8.0 METs

7. **Water Activities** (15 activities)
   - Swimming, aqua aerobics, water sports
   - Range: 3.0-13.8 METs

8. **Winter Activities** (12 activities)
   - Skiing, snowboarding, ice skating
   - Range: 5.3-14.0 METs

9. **Home Activities** (10 activities)
   - Cleaning, gardening, yard work
   - Range: 2.3-6.0 METs

10. **Occupation** (10 activities)
    - Work-related activities
    - Range: 1.5-12.0 METs

11. **Yoga & Mindful Exercise** (6 activities)
    - Yoga, Pilates, tai chi
    - Range: 1.3-4.0 METs

12. **Outdoor Activities** (10 activities)
    - Hiking, fishing, horseback riding
    - Range: 2.0-12.5 METs

---

## Research Protocol Suggestions

### Baseline Assessment
**Week 1: Data Collection**
1. Students enter demographic data
2. Log complete week of activities
3. Calculate baseline metrics
4. Review for completeness

### Ongoing Monitoring
**Weekly/Bi-weekly:**
1. Students update activity logs
2. System calculates current metrics
3. Lecturer reviews changes
4. Identify trends or concerns

### Intervention Studies
**Protocol Example:**
1. **Baseline** (Week 1-2): Pre-intervention activity logging
2. **Intervention** (Week 3-10): Exercise program + continued logging
3. **Post-Test** (Week 11-12): Final assessment
4. **Analysis**: Compare pre/post data

---

## Student Activity Guidelines

### WHO Physical Activity Recommendations
**Adults (18-64 years):**
- 150-300 min moderate intensity per week, OR
- 75-150 min vigorous intensity per week, OR
- Equivalent combination

**In MET-minutes:**
- Minimum: 600 MET-minutes/week
- Recommended: 1200-2400 MET-minutes/week

### Calculating MET-minutes
```
MET-minutes = MET value × Duration (minutes)
Weekly total = Sum of all activities
```

**Example:**
- Running (8 METs) × 30 min × 3 days = 720 MET-min
- Walking (4 METs) × 30 min × 5 days = 600 MET-min
- **Total: 1,320 MET-minutes/week** ✓ Meets guidelines

---

## Research Ethics & Privacy

### Data Protection
✅ Student data is anonymized for research  
✅ Individual identifiers removed in exports  
✅ Aggregate statistics only for publications  
✅ Informed consent required  

### Best Practices
1. **Transparency**: Explain research purposes to students
2. **Voluntary**: Participation should be optional
3. **Confidentiality**: Protect individual data
4. **Feedback**: Share results with participants
5. **Ethical Approval**: Obtain IRB/ethics committee approval

---

## Interpreting Results

### Activity Level Classifications
Based on MET-minutes/week:

| Level | MET-min/week | Description |
|-------|--------------|-------------|
| Inactive | < 600 | Below recommended |
| Moderately Active | 600-1200 | Meets minimum |
| Active | 1200-2400 | Recommended range |
| Very Active | > 2400 | Exceeds recommendations |

### Energy Expenditure Norms
**Average daily activity calories (adults):**
- Sedentary: 200-300 kcal/day
- Light: 300-400 kcal/day
- Moderate: 400-600 kcal/day
- Active: 600-800 kcal/day
- Very Active: 800+ kcal/day

---

## Common Research Questions & Analyses

### Q1: "What percentage of students meet activity guidelines?"
**Analysis:**
1. Calculate total MET-minutes/week per student
2. Count students with ≥600 MET-min/week
3. Calculate percentage
4. Report with 95% confidence intervals

### Q2: "What are the most popular activities?"
**Analysis:**
1. Count frequency of each activity logged
2. Calculate percentage of total logs
3. Create ranked list or bar chart
4. Group by category for overview

### Q3: "Is there a relationship between activity and BMI?"
**Analysis:**
1. Categorize students by BMI (underweight/normal/overweight/obese)
2. Calculate mean MET-min/week for each group
3. Run ANOVA or Kruskal-Wallis test
4. Check for linear correlation
5. Control for confounders (age, gender)

### Q4: "Did the intervention increase activity levels?"
**Analysis:**
1. Paired t-test: pre vs post MET-minutes
2. Calculate effect size (Cohen's d)
3. Compare activity categories (pre vs post)
4. Assess adherence rate
5. Identify dropouts and reasons

---

## Publication & Reporting

### Recommended Reporting Format

**Methods Section:**
"Physical activity was assessed using the Compendium of Physical Activities (Ainsworth et al., 2011). Students logged specific activities with duration and weekly frequency. MET values were assigned based on standardized classifications. Total weekly energy expenditure was calculated using the formula: Calories = MET × body weight (kg) × duration (hours) × frequency."

**Results Section:**
Include:
- Mean ± SD of MET-minutes/week
- Percentage meeting activity guidelines
- Most common activity categories
- Energy expenditure statistics
- Correlation coefficients (if applicable)

**Example Table:**
| Activity Category | n (%) | Mean METs | Mean min/week |
|-------------------|-------|-----------|---------------|
| Walking | 45 (82%) | 3.8 | 180 |
| Sports | 28 (51%) | 7.2 | 120 |
| Conditioning | 23 (42%) | 6.5 | 90 |

---

## Future Enhancements

### Planned Features
- **Longitudinal tracking**: Monitor changes over semesters
- **Goal setting**: Student activity targets
- **Challenges**: Group competitions
- **Wearable integration**: Automatic activity logging
- **Advanced analytics**: Machine learning insights
- **Custom activities**: Add institution-specific activities

### Research Expansion
- Full 821-activity compendium
- Intensity zones (light/moderate/vigorous)
- Sedentary time tracking
- Sleep integration
- Nutrition correlation
- Mental health associations

---

## Support & Resources

### References
1. Ainsworth BE, et al. (2011). "Compendium of Physical Activities: a second update of codes and MET values." *Medicine & Science in Sports & Exercise*, 43(8), 1575-1581.

2. WHO (2020). "WHO guidelines on physical activity and sedentary behaviour." World Health Organization.

3. Jetté M, et al. (1990). "Metabolic equivalents (METS) in exercise testing, exercise prescription, and evaluation of functional capacity." *Clinical Cardiology*, 13(8), 555-565.

### Contact
For questions about:
- **Data analysis**: Contact research support
- **Technical issues**: System administrator
- **Research ethics**: Ethics committee
- **Activity classifications**: Physical education department

---

## Quick Start Checklist

### For New Research Projects
- [ ] Obtain ethics approval
- [ ] Brief students on system use
- [ ] Set data collection period
- [ ] Monitor compliance weekly
- [ ] Download data at checkpoints
- [ ] Analyze with appropriate statistics
- [ ] Share findings with students
- [ ] Prepare publications/reports

### For Ongoing Monitoring
- [ ] Review student logs regularly
- [ ] Identify low-activity students
- [ ] Provide feedback/encouragement
- [ ] Track trends over time
- [ ] Export data quarterly
- [ ] Update activity recommendations
- [ ] Share success stories

---

**Remember**: Quality data comes from student engagement. Regular feedback, clear instructions, and demonstrating how their data contributes to research will improve participation and accuracy!

Good luck with your research! 📊🎓
