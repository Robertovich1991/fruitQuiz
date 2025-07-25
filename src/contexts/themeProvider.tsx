import React, { createContext, useState, useContext, ReactNode } from 'react';

type ThemeContextType = {
  isDark: boolean;
  toggleTheme: () => void;
  toggleVibration: () => void;

};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);


type ThemeProviderProps = {
  children: ReactNode;
};

export const ThemeProvider = ({ children }: ThemeProviderProps) => {
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => setIsDark((prev) => !prev);
  const toggleVibration = () => setVibrationEnabled(prev => !prev);
  const [vibrationEnabled, setVibrationEnabled] = useState(true);  // default vibration on

  return (
    <ThemeContext.Provider  value={{ isDark, toggleTheme, vibrationEnabled, toggleVibration }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};



