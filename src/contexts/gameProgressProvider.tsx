import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { 
  GameProgress, 
  Level, 
  getCurrentLevel, 
  getLevelProgress,
  calculatePoints 
} from '../constants/gameSystem';
import { Achievement, checkAchievements } from '../constants/achievements';

interface GameProgressContextType {
  gameProgress: GameProgress;
  currentLevel: Level;
  levelProgress: number;
  achievements: Achievement[];
  addPoints: (points: number) => void;
  updateStreak: (isCorrect: boolean) => void;
  resetProgress: () => void;
  completeQuestion: (isCorrect: boolean, timeBonus?: boolean) => void;
  unlockAchievement: (achievementId: string) => void;
}

const GameProgressContext = createContext<GameProgressContextType | undefined>(undefined);

const DEFAULT_PROGRESS: GameProgress = {
  currentLevel: 1,
  totalPoints: 0,
  questionsAnswered: 0,
  correctAnswers: 0,
  streak: 0,
  bestStreak: 0,
  levelProgress: 0,
};

export const GameProgressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [gameProgress, setGameProgress] = useState<GameProgress>(DEFAULT_PROGRESS);
  const [currentLevel, setCurrentLevel] = useState<Level>(getCurrentLevel(0));
  const [levelProgress, setLevelProgress] = useState<number>(0);
  const [achievements, setAchievements] = useState<Achievement[]>([]);

  // Load progress from storage on app start
  useEffect(() => {
    loadProgress();
  }, []);

  // Check achievements when game progress changes
  useEffect(() => {
    const newAchievements = checkAchievements(
      { ...gameProgress, currentLevel: currentLevel.level },
      achievements
    );
    setAchievements(newAchievements);
  }, [gameProgress, currentLevel]);

  // Update level and progress when points change
  useEffect(() => {
    const newLevel = getCurrentLevel(gameProgress.totalPoints);
    const newProgress = getLevelProgress(gameProgress.totalPoints, newLevel);
    
    setCurrentLevel(newLevel);
    setLevelProgress(newProgress);
    
    // Save progress to storage
    saveProgress();
  }, [gameProgress.totalPoints]);

  const loadProgress = async () => {
    try {
      const savedProgress = await AsyncStorage.getItem('gameProgress');
      const savedAchievements = await AsyncStorage.getItem('gameAchievements');
      
      if (savedProgress) {
        const parsedProgress = JSON.parse(savedProgress);
        setGameProgress(parsedProgress);
      }
      
      if (savedAchievements) {
        const parsedAchievements = JSON.parse(savedAchievements);
        setAchievements(parsedAchievements);
      }
    } catch (error) {
      console.error('Error loading game progress:', error);
    }
  };

  const saveProgress = async () => {
    try {
      await AsyncStorage.setItem('gameProgress', JSON.stringify(gameProgress));
      await AsyncStorage.setItem('gameAchievements', JSON.stringify(achievements));
    } catch (error) {
      console.error('Error saving game progress:', error);
    }
  };

  const addPoints = (points: number) => {
    setGameProgress(prev => ({
      ...prev,
      totalPoints: prev.totalPoints + points,
    }));
  };

  const updateStreak = (isCorrect: boolean) => {
    setGameProgress(prev => {
      let newStreak = isCorrect ? prev.streak + 1 : 0;
      let newBestStreak = Math.max(prev.bestStreak, newStreak);
      
      return {
        ...prev,
        streak: newStreak,
        bestStreak: newBestStreak,
        questionsAnswered: prev.questionsAnswered + 1,
        correctAnswers: isCorrect ? prev.correctAnswers + 1 : prev.correctAnswers,
      };
    });
  };

  const completeQuestion = (isCorrect: boolean, timeBonus: boolean = false) => {
    const points = calculatePoints(isCorrect, gameProgress.streak, timeBonus, currentLevel);
    
    if (isCorrect) {
      addPoints(points);
    }
    
    updateStreak(isCorrect);
  };

  const resetProgress = () => {
    setGameProgress(DEFAULT_PROGRESS);
    setCurrentLevel(getCurrentLevel(0));
    setLevelProgress(0);
    setAchievements([]);
    AsyncStorage.removeItem('gameProgress');
    AsyncStorage.removeItem('gameAchievements');
  };

  const unlockAchievement = (achievementId: string) => {
    setAchievements(prev => 
      prev.map(achievement => 
        achievement.id === achievementId 
          ? { ...achievement, unlocked: true }
          : achievement
      )
    );
  };

  const value: GameProgressContextType = {
    gameProgress,
    currentLevel,
    levelProgress,
    achievements,
    addPoints,
    updateStreak,
    resetProgress,
    completeQuestion,
    unlockAchievement,
  };

  return (
    <GameProgressContext.Provider value={value}>
      {children}
    </GameProgressContext.Provider>
  );
};

export const useGameProgress = (): GameProgressContextType => {
  const context = useContext(GameProgressContext);
  if (context === undefined) {
    throw new Error('useGameProgress must be used within a GameProgressProvider');
  }
  return context;
};
