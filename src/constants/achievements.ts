export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  condition: (stats: any) => boolean;
  pointsReward: number;
  unlocked: boolean;
}

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'first_question',
    title: 'First Steps',
    description: 'Answer your first question',
    icon: '🎯',
    condition: (stats) => stats.questionsAnswered >= 1,
    pointsReward: 10,
    unlocked: false,
  },
  {
    id: 'first_correct',
    title: 'Getting Started',
    description: 'Get your first correct answer',
    icon: '✅',
    condition: (stats) => stats.correctAnswers >= 1,
    pointsReward: 15,
    unlocked: false,
  },
  {
    id: 'streak_3',
    title: 'On Fire!',
    description: 'Get a 3-question streak',
    icon: '🔥',
    condition: (stats) => stats.bestStreak >= 3,
    pointsReward: 25,
    unlocked: false,
  },
  {
    id: 'streak_5',
    title: 'Unstoppable!',
    description: 'Get a 5-question streak',
    icon: '🚀',
    condition: (stats) => stats.bestStreak >= 5,
    pointsReward: 50,
    unlocked: false,
  },
  {
    id: 'streak_10',
    title: 'Legendary!',
    description: 'Get a 10-question streak',
    icon: '👑',
    condition: (stats) => stats.bestStreak >= 10,
    pointsReward: 100,
    unlocked: false,
  },
  {
    id: 'questions_10',
    title: 'Dedicated Learner',
    description: 'Answer 10 questions',
    icon: '📚',
    condition: (stats) => stats.questionsAnswered >= 10,
    pointsReward: 30,
    unlocked: false,
  },
  {
    id: 'questions_50',
    title: 'Quiz Master',
    description: 'Answer 50 questions',
    icon: '🎓',
    condition: (stats) => stats.questionsAnswered >= 50,
    pointsReward: 100,
    unlocked: false,
  },
  {
    id: 'questions_100',
    title: 'Fruit Expert',
    description: 'Answer 100 questions',
    icon: '🏆',
    condition: (stats) => stats.questionsAnswered >= 100,
    pointsReward: 200,
    unlocked: false,
  },
  {
    id: 'accuracy_80',
    title: 'Sharp Mind',
    description: 'Maintain 80% accuracy',
    icon: '🧠',
    condition: (stats) => {
      if (stats.questionsAnswered < 10) return false;
      return (stats.correctAnswers / stats.questionsAnswered) >= 0.8;
    },
    pointsReward: 75,
    unlocked: false,
  },
  {
    id: 'accuracy_90',
    title: 'Genius',
    description: 'Maintain 90% accuracy',
    icon: '💎',
    condition: (stats) => {
      if (stats.questionsAnswered < 20) return false;
      return (stats.correctAnswers / stats.questionsAnswered) >= 0.9;
    },
    pointsReward: 150,
    unlocked: false,
  },
  {
    id: 'level_2',
    title: 'Level Up!',
    description: 'Reach Level 2',
    icon: '⭐',
    condition: (stats) => stats.currentLevel >= 2,
    pointsReward: 50,
    unlocked: false,
  },
  {
    id: 'level_5',
    title: 'Halfway There',
    description: 'Reach Level 5',
    icon: '🌟',
    condition: (stats) => stats.currentLevel >= 5,
    pointsReward: 200,
    unlocked: false,
  },
  {
    id: 'level_10',
    title: 'Fruit God',
    description: 'Reach Level 10',
    icon: '👑',
    condition: (stats) => stats.currentLevel >= 10,
    pointsReward: 500,
    unlocked: false,
  },
  {
    id: 'points_100',
    title: 'Century Club',
    description: 'Earn 100 points',
    icon: '💯',
    condition: (stats) => stats.totalPoints >= 100,
    pointsReward: 25,
    unlocked: false,
  },
  {
    id: 'points_500',
    title: 'High Roller',
    description: 'Earn 500 points',
    icon: '💰',
    condition: (stats) => stats.totalPoints >= 500,
    pointsReward: 100,
    unlocked: false,
  },
  {
    id: 'points_1000',
    title: 'Millionaire',
    description: 'Earn 1000 points',
    icon: '🏦',
    condition: (stats) => stats.totalPoints >= 1000,
    pointsReward: 250,
    unlocked: false,
  },
];

export const checkAchievements = (stats: any, currentAchievements: Achievement[]): Achievement[] => {
  return ACHIEVEMENTS.map(achievement => {
    const existing = currentAchievements.find(a => a.id === achievement.id);
    if (existing && existing.unlocked) {
      return existing;
    }
    
    const shouldUnlock = achievement.condition(stats);
    if (shouldUnlock) {
      return {
        ...achievement,
        unlocked: true,
      };
    }
    
    return {
      ...achievement,
      unlocked: false,
    };
  });
};

export const getUnlockedAchievements = (achievements: Achievement[]): Achievement[] => {
  return achievements.filter(achievement => achievement.unlocked);
};

export const getTotalAchievementPoints = (achievements: Achievement[]): number => {
  return getUnlockedAchievements(achievements)
    .reduce((total, achievement) => total + achievement.pointsReward, 0);
};


