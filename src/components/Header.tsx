import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../contexts/ThemeContext';
import i18n from '../i18n';

interface HeaderProps {
  onThemeToggle: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onThemeToggle }) => {
  const { theme, isDark } = useTheme();

  const styles = StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 16,
      paddingVertical: 16,
      backgroundColor: theme.background,
    },
    title: {
      fontSize: 28,
      fontWeight: '700',
      color: theme.text,
    },
    themeButton: {
      padding: 8,
      borderRadius: 8,
      backgroundColor: theme.surface,
    },
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{i18n.t('todo.title')}</Text>
      <TouchableOpacity style={styles.themeButton} onPress={onThemeToggle}>
        <Ionicons
          name={isDark ? 'sunny' : 'moon'}
          size={24}
          color={theme.text}
        />
      </TouchableOpacity>
    </View>
  );
};
