import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle } from 'react-native';
import { theme } from '../styles/theme';

interface NextButtonProps {
  onPress: () => void;
  disabled?: boolean;
  style?: ViewStyle;
}

export const NextButton: React.FC<NextButtonProps> = ({ onPress, disabled, style }) => {
  return (
    <TouchableOpacity
      style={[
        styles.button,
        disabled && styles.buttonDisabled,
        style,
      ]}
      onPress={onPress}
      disabled={disabled}
      accessibilityLabel="Next"
      activeOpacity={0.8}
    >
      <Text style={[
        styles.text,
        disabled && styles.textDisabled,
      ]}>
        Next
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: theme.colors.primary,
    borderRadius: theme.borderRadius.lg,
    paddingVertical: theme.spacing[5],
    alignItems: 'center',
    margin: theme.spacing[4],
  },
  buttonDisabled: {
    backgroundColor: theme.colors.gray[300],
  },
  text: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: '700',
    color: theme.colors.text.inverse,
  },
  textDisabled: {
    color: theme.colors.text.tertiary,
  },
});
