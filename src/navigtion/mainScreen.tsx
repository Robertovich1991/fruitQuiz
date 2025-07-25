import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { Text, TouchableOpacity, StyleSheet, ImageBackground } from 'react-native';

const MainScreen = () => {
    const navigation = useNavigation()
  const handleSettingsPress = () => {
     navigation.navigate('Settings');
  };

  const handleNewGamePress = () => {
  navigation.navigate('WebView');
  };

  return (
    <ImageBackground source={require('../assets/images/fruitQuiz.png')} style={styles.container}>
      <Text style={styles.title}>Game Menu</Text>

      <TouchableOpacity style={styles.button} onPress={handleNewGamePress}>
        <Text style={styles.buttonText}>New Game</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={handleSettingsPress}>
        <Text style={styles.buttonText}>Settings</Text>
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
    fontSize: 32,
    color: '#fff',
    marginBottom: 40,
    fontWeight: 'bold',
  },
  button: {
    backgroundColor: '#1E90FF',
    paddingVertical: 16,
    paddingHorizontal: 40,
    borderRadius: 10,
    marginVertical: 10,
    width: '80%',
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 18,
    color: '#fff',
  },
});
