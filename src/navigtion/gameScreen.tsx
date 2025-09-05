import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    SafeAreaView,
    StatusBar,
    Image,
    ImageBackground,
    Vibration,
} from 'react-native';
import Animated, { FadeIn, SlideInLeft, BounceIn } from 'react-native-reanimated';
import { quizData } from '../constants/questions';
import { useTheme } from '../contexts/themeProvider';
import { useGameProgress } from '../contexts/gameProgressProvider';
import { getNextLevel } from '../constants/gameSystem';

export default function GameScreen() {
    const { isDark, vibrationEnabled } = useTheme();
    const { 
        gameProgress, 
        currentLevel, 
        levelProgress, 
        completeQuestion 
    } = useGameProgress();

    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [score, setScore] = useState(0);
    const [showResult, setShowResult] = useState(false);
    const [selectedOption, setSelectedOption] = useState(null);
    const [isOptionDisabled, setIsOptionDisabled] = useState(false);
    const [showPointsAnimation, setShowPointsAnimation] = useState(false);
    const [pointsEarned, setPointsEarned] = useState(0);
    const [showLevelUp, setShowLevelUp] = useState(false);
    const [nextLevel, setNextLevel] = useState(null);

    // Check for level up
    useEffect(() => {
        const next = getNextLevel(currentLevel.level);
        setNextLevel(next);
    }, [currentLevel]);

    const handleAnswer = (selected) => {
        if (vibrationEnabled) {
            Vibration.vibrate(50);
        }

        setSelectedOption(selected);
        setIsOptionDisabled(true);

        const correct = quizData[currentQuestion].correctAnswer;
        const isCorrect = selected === correct;
        
        if (isCorrect) {
            if (vibrationEnabled) Vibration.vibrate([0, 50, 100, 50]);
            setScore(score + 1);
            
            // Calculate and show points earned
            const points = completeQuestion(true, false);
            setPointsEarned(points);
            setShowPointsAnimation(true);
            
            // Check for level up
            const currentPoints = gameProgress.totalPoints;
            const newLevel = getNextLevel(currentLevel.level);
            if (newLevel && currentPoints >= newLevel.requiredPoints) {
                setShowLevelUp(true);
            }
        } else {
            if (vibrationEnabled) Vibration.vibrate(100);
            completeQuestion(false, false);
        }

        setTimeout(() => {
            const next = currentQuestion + 1;
            if (next < quizData.length) {
                setCurrentQuestion(next);
                setSelectedOption(null);
                setIsOptionDisabled(false);
                setShowPointsAnimation(false);
            } else {
                setShowResult(true);
            }
        }, 1500);
    };

    const restartQuiz = () => {
        setScore(0);
        setCurrentQuestion(0);
        setShowResult(false);
        setSelectedOption(null);
        setIsOptionDisabled(false);
        setShowPointsAnimation(false);
        setShowLevelUp(false);
    };

    const current = quizData[currentQuestion];
    const correct = current.correctAnswer;
    const styles = getStyles(isDark);

    return (
        <SafeAreaView style={styles.container}>
            <ImageBackground
                source={require('../assets/images/fruitQuiz.png')}
                style={styles.background}
                resizeMode="cover"
            >
                <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />

                <View style={styles.header}>
                    <Text style={styles.title}>🍓 Sweet bonanz quiz 🍍</Text>
                    
                    {/* Level and Points Display */}
                    <View style={styles.gameInfo}>
                        <View style={styles.levelDisplay}>
                            <Text style={styles.levelText}>Level {currentLevel.level}</Text>
                            <Text style={styles.levelName}>{currentLevel.name}</Text>
                        </View>
                        
                        <View style={styles.pointsDisplay}>
                            <Text style={styles.pointsLabel}>Points</Text>
                            <Text style={styles.pointsValue}>{gameProgress.totalPoints}</Text>
                        </View>
                        
                        <View style={styles.streakDisplay}>
                            <Text style={styles.streakLabel}>Streak</Text>
                            <Text style={styles.streakValue}>🔥 {gameProgress.streak}</Text>
                        </View>
                    </View>
                </View>

                <View style={styles.content}>
                    {showResult ? (
                        <Animated.View entering={FadeIn.duration(500)} style={styles.resultContainer}>
                            <Text style={styles.resultText}>🎉 Quiz Complete!</Text>
                            <Text style={styles.scoreText}>
                                {score} / {quizData.length}
                            </Text>
                            
                            <View style={styles.resultStats}>
                                <Text style={styles.resultStat}>Total Points: {gameProgress.totalPoints}</Text>
                                <Text style={styles.resultStat}>Level: {currentLevel.level} - {currentLevel.name}</Text>
                                <Text style={styles.resultStat}>Best Streak: {gameProgress.bestStreak}</Text>
                            </View>
                            
                            <TouchableOpacity onPress={restartQuiz} style={styles.restartButton}>
                                <Text style={styles.restartText}>Play Again</Text>
                            </TouchableOpacity>
                        </Animated.View>
                    ) : (
                        <Animated.View key={currentQuestion} entering={FadeIn.duration(300)} style={{ flex: 1 }}>
                            {/* Level Up Animation */}
                            {showLevelUp && (
                                <Animated.View entering={BounceIn.duration(1000)} style={styles.levelUpContainer}>
                                    <Text style={styles.levelUpText}>🎉 LEVEL UP! 🎉</Text>
                                    <Text style={styles.levelUpSubtext}>
                                        You've reached {nextLevel?.name}!
                                    </Text>
                                </Animated.View>
                            )}

                            {/* Points Animation */}
                            {showPointsAnimation && (
                                <Animated.View entering={BounceIn.duration(500)} style={styles.pointsAnimation}>
                                    <Text style={styles.pointsAnimationText}>+{pointsEarned} pts!</Text>
                                </Animated.View>
                            )}

                            <View style={styles.questionBoard}>
                                <Text style={styles.question}>{current.question}</Text>
                            </View>

                            {current.options.map((option, index) => {
                                let backgroundColor = isDark ? '#333' : '#fff';
                                if (selectedOption) {
                                    if (option === correct) {
                                        backgroundColor = '#31ff03ff';
                                    } else if (option === selectedOption) {
                                        backgroundColor = '#f80d25ff';
                                    }
                                }

                                return (
                                    <Animated.View entering={SlideInLeft.delay(index * 100)} key={index}>
                                        <TouchableOpacity
                                            style={[styles.optionButton, { backgroundColor }]}
                                            onPress={() => handleAnswer(option)}
                                            disabled={isOptionDisabled}
                                        >
                                            <View style={styles.optionContent}>
                                                <Image
                                                    source={current.images[index]}
                                                    style={styles.optionImage}
                                                    resizeMode="contain"
                                                />
                                                <Text style={styles.optionText}>{option}</Text>
                                            </View>
                                        </TouchableOpacity>
                                    </Animated.View>
                                );
                            })}

                            <View style={styles.gameFooter}>
                                <Text style={styles.counterText}>
                                    Question {currentQuestion + 1} of {quizData.length}
                                </Text>
                                
                                <View style={styles.progressBar}>
                                    <View 
                                        style={[
                                            styles.progressFill, 
                                            { width: `${(currentQuestion / quizData.length) * 100}%` }
                                        ]} 
                                    />
                                </View>
                            </View>
                        </Animated.View>
                    )}
                </View>
            </ImageBackground>
        </SafeAreaView>
    );
}

