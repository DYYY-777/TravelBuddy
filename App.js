
import React from 'react';

import { StatusBar } from 'expo-status-bar';

import AppNavigator from './navigation/AppNavigator';

import { FavoritesProvider } from './context/FavoritesContext';

export default function App() {
  return (
    <FavoritesProvider>
      <StatusBar style="dark" backgroundColor="#F5F7F6" />

      <AppNavigator />
    </FavoritesProvider>
  );
}
