import React from 'react';
import { TouchableOpacity, Image, StyleSheet } from 'react-native';
import { theme } from '../styles/theme';

interface BackButtonProps {
  onPress: () => void;
  style?: object;
}

export const BackButton: React.FC<BackButtonProps> = ({ onPress, style }) => {
  return (
    <TouchableOpacity
      style={[styles.button, style]}
      onPress={onPress}
      accessibilityLabel="Back"
    >
      <Image
        source={require('../../assets/images/chevron-left-5-1-4.png')}
        style={styles.icon}
        resizeMode="contain"
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    width: 40,
    height: 40,
    borderRadius: theme.borderRadius.base,
    backgroundColor: theme.colors.backgroundLight,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 0,
    padding: 0,
  },
  icon: {
    width: 20,
    height: 20,
    tintColor: theme.colors.text.primary,
  },
});
