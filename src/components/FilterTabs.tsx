import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useTheme } from '../contexts/ThemeContext';
import i18n from '../i18n';

type FilterType = 'all' | 'active' | 'completed';

interface FilterTabsProps {
  activeFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  activeTodosCount: number;
  completedTodosCount: number;
}

export const FilterTabs: React.FC<FilterTabsProps> = ({
  activeFilter,
  onFilterChange,
  activeTodosCount,
  completedTodosCount,
}) => {
  const { theme } = useTheme();

  const filters: { key: FilterType; label: string; count: number }[] = [
    { key: 'all', label: 'All', count: activeTodosCount + completedTodosCount },
    { key: 'active', label: i18n.t('todo.pending'), count: activeTodosCount },
    { key: 'completed', label: i18n.t('todo.completed'), count: completedTodosCount },
  ];

  const styles = StyleSheet.create({
    container: {
      flexDirection: 'row',
      backgroundColor: theme.surfaceSecondary,
      borderRadius: 12,
      marginHorizontal: 16,
      marginVertical: 8,
      padding: 4,
    },
    tab: {
      flex: 1,
      paddingVertical: 12,
      paddingHorizontal: 16,
      borderRadius: 8,
      alignItems: 'center',
    },
    activeTab: {
      backgroundColor: theme.primary,
    },
    tabText: {
      fontSize: 14,
      fontWeight: '600',
      color: theme.textSecondary,
    },
    activeTabText: {
      color: 'white',
    },
    countText: {
      fontSize: 12,
      marginTop: 2,
      color: theme.textSecondary,
    },
    activeCountText: {
      color: 'rgba(255, 255, 255, 0.8)',
    },
  });

  return (
    <View style={styles.container}>
      {filters.map((filter) => (
        <TouchableOpacity
          key={filter.key}
          style={[
            styles.tab,
            activeFilter === filter.key && styles.activeTab,
          ]}
          onPress={() => onFilterChange(filter.key)}
        >
          <Text
            style={[
              styles.tabText,
              activeFilter === filter.key && styles.activeTabText,
            ]}
          >
            {filter.label}
          </Text>
          <Text
            style={[
              styles.countText,
              activeFilter === filter.key && styles.activeCountText,
            ]}
          >
            {filter.count}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};
