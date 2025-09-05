import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import GameScreen from './gameScreen';
import MainScreen from './mainScreen';
import SettingsScreen from './settingsScreen';
import WebViewScreen from './webViewScreen';
import StatsScreen from './statsScreen';

export type MainParamList = {
  MainScreen: { status?: string };
  GameScreen: undefined;
  Settings: undefined;
  WebView: undefined;
  Stats: undefined;
};

const Stack = createStackNavigator<MainParamList>();

export function MainNavigation() {
  return (
    <Stack.Navigator
      screenOptions={{ headerShown: false }}>
      <Stack.Group screenOptions={{ presentation: 'card', gestureEnabled: true }}>
        <Stack.Screen name={"MainScreen"} component={MainScreen} />

        <Stack.Screen name={"GameScreen"} component={GameScreen} />
        <Stack.Screen name={"Settings"} component={SettingsScreen} />
        <Stack.Screen name="WebView" component={WebViewScreen} options={{ title: 'Game' }} />
        <Stack.Screen name="Stats" component={StatsScreen} options={{ title: 'Statistics' }} />

      </Stack.Group>
    </Stack.Navigator>
  );
}
