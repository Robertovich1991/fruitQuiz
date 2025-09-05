export interface Level {
  level: number;
  name: string;
  requiredPoints: number;
  questionsPerLevel: number;
  timeLimit?: number; // Optional time limit in seconds
  bonusMultiplier: number;
}

export interface GameProgress {
  currentLevel: number;
  totalPoints: number;
  questionsAnswered: number;
  correctAnswers: number;
  streak: number;
  bestStreak: number;
  levelProgress: number; // Progress within current level (0-100)
}

export const POINTS_PER_CORRECT_ANSWER = 10;
export const POINTS_PER_STREAK_BONUS = 5;
export const POINTS_PER_TIME_BONUS = 2;

export const LEVELS: Level[] = [
  {
    level: 1,
    name: "Fruit Beginner",
    requiredPoints: 0,
    questionsPerLevel: 10,
    bonusMultiplier: 1.0,
  },
  {
    level: 2,
    name: "Fruit Explorer",
    requiredPoints: 100,
    questionsPerLevel: 15,
    bonusMultiplier: 1.2,
  },
  {
    level: 3,
    name: "Fruit Enthusiast",
    requiredPoints: 250,
    questionsPerLevel: 20,
    bonusMultiplier: 1.5,
  },
  {
    level: 4,
    name: "Fruit Expert",
    requiredPoints: 450,
    questionsPerLevel: 25,
    bonusMultiplier: 1.8,
  },
  {
    level: 5,
    name: "Fruit Master",
    requiredPoints: 700,
    questionsPerLevel: 30,
    bonusMultiplier: 2.0,
  },
  {
    level: 6,
    name: "Fruit Legend",
    requiredPoints: 1000,
    questionsPerLevel: 35,
    bonusMultiplier: 2.5,
  },
  {
    level: 7,
    name: "Fruit Grandmaster",
    requiredPoints: 1400,
    questionsPerLevel: 40,
    bonusMultiplier: 3.0,
  },
  {
    level: 8,
    name: "Fruit Champion",
    requiredPoints: 1900,
    questionsPerLevel: 45,
    bonusMultiplier: 3.5,
  },
  {
    level: 9,
    name: "Fruit Emperor",
    requiredPoints: 2500,
    questionsPerLevel: 50,
    bonusMultiplier: 4.0,
  },
  {
    level: 10,
    name: "Fruit God",
    requiredPoints: 3200,
    questionsPerLevel: 50,
    bonusMultiplier: 5.0,
  },
];

export const getCurrentLevel = (totalPoints: number): Level => {
  for (let i = LEVELS.length - 1; i >= 0; i--) {
    if (totalPoints >= LEVELS[i].requiredPoints) {
      return LEVELS[i];
    }
  }
  return LEVELS[0];
};

export const getNextLevel = (currentLevel: number): Level | null => {
  const nextLevelIndex = currentLevel;
  if (nextLevelIndex < LEVELS.length) {
    return LEVELS[nextLevelIndex];
  }
  return null;
};

export const calculatePoints = (
  isCorrect: boolean,
  streak: number,
  timeBonus: boolean = false,
  currentLevel: Level
): number => {
  if (!isCorrect) return 0;
  
  let points = POINTS_PER_CORRECT_ANSWER;
  
  // Apply level multiplier
  points = Math.round(points * currentLevel.bonusMultiplier);
  
  // Add streak bonus
  if (streak > 1) {
    const streakBonus = Math.min(streak * POINTS_PER_STREAK_BONUS, 50);
    points += streakBonus;
  }
  
  // Add time bonus
  if (timeBonus) {
    points += POINTS_PER_TIME_BONUS;
  }
  
  return points;
};

export const getLevelProgress = (totalPoints: number, currentLevel: Level): number => {
  const nextLevel = getNextLevel(currentLevel.level);
  if (!nextLevel) return 100; // Max level reached
  
  const pointsInCurrentLevel = totalPoints - currentLevel.requiredPoints;
  const pointsNeededForNextLevel = nextLevel.requiredPoints - currentLevel.requiredPoints;
  
  return Math.min(Math.round((pointsInCurrentLevel / pointsNeededForNextLevel) * 100), 100);
};


