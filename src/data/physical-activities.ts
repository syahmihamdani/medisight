// Compendium of Physical Activities
// Based on Ainsworth et al. research
// MET = Metabolic Equivalent of Task

export interface PhysicalActivity {
  id: string;
  category: string;
  activity: string;
  mets: number;
}

export const physicalActivities: PhysicalActivity[] = [
  // BICYCLING
  { id: 'bike_001', category: 'Bicycling', activity: 'bicycling, leisure, slow, light effort (10-11.9 mph)', mets: 6.8 },
  { id: 'bike_002', category: 'Bicycling', activity: 'bicycling, leisure, moderate effort (12-13.9 mph)', mets: 8.0 },
  { id: 'bike_003', category: 'Bicycling', activity: 'bicycling, racing, fast, vigorous effort (14-15.9 mph)', mets: 10.0 },
  { id: 'bike_004', category: 'Bicycling', activity: 'bicycling, racing, very fast (16-19 mph)', mets: 12.0 },
  { id: 'bike_005', category: 'Bicycling', activity: 'bicycling, racing, very fast (>20 mph)', mets: 15.8 },
  { id: 'bike_006', category: 'Bicycling', activity: 'bicycling, mountain, uphill, vigorous', mets: 14.0 },
  { id: 'bike_007', category: 'Bicycling', activity: 'bicycling, BMX', mets: 8.5 },
  { id: 'bike_008', category: 'Bicycling', activity: 'bicycling, stationary, light effort (50 watts)', mets: 3.5 },
  { id: 'bike_009', category: 'Bicycling', activity: 'bicycling, stationary, moderate effort (100 watts)', mets: 5.5 },
  { id: 'bike_010', category: 'Bicycling', activity: 'bicycling, stationary, vigorous effort (150 watts)', mets: 7.0 },
  { id: 'bike_011', category: 'Bicycling', activity: 'bicycling, stationary, very vigorous effort (200 watts)', mets: 10.5 },

  // CONDITIONING EXERCISE
  { id: 'cond_001', category: 'Conditioning Exercise', activity: 'aerobic, general', mets: 7.3 },
  { id: 'cond_002', category: 'Conditioning Exercise', activity: 'aerobic, high impact', mets: 7.3 },
  { id: 'cond_003', category: 'Conditioning Exercise', activity: 'aerobic, low impact', mets: 5.0 },
  { id: 'cond_004', category: 'Conditioning Exercise', activity: 'aerobic, step aerobic', mets: 8.5 },
  { id: 'cond_005', category: 'Conditioning Exercise', activity: 'bench step exercise, general', mets: 8.5 },
  { id: 'cond_006', category: 'Conditioning Exercise', activity: 'bicycling, stationary, general', mets: 7.0 },
  { id: 'cond_007', category: 'Conditioning Exercise', activity: 'calisthenics, moderate effort', mets: 3.8 },
  { id: 'cond_008', category: 'Conditioning Exercise', activity: 'calisthenics, vigorous effort (push-ups, sit-ups)', mets: 8.0 },
  { id: 'cond_009', category: 'Conditioning Exercise', activity: 'circuit training, moderate effort', mets: 4.3 },
  { id: 'cond_010', category: 'Conditioning Exercise', activity: 'circuit training, vigorous effort', mets: 8.0 },
  { id: 'cond_011', category: 'Conditioning Exercise', activity: 'elliptical trainer, moderate effort', mets: 5.0 },
  { id: 'cond_012', category: 'Conditioning Exercise', activity: 'elliptical trainer, vigorous effort', mets: 8.0 },
  { id: 'cond_013', category: 'Conditioning Exercise', activity: 'rowing machine, light effort', mets: 3.5 },
  { id: 'cond_014', category: 'Conditioning Exercise', activity: 'rowing machine, moderate effort', mets: 7.0 },
  { id: 'cond_015', category: 'Conditioning Exercise', activity: 'rowing machine, vigorous effort', mets: 8.5 },
  { id: 'cond_016', category: 'Conditioning Exercise', activity: 'rowing machine, very vigorous effort', mets: 12.0 },
  { id: 'cond_017', category: 'Conditioning Exercise', activity: 'stair machine, general', mets: 9.0 },
  { id: 'cond_018', category: 'Conditioning Exercise', activity: 'weight lifting, light or moderate effort', mets: 3.0 },
  { id: 'cond_019', category: 'Conditioning Exercise', activity: 'weight lifting, vigorous effort (power lifting)', mets: 6.0 },
  { id: 'cond_020', category: 'Conditioning Exercise', activity: 'stretching, mild', mets: 2.3 },

  // DANCING
  { id: 'danc_001', category: 'Dancing', activity: 'dancing, general', mets: 4.8 },
  { id: 'danc_002', category: 'Dancing', activity: 'dancing, ballet or modern', mets: 4.8 },
  { id: 'danc_003', category: 'Dancing', activity: 'dancing, ballroom, fast', mets: 5.5 },
  { id: 'danc_004', category: 'Dancing', activity: 'dancing, ballroom, slow (waltz, foxtrot)', mets: 3.0 },
  { id: 'danc_005', category: 'Dancing', activity: 'dancing, aerobic, general', mets: 7.3 },
  { id: 'danc_006', category: 'Dancing', activity: 'dancing, disco, line', mets: 4.5 },
  { id: 'danc_007', category: 'Dancing', activity: 'dancing, folk', mets: 4.5 },
  { id: 'danc_008', category: 'Dancing', activity: 'dancing, Latin (salsa, mambo, cha-cha)', mets: 5.0 },
  { id: 'danc_009', category: 'Dancing', activity: 'dancing, hip hop', mets: 5.0 },
  { id: 'danc_010', category: 'Dancing', activity: 'dancing, tap', mets: 4.8 },

  // RUNNING
  { id: 'run_001', category: 'Running', activity: 'running, 4 mph (13 min/mile)', mets: 5.0 },
  { id: 'run_002', category: 'Running', activity: 'running, 5 mph (12 min/mile)', mets: 8.3 },
  { id: 'run_003', category: 'Running', activity: 'running, 5.2 mph (11.5 min/mile)', mets: 9.0 },
  { id: 'run_004', category: 'Running', activity: 'running, 6 mph (10 min/mile)', mets: 9.8 },
  { id: 'run_005', category: 'Running', activity: 'running, 6.7 mph (9 min/mile)', mets: 10.5 },
  { id: 'run_006', category: 'Running', activity: 'running, 7 mph (8.5 min/mile)', mets: 11.0 },
  { id: 'run_007', category: 'Running', activity: 'running, 7.5 mph (8 min/mile)', mets: 11.5 },
  { id: 'run_008', category: 'Running', activity: 'running, 8 mph (7.5 min/mile)', mets: 11.8 },
  { id: 'run_009', category: 'Running', activity: 'running, 8.6 mph (7 min/mile)', mets: 12.3 },
  { id: 'run_010', category: 'Running', activity: 'running, 9 mph (6.5 min/mile)', mets: 12.8 },
  { id: 'run_011', category: 'Running', activity: 'running, 10 mph (6 min/mile)', mets: 14.5 },
  { id: 'run_012', category: 'Running', activity: 'running, cross country', mets: 9.0 },
  { id: 'run_013', category: 'Running', activity: 'running, stairs, up', mets: 15.0 },
  { id: 'run_014', category: 'Running', activity: 'running, trail', mets: 9.0 },
  { id: 'run_015', category: 'Running', activity: 'jogging, general', mets: 7.0 },
  { id: 'run_016', category: 'Running', activity: 'jogging, in place', mets: 8.0 },

  // SPORTS
  { id: 'sprt_001', category: 'Sports', activity: 'basketball, game', mets: 8.0 },
  { id: 'sprt_002', category: 'Sports', activity: 'basketball, shooting baskets', mets: 4.5 },
  { id: 'sprt_003', category: 'Sports', activity: 'basketball, wheelchair', mets: 6.5 },
  { id: 'sprt_004', category: 'Sports', activity: 'badminton, competitive', mets: 7.0 },
  { id: 'sprt_005', category: 'Sports', activity: 'badminton, social', mets: 4.5 },
  { id: 'sprt_006', category: 'Sports', activity: 'baseball, general', mets: 5.0 },
  { id: 'sprt_007', category: 'Sports', activity: 'boxing, in ring', mets: 12.8 },
  { id: 'sprt_008', category: 'Sports', activity: 'boxing, punching bag', mets: 5.5 },
  { id: 'sprt_009', category: 'Sports', activity: 'cricket, batting, bowling', mets: 4.8 },
  { id: 'sprt_010', category: 'Sports', activity: 'football, competitive', mets: 8.0 },
  { id: 'sprt_011', category: 'Sports', activity: 'football, touch, flag', mets: 8.0 },
  { id: 'sprt_012', category: 'Sports', activity: 'golf, general', mets: 4.8 },
  { id: 'sprt_013', category: 'Sports', activity: 'golf, using power cart', mets: 3.5 },
  { id: 'sprt_014', category: 'Sports', activity: 'hockey, field', mets: 8.0 },
  { id: 'sprt_015', category: 'Sports', activity: 'hockey, ice', mets: 8.0 },
  { id: 'sprt_016', category: 'Sports', activity: 'martial arts, general', mets: 10.3 },
  { id: 'sprt_017', category: 'Sports', activity: 'martial arts, judo, karate, kickboxing', mets: 10.3 },
  { id: 'sprt_018', category: 'Sports', activity: 'racquetball, casual', mets: 7.0 },
  { id: 'sprt_019', category: 'Sports', activity: 'racquetball, competitive', mets: 10.0 },
  { id: 'sprt_020', category: 'Sports', activity: 'rock climbing, ascending', mets: 11.0 },
  { id: 'sprt_021', category: 'Sports', activity: 'rock climbing, rappelling', mets: 8.0 },
  { id: 'sprt_022', category: 'Sports', activity: 'rugby', mets: 10.0 },
  { id: 'sprt_023', category: 'Sports', activity: 'soccer, casual', mets: 7.0 },
  { id: 'sprt_024', category: 'Sports', activity: 'soccer, competitive', mets: 10.0 },
  { id: 'sprt_025', category: 'Sports', activity: 'softball, general', mets: 5.0 },
  { id: 'sprt_026', category: 'Sports', activity: 'tennis, singles', mets: 8.0 },
  { id: 'sprt_027', category: 'Sports', activity: 'tennis, doubles', mets: 6.0 },
  { id: 'sprt_028', category: 'Sports', activity: 'volleyball, competitive', mets: 6.0 },
  { id: 'sprt_029', category: 'Sports', activity: 'volleyball, beach', mets: 8.0 },
  { id: 'sprt_030', category: 'Sports', activity: 'wrestling', mets: 6.0 },

  // WALKING
  { id: 'walk_001', category: 'Walking', activity: 'walking, 2.0 mph, slow pace', mets: 2.8 },
  { id: 'walk_002', category: 'Walking', activity: 'walking, 2.5 mph, firm surface', mets: 3.0 },
  { id: 'walk_003', category: 'Walking', activity: 'walking, 3.0 mph, moderate pace', mets: 3.5 },
  { id: 'walk_004', category: 'Walking', activity: 'walking, 3.5 mph, brisk pace', mets: 4.3 },
  { id: 'walk_005', category: 'Walking', activity: 'walking, 4.0 mph, very brisk pace', mets: 5.0 },
  { id: 'walk_006', category: 'Walking', activity: 'walking, 4.5 mph, very very brisk', mets: 7.0 },
  { id: 'walk_007', category: 'Walking', activity: 'walking, upstairs', mets: 8.0 },
  { id: 'walk_008', category: 'Walking', activity: 'walking, downstairs', mets: 3.5 },
  { id: 'walk_009', category: 'Walking', activity: 'walking, hiking, cross country', mets: 6.0 },
  { id: 'walk_010', category: 'Walking', activity: 'walking, backward', mets: 6.0 },
  { id: 'walk_011', category: 'Walking', activity: 'walking, for pleasure', mets: 3.5 },
  { id: 'walk_012', category: 'Walking', activity: 'walking, grass track', mets: 4.8 },
  { id: 'walk_013', category: 'Walking', activity: 'walking, to/from work', mets: 4.0 },

  // WATER ACTIVITIES
  { id: 'watr_001', category: 'Water Activities', activity: 'swimming, freestyle, fast, vigorous effort', mets: 9.8 },
  { id: 'watr_002', category: 'Water Activities', activity: 'swimming, freestyle, slow, moderate effort', mets: 5.8 },
  { id: 'watr_003', category: 'Water Activities', activity: 'swimming, backstroke, general', mets: 7.0 },
  { id: 'watr_004', category: 'Water Activities', activity: 'swimming, breaststroke, general', mets: 10.3 },
  { id: 'watr_005', category: 'Water Activities', activity: 'swimming, butterfly, general', mets: 13.8 },
  { id: 'watr_006', category: 'Water Activities', activity: 'swimming, leisurely, not lap swimming', mets: 6.0 },
  { id: 'watr_007', category: 'Water Activities', activity: 'swimming, treading water, moderate effort', mets: 3.5 },
  { id: 'watr_008', category: 'Water Activities', activity: 'swimming, treading water, vigorous effort', mets: 9.8 },
  { id: 'watr_009', category: 'Water Activities', activity: 'water aerobics', mets: 5.5 },
  { id: 'watr_010', category: 'Water Activities', activity: 'water polo', mets: 10.0 },
  { id: 'watr_011', category: 'Water Activities', activity: 'water volleyball', mets: 3.0 },
  { id: 'watr_012', category: 'Water Activities', activity: 'diving, springboard or platform', mets: 3.0 },
  { id: 'watr_013', category: 'Water Activities', activity: 'snorkeling', mets: 5.0 },
  { id: 'watr_014', category: 'Water Activities', activity: 'surfing, body or board', mets: 3.0 },
  { id: 'watr_015', category: 'Water Activities', activity: 'kayaking, moderate effort', mets: 5.0 },

  // WINTER ACTIVITIES
  { id: 'wntr_001', category: 'Winter Activities', activity: 'skiing, general', mets: 7.0 },
  { id: 'wntr_002', category: 'Winter Activities', activity: 'skiing, downhill, light effort', mets: 5.3 },
  { id: 'wntr_003', category: 'Winter Activities', activity: 'skiing, downhill, moderate effort', mets: 6.0 },
  { id: 'wntr_004', category: 'Winter Activities', activity: 'skiing, downhill, vigorous effort', mets: 8.0 },
  { id: 'wntr_005', category: 'Winter Activities', activity: 'skiing, cross country, slow', mets: 7.0 },
  { id: 'wntr_006', category: 'Winter Activities', activity: 'skiing, cross country, moderate', mets: 9.0 },
  { id: 'wntr_007', category: 'Winter Activities', activity: 'skiing, cross country, vigorous', mets: 14.0 },
  { id: 'wntr_008', category: 'Winter Activities', activity: 'snowboarding, general', mets: 5.3 },
  { id: 'wntr_009', category: 'Winter Activities', activity: 'snowshoeing', mets: 8.0 },
  { id: 'wntr_010', category: 'Winter Activities', activity: 'ice skating, general', mets: 7.0 },
  { id: 'wntr_011', category: 'Winter Activities', activity: 'ice skating, rapidly', mets: 9.0 },
  { id: 'wntr_012', category: 'Winter Activities', activity: 'sledding, tobogganing', mets: 7.0 },

  // HOME ACTIVITIES
  { id: 'home_001', category: 'Home Activities', activity: 'cleaning, general', mets: 3.5 },
  { id: 'home_002', category: 'Home Activities', activity: 'cleaning, heavy (washing car, windows)', mets: 4.0 },
  { id: 'home_003', category: 'Home Activities', activity: 'cooking', mets: 2.5 },
  { id: 'home_004', category: 'Home Activities', activity: 'food shopping', mets: 2.3 },
  { id: 'home_005', category: 'Home Activities', activity: 'gardening, general', mets: 4.0 },
  { id: 'home_006', category: 'Home Activities', activity: 'mowing lawn, power mower', mets: 5.5 },
  { id: 'home_007', category: 'Home Activities', activity: 'mowing lawn, hand mower', mets: 6.0 },
  { id: 'home_008', category: 'Home Activities', activity: 'raking lawn', mets: 4.0 },
  { id: 'home_009', category: 'Home Activities', activity: 'shoveling snow, by hand', mets: 6.0 },
  { id: 'home_010', category: 'Home Activities', activity: 'vacuuming', mets: 3.5 },

  // OCCUPATION
  { id: 'occup_001', category: 'Occupation', activity: 'sitting, desk work', mets: 1.5 },
  { id: 'occup_002', category: 'Occupation', activity: 'sitting, meetings', mets: 1.5 },
  { id: 'occup_003', category: 'Occupation', activity: 'standing, light work', mets: 2.3 },
  { id: 'occup_004', category: 'Occupation', activity: 'standing, moderate work', mets: 3.5 },
  { id: 'occup_005', category: 'Occupation', activity: 'walking, moderate pace', mets: 3.5 },
  { id: 'occup_006', category: 'Occupation', activity: 'construction, general', mets: 5.5 },
  { id: 'occup_007', category: 'Occupation', activity: 'carpentry, general', mets: 6.0 },
  { id: 'occup_008', category: 'Occupation', activity: 'carrying heavy loads', mets: 8.0 },
  { id: 'occup_009', category: 'Occupation', activity: 'farming, general', mets: 5.5 },
  { id: 'occup_010', category: 'Occupation', activity: 'firefighting', mets: 12.0 },

  // INACTIVITY
  { id: 'inact_001', category: 'Inactivity', activity: 'sleeping', mets: 0.9 },
  { id: 'inact_002', category: 'Inactivity', activity: 'lying quietly, doing nothing', mets: 1.0 },
  { id: 'inact_003', category: 'Inactivity', activity: 'sitting quietly', mets: 1.3 },
  { id: 'inact_004', category: 'Inactivity', activity: 'standing quietly', mets: 1.3 },
  { id: 'inact_005', category: 'Inactivity', activity: 'watching TV', mets: 1.3 },
  { id: 'inact_006', category: 'Inactivity', activity: 'reading, sitting', mets: 1.3 },

  // YOGA AND MINDFUL EXERCISE
  { id: 'yoga_001', category: 'Yoga & Mindful Exercise', activity: 'yoga, hatha', mets: 2.5 },
  { id: 'yoga_002', category: 'Yoga & Mindful Exercise', activity: 'yoga, power', mets: 4.0 },
  { id: 'yoga_003', category: 'Yoga & Mindful Exercise', activity: 'yoga, Nadisodhana', mets: 2.0 },
  { id: 'yoga_004', category: 'Yoga & Mindful Exercise', activity: 'pilates, general', mets: 3.0 },
  { id: 'yoga_005', category: 'Yoga & Mindful Exercise', activity: 'tai chi', mets: 3.0 },
  { id: 'yoga_006', category: 'Yoga & Mindful Exercise', activity: 'meditation, sitting', mets: 1.3 },

  // OUTDOOR ACTIVITIES
  { id: 'outd_001', category: 'Outdoor Activities', activity: 'fishing, general', mets: 3.5 },
  { id: 'outd_002', category: 'Outdoor Activities', activity: 'fishing, ice fishing', mets: 2.0 },
  { id: 'outd_003', category: 'Outdoor Activities', activity: 'hunting, general', mets: 5.0 },
  { id: 'outd_004', category: 'Outdoor Activities', activity: 'hunting, deer, elk', mets: 6.0 },
  { id: 'outd_005', category: 'Outdoor Activities', activity: 'horseback riding, general', mets: 5.5 },
  { id: 'outd_006', category: 'Outdoor Activities', activity: 'horseback riding, trotting', mets: 6.5 },
  { id: 'outd_007', category: 'Outdoor Activities', activity: 'horseback riding, galloping', mets: 8.0 },
  { id: 'outd_008', category: 'Outdoor Activities', activity: 'canoeing, moderate effort', mets: 5.8 },
  { id: 'outd_009', category: 'Outdoor Activities', activity: 'canoeing, vigorous effort', mets: 12.5 },
  { id: 'outd_010', category: 'Outdoor Activities', activity: 'backpacking, hiking with pack', mets: 7.0 },
];

export const categories = Array.from(new Set(physicalActivities.map(a => a.category))).sort();

export function getActivitiesByCategory(category: string): PhysicalActivity[] {
  return physicalActivities.filter(a => a.category === category);
}

export function searchActivities(query: string): PhysicalActivity[] {
  const lowerQuery = query.toLowerCase();
  return physicalActivities.filter(a => 
    a.activity.toLowerCase().includes(lowerQuery) || 
    a.category.toLowerCase().includes(lowerQuery)
  );
}
