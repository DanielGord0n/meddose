import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, Dimensions } from 'react-native';
import { theme, globalStyles } from '../styles/theme';

interface IntroScreenProps {
  onNext: () => void;
  onLogin: () => void;
}

const { width, height } = Dimensions.get('window');

export const IntroScreen: React.FC<IntroScreenProps> = ({ onNext, onLogin }) => {
  return (
    <View style={styles.container}>
      {/* Top curved section with content */}
      <View style={styles.topSection}>
        <Image
          source={require('../../assets/images/aptamer-logo-2-removebg-preview-1-2.png')}
          style={styles.logo}
          resizeMode="contain"
        />
        
        <Text style={styles.mainTitle}>
          Your personalized dosage starts here.
        </Text>
      </View>

      {/* Bottom section with decorative elements and buttons */}
      <View style={styles.bottomSection}>
        {/* Decorative background shapes */}
        <View style={[styles.decorativeShape, styles.shape1]} />
        <View style={[styles.decorativeShape, styles.shape2]} />
        
        <Text style={styles.subtitle}>
          Just a few quick questions to get started.
        </Text>
        
        <TouchableOpacity style={[globalStyles.button, styles.beginButton]} onPress={onNext}>
          <Text style={globalStyles.buttonText}>Let's Begin</Text>
        </TouchableOpacity>
        
        <TouchableOpacity onPress={onLogin}>
          <Text style={styles.loginText}>I already have an account</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  topSection: {
    height: 402,
    position: 'relative',
    overflow: 'hidden',
  },
  logo: {
    position: 'absolute',
    width: 106,
    height: 106,
    top: 16,
    left: 142,
  },
  mainTitle: {
    position: 'absolute',
    width: 300,
    top: 237,
    left: 42,
    fontSize: 45,
    fontWeight: 'bold',
    color: theme.colors.black,
    lineHeight: 51.7,
  },
  bottomSection: {
    flex: 1,
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 40,
  },
  decorativeShape: {
    position: 'absolute',
    backgroundColor: theme.colors.primaryLight,
  },
  shape1: {
    width: 290,
    height: 290,
    borderRadius: 70,
    top: 258,
    left: -113,
    transform: [{ rotate: '-50.03deg' }],
  },
  shape2: {
    width: 402,
    height: 430,
    borderRadius: 70,
    top: 38,
    left: 242,
    transform: [{ rotate: '-12.47deg' }],
  },
  subtitle: {
    ...globalStyles.subtitle,
    width: 280,
    marginBottom: 40,
    zIndex: 1,
  },
  beginButton: {
    width: 338,
    height: 63,
    marginBottom: 24,
    zIndex: 1,
  },
  loginText: {
    fontSize: 17,
    color: theme.colors.black,
    textDecorationLine: 'underline',
    fontWeight: '500',
    zIndex: 1,
  },
});
