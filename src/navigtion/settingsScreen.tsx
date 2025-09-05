import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ImageBackground, Alert } from 'react-native';
import { useTheme } from '../contexts/themeProvider';
import { useGameProgress } from '../contexts/gameProgressProvider';

const SettingsScreen = () => {
  const { isDark, toggleTheme, vibrationEnabled, toggleVibration } = useTheme();
  const { resetProgress } = useGameProgress();
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const handleResetProgress = () => {
    Alert.alert(
      'Reset Progress',
      'Are you sure you want to reset all your progress? This action cannot be undone.',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: () => {
            resetProgress();
            Alert.alert('Progress Reset', 'Your progress has been reset successfully!');
          },
        },
      ]
    );
  };

  return (
    <ImageBackground
      source={require('../assets/images/fruitQuiz.png')}
      style={styles.container}
      resizeMode="cover"
    >
      <View style={styles.center}>
        <Text style={styles.title}>Settings</Text>

        <TouchableOpacity onPress={toggleTheme} style={styles.button}>
          <Text style={styles.buttonText}>{isDark ? '☀️ Light Mode' : '🌙 Dark Mode'}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={toggleVibration}
          style={[styles.button, { marginTop: 20, backgroundColor: vibrationEnabled ? '#4CAF50' : '#B00020' }]}
        >
          <Text style={styles.buttonText}>
            {vibrationEnabled ? '🔔 Vibration On' : '🔕 Vibration Off'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={handleResetProgress}
          style={[styles.button, { marginTop: 20, backgroundColor: '#FF6B6B' }]}
        >
          <Text style={styles.buttonText}>🗑️ Reset Progress</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#fff',
  },
  button: {
    backgroundColor: '#6a11cb',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
  },
});

export default SettingsScreen;
