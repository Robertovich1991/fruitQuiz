import React, { useState } from 'react';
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
import Animated, { FadeIn, SlideInLeft } from 'react-native-reanimated';
import { quizData } from '../constants/questions';
import { useTheme } from '../contexts/themeProvider';

export default function GameScreen() {

    const { isDark, vibrationEnabled } = useTheme(); // 👈 get dark mode state
    const toggleTheme = () => {
        //  setIsDark(prev => !prev);
    };

    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [score, setScore] = useState(0);
    const [showResult, setShowResult] = useState(false);
    const [selectedOption, setSelectedOption] = useState(null);
    const [isOptionDisabled, setIsOptionDisabled] = useState(false);

   const handleAnswer = (selected) => {
  if (vibrationEnabled) {
    Vibration.vibrate(50);
  }

  setSelectedOption(selected);
  setIsOptionDisabled(true);

  const correct = quizData[currentQuestion].correctAnswer;
  if (selected === correct) {
    if (vibrationEnabled) Vibration.vibrate([0, 50, 100, 50]);
    setScore(score + 1);
  } else {
    if (vibrationEnabled) Vibration.vibrate(100);
  }

  setTimeout(() => {
    const next = currentQuestion + 1;
    if (next < quizData.length) {
      setCurrentQuestion(next);
      setSelectedOption(null);
      setIsOptionDisabled(false);
    } else {
      setShowResult(true);
    }
  }, 1000);
};

    const restartQuiz = () => {
        setScore(0);
        setCurrentQuestion(0);
        setShowResult(false);
        setSelectedOption(null);
        setIsOptionDisabled(false);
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
                    <Text style={styles.title}>🍓 Fruit Quiz 🍍</Text>
                    <TouchableOpacity onPress={toggleTheme} style={{ position: 'absolute', right: 20, top: 20 }}>
                        <Text style={{ color: 'white', fontSize: 16 }}>{isDark ? '☀️ Light' : '🌙 Dark'}</Text>
                    </TouchableOpacity>
                </View>
                <View style={styles.content}>
                    {showResult ? (
                        <Animated.View entering={FadeIn.duration(500)} style={styles.resultContainer}>
                            <Text style={styles.resultText}>🎉 Your Score</Text>
                            <Text style={styles.scoreText}>
                                {score} / {quizData.length}
                            </Text>
                            <TouchableOpacity onPress={restartQuiz} style={styles.restartButton}>
                                <Text style={styles.restartText}>Play Again</Text>
                            </TouchableOpacity>
                        </Animated.View>
                    ) : (
                        <Animated.View key={currentQuestion} entering={FadeIn.duration(300)} style={{ flex: 1 }}>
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

                            <Text style={styles.counterText}>
                                Question {currentQuestion + 1} of {quizData.length}
                            </Text>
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
            marginBottom: 30,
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
        counterText: {
            marginTop: 20,
            fontSize: 14,
            textAlign: 'center',
            color: isDark ? '#aaa' : '#888',
        },
    });
}
