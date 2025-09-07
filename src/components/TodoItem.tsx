import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../contexts/ThemeContext';
import { Todo } from '../types/todo';
import i18n from '../i18n';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onUpdate: (id: string, text: string) => void;
  onDelete: (id: string) => void;
}

export const TodoItem: React.FC<TodoItemProps> = ({
  todo,
  onToggle,
  onUpdate,
  onDelete,
}) => {
  const { theme } = useTheme();
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const [scaleAnim] = useState(new Animated.Value(1));

  const handleToggle = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
    onToggle(todo.id);
  };

  const handleSave = () => {
    if (editText.trim()) {
      onUpdate(todo.id, editText);
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditText(todo.text);
    setIsEditing(false);
  };

  const styles = StyleSheet.create({
    container: {
      backgroundColor: theme.surface,
      borderRadius: 12,
      marginVertical: 4,
      marginHorizontal: 16,
      shadowColor: theme.shadow,
      shadowOffset: {
        width: 0,
        height: 1,
      },
      shadowOpacity: 0.1,
      shadowRadius: 2,
      elevation: 2,
    },
    content: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: 16,
    },
    checkbox: {
      width: 24,
      height: 24,
      borderRadius: 12,
      borderWidth: 2,
      borderColor: todo.completed ? theme.primary : theme.border,
      backgroundColor: todo.completed ? theme.primary : 'transparent',
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 12,
    },
    textContainer: {
      flex: 1,
      marginRight: 12,
    },
    text: {
      fontSize: 16,
      color: todo.completed ? theme.textSecondary : theme.text,
      textDecorationLine: todo.completed ? 'line-through' : 'none',
    },
    textInput: {
      fontSize: 16,
      color: theme.text,
      borderBottomWidth: 1,
      borderBottomColor: theme.primary,
      paddingVertical: 4,
    },
    actions: {
      flexDirection: 'row',
      gap: 8,
    },
    actionButton: {
      padding: 8,
      borderRadius: 8,
    },
  });

  return (
    <Animated.View style={[styles.container, { transform: [{ scale: scaleAnim }] }]}>
      <View style={styles.content}>
        <TouchableOpacity style={styles.checkbox} onPress={handleToggle}>
          {todo.completed && (
            <Ionicons name="checkmark" size={16} color="white" />
          )}
        </TouchableOpacity>

        <View style={styles.textContainer}>
          {isEditing ? (
            <TextInput
              style={styles.textInput}
              value={editText}
              onChangeText={setEditText}
              onSubmitEditing={handleSave}
              onBlur={handleCancel}
              autoFocus
              multiline
            />
          ) : (
            <Text style={styles.text}>{todo.text}</Text>
          )}
        </View>

        <View style={styles.actions}>
          {isEditing ? (
            <>
              <TouchableOpacity style={styles.actionButton} onPress={handleSave}>
                <Ionicons name="checkmark" size={20} color={theme.success} />
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionButton} onPress={handleCancel}>
                <Ionicons name="close" size={20} color={theme.textSecondary} />
              </TouchableOpacity>
            </>
          ) : (
            <>
              <TouchableOpacity
                style={styles.actionButton}
                onPress={() => setIsEditing(true)}
              >
                <Ionicons name="pencil" size={18} color={theme.textSecondary} />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.actionButton}
                onPress={() => onDelete(todo.id)}
              >
                <Ionicons name="trash" size={18} color={theme.error} />
              </TouchableOpacity>
            </>
          )}
        </View>
      </View>
    </Animated.View>
  );
};
