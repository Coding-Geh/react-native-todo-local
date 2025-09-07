import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../contexts/ThemeContext';
import i18n from '../i18n';

export const EmptyState: React.FC = () => {
  const { theme } = useTheme();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: 32,
      paddingVertical: 64,
    },
    icon: {
      marginBottom: 24,
      opacity: 0.3,
    },
    title: {
      fontSize: 24,
      fontWeight: '600',
      color: theme.text,
      marginBottom: 8,
      textAlign: 'center',
    },
    description: {
      fontSize: 16,
      color: theme.textSecondary,
      textAlign: 'center',
      lineHeight: 24,
    },
  });

  return (
    <View style={styles.container}>
      <Ionicons
        name="checkmark-circle-outline"
        size={80}
        color={theme.textTertiary}
        style={styles.icon}
      />
      <Text style={styles.title}>{i18n.t('todo.empty')}</Text>
      <Text style={styles.description}>{i18n.t('todo.emptyDescription')}</Text>
    </View>
  );
};
