import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import TabNavigator from './src/navigation/Navig';

import { StudentProvider } from './src/context/StudentContext';

export default function App() {
  return (
    <StudentProvider>
      <NavigationContainer>
        <TabNavigator />
      </NavigationContainer>
    </StudentProvider>
  );
}
