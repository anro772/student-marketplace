import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';
import { colors as darkTheme, lightColors } from '../styles/colors';

const ThemeContext = createContext({});

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  // Default to dark mode
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [colors, setColors] = useState(darkTheme);

  useEffect(() => {
    loadThemePreference();
  }, []);

  const loadThemePreference = async () => {
    try {
      let savedTheme;
      if (Platform.OS === 'web') {
        savedTheme = localStorage.getItem('theme');
      } else {
        savedTheme = await AsyncStorage.getItem('theme');
      }
      
      if (savedTheme !== null) {
        const isDark = savedTheme === 'dark';
        setIsDarkMode(isDark);
        setColors(isDark ? darkTheme : { ...lightColors, ...darkTheme, ...lightColors });
      }
    } catch (error) {
      console.error('Error loading theme preference:', error);
    }
  };

  const toggleTheme = async () => {
    try {
      const newIsDarkMode = !isDarkMode;
      setIsDarkMode(newIsDarkMode);
      
      // Rebuild colors object with proper structure
      const newColors = newIsDarkMode ? darkTheme : {
        ...lightColors,
        gradients: darkTheme.gradients,
        text: {
          primary: '#0F0F23',
          secondary: '#475569',
          muted: '#64748B',
          light: '#94A3B8',
          accent: '#8B5CF6',
          white: '#FFFFFF',
          violet: '#7C3AED',
        },
        shadows: {
          xs: '0px 1px 2px 0px rgba(139, 92, 246, 0.05)',
          sm: '0px 1px 3px 0px rgba(139, 92, 246, 0.1), 0px 1px 2px 0px rgba(139, 92, 246, 0.06)',
          md: '0px 4px 6px -1px rgba(139, 92, 246, 0.1), 0px 2px 4px -1px rgba(139, 92, 246, 0.06)',
          lg: '0px 10px 15px -3px rgba(139, 92, 246, 0.1), 0px 4px 6px -2px rgba(139, 92, 246, 0.05)',
          xl: '0px 20px 25px -5px rgba(139, 92, 246, 0.1), 0px 10px 10px -5px rgba(139, 92, 246, 0.04)',
          '2xl': '0px 25px 50px -12px rgba(139, 92, 246, 0.25)',
          bloom: '0px 0px 50px 0px rgba(139, 92, 246, 0.3)',
          accent: '0px 0px 30px 0px rgba(232, 121, 249, 0.4)',
        },
        glitch: {
          primary: '#8B5CF6',
          secondary: '#E879F9',
          accent: '#F43F5E',
          error: '#EF4444',
        },
        chart: {
          1: '#8B5CF6',
          2: '#E879F9',
          3: '#F43F5E',
          4: '#F59E0B',
          5: '#10B981',
        },
      };
      
      setColors(newColors);
      
      if (Platform.OS === 'web') {
        localStorage.setItem('theme', newIsDarkMode ? 'dark' : 'light');
      } else {
        await AsyncStorage.setItem('theme', newIsDarkMode ? 'dark' : 'light');
      }
    } catch (error) {
      console.error('Error saving theme preference:', error);
    }
  };

  const value = {
    isDarkMode,
    colors,
    toggleTheme,
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};