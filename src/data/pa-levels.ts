// Physical Activity Level Reference Data
// Based on research standards for categorizing activity levels by PAL ratio (TEE/BMR)

export interface PALevel {
  name: string;
  minRatio: number;
  maxRatio: number | null; // null means no upper limit
  description: string;
  color: string;
  bgColor: string;
}

export const PA_LEVELS: PALevel[] = [
  {
    name: 'Sedentary',
    minRatio: 1.0,
    maxRatio: 1.39,
    description: 'Little or no activity',
    color: 'text-gray-700',
    bgColor: 'bg-gray-500'
  },
  {
    name: 'Light',
    minRatio: 1.4,
    maxRatio: 1.59,
    description: 'Light exercise 1–3 days/week',
    color: 'text-yellow-700',
    bgColor: 'bg-yellow-500'
  },
  {
    name: 'Moderate',
    minRatio: 1.6,
    maxRatio: 1.89,
    description: 'Moderate activity 3–5 days/week',
    color: 'text-green-700',
    bgColor: 'bg-green-500'
  },
  {
    name: 'Heavy',
    minRatio: 1.9,
    maxRatio: 2.09,
    description: 'Daily intense exercise',
    color: 'text-blue-700',
    bgColor: 'bg-blue-500'
  },
  {
    name: 'Very Heavy',
    minRatio: 2.1,
    maxRatio: null,
    description: 'Very intense daily training',
    color: 'text-purple-700',
    bgColor: 'bg-purple-500'
  }
];

/**
 * Categorizes a PAL ratio into the appropriate activity level
 * @param palRatio - The Physical Activity Level ratio (TEE/BMR)
 * @returns The corresponding PALevel object
 */
export function categorizePALevel(palRatio: number): PALevel {
  for (const level of PA_LEVELS) {
    if (level.maxRatio === null) {
      // For the highest category (Very Heavy), just check if >= minRatio
      if (palRatio >= level.minRatio) {
        return level;
      }
    } else {
      // For other categories, check if within range
      if (palRatio >= level.minRatio && palRatio <= level.maxRatio) {
        return level;
      }
    }
  }
  
  // Fallback to Sedentary if somehow no match (shouldn't happen)
  return PA_LEVELS[0];
}
