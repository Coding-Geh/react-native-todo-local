import React, { useState } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../contexts/ThemeContext';
import { useTodos } from '../hooks/useTodos';
import { Header } from '../components/Header';
import { AddTodoInput } from '../components/AddTodoInput';
import { FilterTabs } from '../components/FilterTabs';
import { TodoItem } from '../components/TodoItem';
import { EmptyState } from '../components/EmptyState';
import { Todo } from '../types/todo';

type FilterType = 'all' | 'active' | 'completed';

export const TodoScreen: React.FC = () => {
  const { theme, themeMode, setThemeMode, isDark } = useTheme();
  const {
    todos,
    loading,
    addTodo,
    toggleTodo,
    updateTodo,
    deleteTodo,
    activeTodos,
    completedTodos,
  } = useTodos();
  
  const [filter, setFilter] = useState<FilterType>('all');

  const handleThemeToggle = () => {
    const nextTheme = themeMode === 'light' ? 'dark' : themeMode === 'dark' ? 'system' : 'light';
    setThemeMode(nextTheme);
  };

  const getFilteredTodos = (): Todo[] => {
    switch (filter) {
      case 'active':
        return activeTodos;
      case 'completed':
        return completedTodos;
      default:
        return todos;
    }
  };

  const filteredTodos = getFilteredTodos();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.background,
    },
    content: {
      flex: 1,
    },
    list: {
      flex: 1,
    },
    listContent: {
      paddingBottom: 20,
    },
  });

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar
          barStyle={isDark ? 'light-content' : 'dark-content'}
          backgroundColor={theme.background}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={theme.background}
      />
      
      <Header onThemeToggle={handleThemeToggle} />
      
      <View style={styles.content}>
        <AddTodoInput onAdd={addTodo} />
        
        <FilterTabs
          activeFilter={filter}
          onFilterChange={setFilter}
          activeTodosCount={activeTodos.length}
          completedTodosCount={completedTodos.length}
        />
        
        {filteredTodos.length === 0 ? (
          <EmptyState />
        ) : (
          <FlatList
            style={styles.list}
            contentContainerStyle={styles.listContent}
            data={filteredTodos}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <TodoItem
                todo={item}
                onToggle={toggleTodo}
                onUpdate={updateTodo}
                onDelete={deleteTodo}
              />
            )}
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>
    </SafeAreaView>
  );
};
