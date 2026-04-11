import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { I18nextProvider } from 'react-i18next';
import i18n from './src/i18n';
import { AppProvider } from './src/context/AppContext';

import HomeScreen from './src/screens/HomeScreen';
import SentenceSelectScreen from './src/screens/SentenceSelectScreen';
import GameScreen from './src/screens/GameScreen';
import SuccessScreen from './src/screens/SuccessScreen';
import SettingsScreen from './src/screens/SettingsScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <I18nextProvider i18n={i18n}>
      <AppProvider>
        <SafeAreaProvider>
          <NavigationContainer>
            <StatusBar style="dark" />
            <Stack.Navigator 
              screenOptions={{ 
                headerShown: false,
                animation: 'fade',
                animationDuration: 300,
              }}
            >
              <Stack.Screen name="Home" component={HomeScreen} />
              <Stack.Screen name="SentenceSelect" component={SentenceSelectScreen} />
              <Stack.Screen name="Game" component={GameScreen} />
              <Stack.Screen name="Success" component={SuccessScreen} />
              <Stack.Screen name="Settings" component={SettingsScreen} />
            </Stack.Navigator>
          </NavigationContainer>
        </SafeAreaProvider>
      </AppProvider>
    </I18nextProvider>
  );
}
