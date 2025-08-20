import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import Main from './src/navigtion/main';
import { ThemeProvider } from './src/contexts/themeProvider';
import appsFlyer from 'react-native-appsflyer';
import { useEffect } from 'react';

export default function App() {

  const options = {
    devKey: "2Tbaxm8HrTqQvvYi3k2SjZ",       // From AppsFlyer dashboard
    appId: "",         // iOS App ID (empty string for Android)
    isDebug: true,                // Set false in production
  }

  useEffect(() => {
    console.log('lllllllllllllll');
    
    appsFlyer.initSdk(
      options,
      (result) => {
        console.log("AppsFlyer init success:", result);
      },
      (error) => {
        console.error("AppsFlyer init error:", error);
      }
    );
  }, []);


  return (
    <ThemeProvider>
      <NavigationContainer>
        <Main />
      </NavigationContainer>
    </ThemeProvider>

  );
}


