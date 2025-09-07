import React from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { ThemeProvider } from './src/contexts/ThemeContext';
import { TodoScreen } from './src/screens/TodoScreen';

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemeProvider>
        <TodoScreen />
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}
