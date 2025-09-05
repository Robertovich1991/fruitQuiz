import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    SafeAreaView,
    ScrollView,
    TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useGameProgress } from '../contexts/gameProgressProvider';
import { LEVELS } from '../constants/gameSystem';

const StatsScreen = () => {
    const navigation = useNavigation();
    const { gameProgress, currentLevel, levelProgress, achievements } = useGameProgress();

    const accuracy = gameProgress.questionsAnswered > 0 
        ? Math.round((gameProgress.correctAnswers / gameProgress.questionsAnswered) * 100)
        : 0;

    const nextLevel = LEVELS.find(level => level.level === currentLevel.level + 1);
    const pointsToNextLevel = nextLevel ? nextLevel.requiredPoints - gameProgress.totalPoints : 0;

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity 
                    onPress={() => navigation.goBack()} 
                    style={styles.backButton}
                >
                    <Text style={styles.backButtonText}>← Back</Text>
                </TouchableOpacity>
                <Text style={styles.title}>📊 Statistics</Text>
                <View style={styles.placeholder} />
            </View>

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                {/* Current Level Card */}
                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Current Level</Text>
                    <View style={styles.levelInfo}>
                        <Text style={styles.levelNumber}>Level {currentLevel.level}</Text>
                        <Text style={styles.levelName}>{currentLevel.name}</Text>
                        <View style={styles.progressContainer}>
                            <View style={styles.progressBar}>
                                <View 
                                    style={[
                                        styles.progressFill, 
                                        { width: `${levelProgress}%` }
                                    ]} 
                                />
                            </View>
                            <Text style={styles.progressText}>{levelProgress}%</Text>
                        </View>
                        {nextLevel && (
                            <Text style={styles.nextLevelText}>
                                {pointsToNextLevel} points to Level {nextLevel.level}
                            </Text>
                        )}
                    </View>
                </View>

                {/* Points Card */}
                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Points & Progress</Text>
                    <View style={styles.statsGrid}>
                        <View style={styles.statItem}>
                            <Text style={styles.statValue}>{gameProgress.totalPoints}</Text>
                            <Text style={styles.statLabel}>Total Points</Text>
                        </View>
                        <View style={styles.statItem}>
                            <Text style={styles.statValue}>{currentLevel.bonusMultiplier}x</Text>
                            <Text style={styles.statLabel}>Bonus Multiplier</Text>
                        </View>
                        <View style={styles.statItem}>
                            <Text style={styles.statValue}>{pointsToNextLevel}</Text>
                            <Text style={styles.statLabel}>Points to Next</Text>
                        </View>
                    </View>
                </View>

                {/* Performance Card */}
                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Performance</Text>
                    <View style={styles.statsGrid}>
                        <View style={styles.statItem}>
                            <Text style={styles.statValue}>{gameProgress.questionsAnswered}</Text>
                            <Text style={styles.statLabel}>Questions</Text>
                        </View>
                        <View style={styles.statItem}>
                            <Text style={styles.statValue}>{gameProgress.correctAnswers}</Text>
                            <Text style={styles.statLabel}>Correct</Text>
                        </View>
                        <View style={styles.statItem}>
                            <Text style={styles.statValue}>{accuracy}%</Text>
                            <Text style={styles.statLabel}>Accuracy</Text>
                        </View>
                    </View>
                </View>

                {/* Streaks Card */}
                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Streaks</Text>
                    <View style={styles.statsGrid}>
                        <View style={styles.statItem}>
                            <Text style={styles.statValue}>{gameProgress.streak}</Text>
                            <Text style={styles.statLabel}>Current</Text>
                        </View>
                        <View style={styles.statItem}>
                            <Text style={styles.statValue}>{gameProgress.bestStreak}</Text>
                            <Text style={styles.statLabel}>Best</Text>
                        </View>
                        <View style={styles.statItem}>
                            <Text style={styles.statValue}>
                                {gameProgress.bestStreak > 0 ? Math.round(gameProgress.bestStreak * 0.1) : 0}
                            </Text>
                            <Text style={styles.statLabel}>Bonus Points</Text>
                        </View>
                    </View>
                </View>

                {/* Level Progression */}
                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Level Progression</Text>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                        <View style={styles.levelProgression}>
                            {LEVELS.map((level, index) => {
                                const isUnlocked = gameProgress.totalPoints >= level.requiredPoints;
                                const isCurrent = level.level === currentLevel.level;
                                
                                return (
                                    <View 
                                        key={level.level} 
                                        style={[
                                            styles.levelItem,
                                            isUnlocked && styles.levelUnlocked,
                                            isCurrent && styles.levelCurrent
                                        ]}
                                    >
                                        <Text style={[
                                            styles.levelItemNumber,
                                            isUnlocked && styles.levelItemNumberUnlocked,
                                            isCurrent && styles.levelItemNumberCurrent
                                        ]}>
                                            {level.level}
                                        </Text>
                                        <Text style={[
                                            styles.levelItemName,
                                            isUnlocked && styles.levelItemNameUnlocked,
                                            isCurrent && styles.levelItemNameCurrent
                                        ]}>
                                            {level.name}
                                        </Text>
                                        <Text style={styles.levelItemPoints}>
                                            {level.requiredPoints}
                                        </Text>
                                    </View>
                                );
                            })}
                        </View>
                    </ScrollView>
                </View>

                {/* Achievements Card */}
                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Achievements</Text>
                    <View style={styles.achievementsGrid}>
                        {achievements.map((achievement) => (
                            <View 
                                key={achievement.id} 
                                style={[
                                    styles.achievementItem,
                                    achievement.unlocked && styles.achievementUnlocked
                                ]}
                            >
                                <Text style={styles.achievementIcon}>{achievement.icon}</Text>
                                <Text style={[
                                    styles.achievementTitle,
                                    achievement.unlocked && styles.achievementTitleUnlocked
                                ]}>
                                    {achievement.title}
                                </Text>
                                <Text style={[
                                    styles.achievementDescription,
                                    achievement.unlocked && styles.achievementDescriptionUnlocked
                                ]}>
                                    {achievement.description}
                                </Text>
                                <Text style={styles.achievementPoints}>
                                    +{achievement.pointsReward} pts
                                </Text>
                            </View>
                        ))}
                    </View>
                    <Text style={styles.achievementsSummary}>
                        {achievements.filter(a => a.unlocked).length} / {achievements.length} unlocked
                    </Text>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f6f9ff',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingVertical: 15,
        backgroundColor: '#6a11cb',
    },
    backButton: {
        padding: 8,
    },
    backButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
    title: {
        fontSize: 20,
        color: '#fff',
        fontWeight: 'bold',
    },
    placeholder: {
        width: 50,
    },
    content: {
        flex: 1,
        padding: 20,
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 15,
        padding: 20,
        marginBottom: 20,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 15,
        textAlign: 'center',
    },
    levelInfo: {
        alignItems: 'center',
    },
    levelNumber: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#6a11cb',
        marginBottom: 5,
    },
    levelName: {
        fontSize: 16,
        color: '#666',
        marginBottom: 15,
        textAlign: 'center',
    },
    progressContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        width: '100%',
        marginBottom: 10,
    },
    progressBar: {
        flex: 1,
        height: 8,
        backgroundColor: '#e0e0e0',
        borderRadius: 4,
        marginRight: 10,
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        backgroundColor: '#00FF88',
        borderRadius: 4,
    },
    progressText: {
        fontSize: 14,
        color: '#666',
        fontWeight: '600',
        minWidth: 40,
        textAlign: 'right',
    },
    nextLevelText: {
        fontSize: 14,
        color: '#6a11cb',
        fontWeight: '600',
    },
    statsGrid: {
        flexDirection: 'row',
        justifyContent: 'space-around',
    },
    statItem: {
        alignItems: 'center',
        flex: 1,
    },
    statValue: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#6a11cb',
        marginBottom: 5,
    },
    statLabel: {
        fontSize: 12,
        color: '#666',
        textAlign: 'center',
    },
    levelProgression: {
        flexDirection: 'row',
        paddingVertical: 10,
    },
    levelItem: {
        alignItems: 'center',
        marginRight: 15,
        padding: 15,
        borderRadius: 10,
        backgroundColor: '#f0f0f0',
        minWidth: 80,
        opacity: 0.5,
    },
    levelUnlocked: {
        backgroundColor: '#e8f5e8',
        opacity: 1,
    },
    levelCurrent: {
        backgroundColor: '#6a11cb',
        opacity: 1,
    },
    levelItemNumber: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#999',
        marginBottom: 5,
    },
    levelItemNumberUnlocked: {
        color: '#4CAF50',
    },
    levelItemNumberCurrent: {
        color: '#fff',
    },
    levelItemName: {
        fontSize: 10,
        color: '#999',
        textAlign: 'center',
        marginBottom: 5,
    },
    levelItemNameUnlocked: {
        color: '#4CAF50',
    },
    levelItemNameCurrent: {
        color: '#fff',
    },
    levelItemPoints: {
        fontSize: 12,
        color: '#999',
        fontWeight: '600',
    },
    achievementsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        marginBottom: 15,
    },
    achievementItem: {
        width: '48%',
        backgroundColor: '#f0f0f0',
        borderRadius: 10,
        padding: 15,
        marginBottom: 10,
        alignItems: 'center',
        opacity: 0.5,
    },
    achievementUnlocked: {
        backgroundColor: '#e8f5e8',
        opacity: 1,
    },
    achievementIcon: {
        fontSize: 24,
        marginBottom: 8,
    },
    achievementTitle: {
        fontSize: 12,
        fontWeight: 'bold',
        color: '#999',
        textAlign: 'center',
        marginBottom: 5,
    },
    achievementTitleUnlocked: {
        color: '#4CAF50',
    },
    achievementDescription: {
        fontSize: 10,
        color: '#999',
        textAlign: 'center',
        marginBottom: 8,
    },
    achievementDescriptionUnlocked: {
        color: '#666',
    },
    achievementPoints: {
        fontSize: 10,
        color: '#999',
        fontWeight: '600',
    },
    achievementsSummary: {
        fontSize: 14,
        color: '#666',
        textAlign: 'center',
        fontWeight: '600',
    },
});

export default StatsScreen;
