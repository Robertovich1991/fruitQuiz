import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import Main from './src/navigtion/main';
import { ThemeProvider } from './src/contexts/themeProvider';


export default function App() {

  return (
    <ThemeProvider>
      <NavigationContainer>
        <Main />
      </NavigationContainer>
    </ThemeProvider>

  );
}


