import React from 'react';
import { View } from 'react-native';
import { MainNavigation } from './mainNavigation';
import { ThemeProvider } from '../contexts/themeProvider';
import { GameProgressProvider } from '../contexts/gameProgressProvider';
import { NavigationContainer } from '@react-navigation/native';

export default function Main() {
  return (
    <ThemeProvider>
      <GameProgressProvider>
        <View style={{ flex: 1 }}>
          {/* <NavigationContainer> */}
            <MainNavigation />
          {/* </NavigationContainer> */}
        </View>
      </GameProgressProvider>
    </ThemeProvider>
  );
}

