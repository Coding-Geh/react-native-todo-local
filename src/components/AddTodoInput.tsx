import React, { useState } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../contexts/ThemeContext';
import i18n from '../i18n';

interface AddTodoInputProps {
  onAdd: (text: string) => void;
}

export const AddTodoInput: React.FC<AddTodoInputProps> = ({ onAdd }) => {
  const { theme } = useTheme();
  const [text, setText] = useState('');
  const [scaleAnim] = useState(new Animated.Value(1));

  const handleSubmit = () => {
    if (text.trim()) {
      onAdd(text);
      setText('');
      
      // Add a subtle animation feedback
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 0.98,
          duration: 100,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 100,
          useNativeDriver: true,
        }),
      ]).start();
    }
  };

  const styles = StyleSheet.create({
    container: {
      backgroundColor: theme.surface,
      borderRadius: 16,
      marginHorizontal: 16,
      marginVertical: 8,
      shadowColor: theme.shadow,
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    inputContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: 16,
    },
    input: {
      flex: 1,
      fontSize: 16,
      color: theme.text,
      paddingVertical: 8,
      paddingHorizontal: 12,
    },
    addButton: {
      backgroundColor: theme.primary,
      width: 40,
      height: 40,
      borderRadius: 20,
      alignItems: 'center',
      justifyContent: 'center',
      marginLeft: 12,
    },
    addButtonDisabled: {
      backgroundColor: theme.textTertiary,
    },
  });

  const isDisabled = !text.trim();

  return (
    <Animated.View style={[styles.container, { transform: [{ scale: scaleAnim }] }]}>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder={i18n.t('todo.placeholder')}
          placeholderTextColor={theme.textSecondary}
          value={text}
          onChangeText={setText}
          onSubmitEditing={handleSubmit}
          multiline
          maxLength={500}
        />
        <TouchableOpacity
          style={[
            styles.addButton,
            isDisabled && styles.addButtonDisabled,
          ]}
          onPress={handleSubmit}
          disabled={isDisabled}
        >
          <Ionicons
            name="add"
            size={24}
            color={isDisabled ? theme.textSecondary : 'white'}
          />
        </TouchableOpacity>
      </View>
    </Animated.View>
  );
};
