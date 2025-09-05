import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { Text, TouchableOpacity, StyleSheet, ImageBackground, View } from 'react-native';
import { useGameProgress } from '../contexts/gameProgressProvider';

const MainScreen = () => {
    const navigation = useNavigation();
    const { gameProgress, currentLevel, levelProgress } = useGameProgress();

    const handleSettingsPress = () => {
        navigation.navigate('Settings');
    };

    const handleNewGamePress = () => {
        navigation.navigate('WebView');
    };

    const handleStatsPress = () => {
        navigation.navigate('Stats');
    };

    return (
        <ImageBackground source={require('../assets/images/fruitQuiz.png')} style={styles.container}>
            <Text style={styles.title}>🍓 Sweet bonanz quiz 🍍</Text>

            {/* Progress Section */}
            <View style={styles.progressContainer}>
                <View style={styles.levelInfo}>
                    <Text style={styles.levelTitle}>Level {currentLevel.level}</Text>
                    <Text style={styles.levelName}>{currentLevel.name}</Text>
                </View>

                <View style={styles.pointsContainer}>
                    <Text style={styles.pointsLabel}>Total Points</Text>
                    <Text style={styles.pointsValue}>{gameProgress.totalPoints}</Text>
                </View>

                <View style={styles.progressBar}>
                    <View style={styles.progressFill} style={{ width: `${levelProgress}%` }} />
                </View>
                <Text style={styles.progressText}>{levelProgress}% to next level</Text>

                <View style={styles.statsRow}>
                    <View style={styles.statItem}>
                        <Text style={styles.statValue}>{gameProgress.questionsAnswered}</Text>
                        <Text style={styles.statLabel}>Questions</Text>
                    </View>
                    <View style={styles.statItem}>
                        <Text style={styles.statValue}>{gameProgress.correctAnswers}</Text>
                        <Text style={styles.statLabel}>Correct</Text>
                    </View>
                    <View style={styles.statItem}>
                        <Text style={styles.statValue}>{gameProgress.bestStreak}</Text>
                        <Text style={styles.statLabel}>Best Streak</Text>
                    </View>
                </View>
            </View>

            <TouchableOpacity style={styles.button} onPress={handleNewGamePress}>
                <Text style={styles.buttonText}>🎮 New Game</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.button} onPress={handleStatsPress}>
                <Text style={styles.buttonText}>📊 Statistics</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.button} onPress={handleSettingsPress}>
                <Text style={styles.buttonText}>⚙️ Settings</Text>
            </TouchableOpacity>
        </ImageBackground>
    );
};

export default MainScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0A0A0A',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    title: {
        fontSize: 28,
        color: '#fff',
        marginBottom: 30,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    progressContainer: {
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderRadius: 20,
        padding: 20,
        marginBottom: 30,
        width: '90%',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.2)',
    },
    levelInfo: {
        alignItems: 'center',
        marginBottom: 15,
    },
    levelTitle: {
        fontSize: 24,
        color: '#FFD700',
        fontWeight: 'bold',
        marginBottom: 5,
    },
    levelName: {
        fontSize: 16,
        color: '#fff',
        opacity: 0.8,
    },
    pointsContainer: {
        alignItems: 'center',
        marginBottom: 20,
    },
    pointsLabel: {
        fontSize: 14,
        color: '#fff',
        opacity: 0.7,
        marginBottom: 5,
    },
    pointsValue: {
        fontSize: 32,
        color: '#00FF88',
        fontWeight: 'bold',
    },
    progressBar: {
        width: '100%',
        height: 8,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        borderRadius: 4,
        marginBottom: 10,
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        backgroundColor: '#00FF88',
        borderRadius: 4,
    },
    progressText: {
        fontSize: 12,
        color: '#fff',
        opacity: 0.7,
        marginBottom: 20,
    },
    statsRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        width: '100%',
    },
    statItem: {
        alignItems: 'center',
    },
    statValue: {
        fontSize: 20,
        color: '#FFD700',
        fontWeight: 'bold',
    },
    statLabel: {
        fontSize: 12,
        color: '#fff',
        opacity: 0.7,
        marginTop: 2,
    },
    button: {
        backgroundColor: '#1E90FF',
        paddingVertical: 16,
        paddingHorizontal: 40,
        borderRadius: 10,
        marginVertical: 8,
        width: '80%',
        alignItems: 'center',
        elevation: 3,
    },
    buttonText: {
        fontSize: 18,
        color: '#fff',
        fontWeight: '600',
    },
});
