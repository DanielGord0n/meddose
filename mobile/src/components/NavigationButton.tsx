import React from 'react';
import { TouchableOpacity, Text, Image, StyleSheet } from 'react-native';
import { theme } from '../styles/theme';

interface NavigationButtonProps {
  type: 'back' | 'next';
  onPress: () => void;
  style?: any;
  disabled?: boolean;
}

export const NavigationButton: React.FC<NavigationButtonProps> = ({ type, onPress, style, disabled }) => {
  if (type === 'back') {
    return (
      <TouchableOpacity onPress={onPress} style={[styles.backButton, style]}>
        <Image 
          source={require('../../assets/images/chevron-left-5-1-4.png')} 
          style={styles.backIcon}
        />
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity 
      onPress={onPress} 
      style={[styles.nextButton, style, disabled && styles.nextButtonDisabled]} 
      disabled={disabled}
    >
      <Text style={[styles.nextButtonText, disabled && styles.nextButtonTextDisabled]}>Next</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  backButton: {
    padding: theme.spacing[4],
  },
  backIcon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
  nextButton: {
    backgroundColor: theme.colors.primary,
    paddingVertical: theme.spacing[4],
    paddingHorizontal: theme.spacing[8],
    borderRadius: theme.spacing[2],
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    marginBottom: theme.spacing[4],
  },
  nextButtonDisabled: {
    backgroundColor: theme.colors.gray[300],
  },
  nextButtonText: {
    color: '#ffffff',
    fontSize: theme.typography.fontSize.lg,
    fontWeight: '600',
  },
  nextButtonTextDisabled: {
    color: theme.colors.text.tertiary,
  },
});