function getStyles(isDark) {
    return StyleSheet.create({
        container: {
            flex: 1,
            backgroundColor: isDark ? '#121212' : '#f6f9ff',
        },
        background: {
            flex: 1,
            width: '100%',
            height: '100%',
        },
        header: {
            backgroundColor: '#6a11cb',
            paddingVertical: 20,
            alignItems: 'center',
            borderBottomLeftRadius: 20,
            borderBottomRightRadius: 20,
        },
        title: {
            fontSize: 28,
            color: '#fff',
            fontWeight: 'bold',
            marginBottom: 15,
        },
        gameInfo: {
            flexDirection: 'row',
            justifyContent: 'space-around',
            width: '100%',
            paddingHorizontal: 20,
        },
        levelDisplay: {
            alignItems: 'center',
        },
        levelText: {
            fontSize: 18,
            color: '#FFD700',
            fontWeight: 'bold',
        },
        levelName: {
            fontSize: 12,
            color: '#fff',
            opacity: 0.8,
            textAlign: 'center',
        },
        pointsDisplay: {
            alignItems: 'center',
        },
        pointsLabel: {
            fontSize: 12,
            color: '#fff',
            opacity: 0.8,
        },
        pointsValue: {
            fontSize: 18,
            color: '#00FF88',
            fontWeight: 'bold',
        },
        streakDisplay: {
            alignItems: 'center',
        },
        streakLabel: {
            fontSize: 12,
            color: '#fff',
            opacity: 0.8,
        },
        streakValue: {
            fontSize: 18,
            color: '#FF6B6B',
            fontWeight: 'bold',
        },
        content: {
            flex: 1,
            padding: 20,
            justifyContent: 'center',
        },
        questionBoard: {
            backgroundColor: isDark ? '#1e1e1e' : '#fff',
            padding: 20,
            marginBottom: 30,
            borderRadius: 12,
            borderWidth: 1,
            borderColor: '#6a11cb',
            elevation: 3,
            justifyContent: 'center',
            alignItems: 'center',
        },
        question: {
            fontSize: 20,
            fontWeight: '600',
            color: isDark ? '#f1f1f1' : '#333',
            textAlign: 'center',
        },
        optionContent: {
            flexDirection: 'row',
            alignItems: 'center',
        },
        optionImage: {
            width: 40,
            height: 40,
            marginRight: 12,
            borderRadius: 8,
        },
        optionButton: {
            padding: 15,
            borderRadius: 12,
            borderWidth: 1,
            borderColor: '#6a11cb',
            marginBottom: 12,
            elevation: 3,
        },
        optionText: {
            fontSize: 16,
            color: isDark ? '#f1f1f1' : '#444',
            fontWeight: '500',
        },
        gameFooter: {
            marginTop: 20,
            alignItems: 'center',
        },
        counterText: {
            fontSize: 14,
            textAlign: 'center',
            color: isDark ? '#aaa' : '#888',
            marginBottom: 10,
        },
        progressBar: {
            width: '100%',
            height: 6,
            backgroundColor: isDark ? '#333' : '#e0e0e0',
            borderRadius: 3,
            overflow: 'hidden',
        },
        progressFill: {
            height: '100%',
            backgroundColor: '#6a11cb',
            borderRadius: 3,
        },
        levelUpContainer: {
            position: 'absolute',
            top: '20%',
            left: 20,
            right: 20,
            backgroundColor: '#FFD700',
            padding: 20,
            borderRadius: 15,
            alignItems: 'center',
            zIndex: 1000,
            elevation: 10,
        },
        levelUpText: {
            fontSize: 24,
            fontWeight: 'bold',
            color: '#333',
            marginBottom: 5,
        },
        levelUpSubtext: {
            fontSize: 16,
            color: '#333',
            textAlign: 'center',
        },
        pointsAnimation: {
            position: 'absolute',
            top: '30%',
            left: 20,
            right: 20,
            backgroundColor: '#00FF88',
            padding: 15,
            borderRadius: 10,
            alignItems: 'center',
            zIndex: 1000,
            elevation: 10,
        },
        pointsAnimationText: {
            fontSize: 20,
            fontWeight: 'bold',
            color: '#333',
        },
        resultContainer: {
            alignItems: 'center',
            justifyContent: 'center',
            marginTop: 40,
        },
        resultText: {
            fontSize: 26,
            fontWeight: '700',
            marginBottom: 10,
            color: '#6a11cb',
        },
        scoreText: {
            fontSize: 48,
            fontWeight: 'bold',
            color: '#ff4e50',
            marginBottom: 20,
        },
        resultStats: {
            backgroundColor: isDark ? '#1e1e1e' : '#fff',
            padding: 20,
            borderRadius: 12,
            marginBottom: 30,
            width: '100%',
            alignItems: 'center',
        },
        resultStat: {
            fontSize: 16,
            color: isDark ? '#f1f1f1' : '#333',
            marginBottom: 8,
            fontWeight: '500',
        },
        restartButton: {
            backgroundColor: '#ff6a00',
            paddingVertical: 14,
            paddingHorizontal: 40,
            borderRadius: 30,
        },
        restartText: {
            color: '#fff',
            fontSize: 18,
            fontWeight: '600',
        },
    });
}
