import React, { useEffect } from 'react';
import { View, Image, StyleSheet, Dimensions, TouchableOpacity } from 'react-native';
import { theme } from '../styles/theme';

interface SplashScreenProps {
  onComplete: () => void;
}

const { width, height } = Dimensions.get('window');

export const SplashScreen: React.FC<SplashScreenProps> = ({ onComplete }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 3000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <TouchableOpacity style={styles.container} onPress={onComplete} activeOpacity={1}>
      <Image
        source={require('../../assets/images/aptamer-logo-removebg-preview-1.png')}
        style={styles.logo}
        resizeMode="contain"
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: width,
    height: height,
    backgroundColor: '#1c3633', // Matches Figma design exactly
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 266,
    height: 266,
    position: 'absolute',
    top: 269,
    left: (width - 266) / 2, // Center horizontally
  },
});
