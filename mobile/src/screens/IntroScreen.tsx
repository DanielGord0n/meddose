import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, Dimensions } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { theme, globalStyles } from '../styles/theme';

interface IntroScreenProps {
  onNext: () => void;
  onLogin: () => void;
}

const { width, height } = Dimensions.get('window');

export const IntroScreen: React.FC<IntroScreenProps> = ({ onNext, onLogin }) => {
  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      
      {/* Top section with ellipse background and content */}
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
        
        <TouchableOpacity style={styles.beginButton} onPress={onNext}>
          <Text style={styles.beginButtonText}>Let's Begin</Text>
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
    width: width,
    height: height,
    backgroundColor: '#f5f5f5', // neutral-100
    overflow: 'hidden',
  },
  topSection: {
    width: 342,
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
    fontWeight: 'bold',
    fontSize: 45,
    color: '#000000',
    lineHeight: 51.7,
  },
  bottomSection: {
    position: 'absolute',
    width: 858,
    height: 608,
    top: 437,
    left: -172,
  },
  decorativeShape: {
    position: 'absolute',
    backgroundColor: '#e4f2f0',
    borderRadius: 70,
  },
  shape1: {
    width: 290,
    height: 290,
    top: 258,
    left: 59,
    transform: [{ rotate: '-50.03deg' }],
  },
  shape2: {
    width: 402,
    height: 430,
    top: 38,
    left: 414,
    transform: [{ rotate: '-12.47deg' }],
  },
  subtitle: {
    position: 'absolute',
    width: 280,
    top: 23,
    left: 217,
    fontWeight: 'normal',
    fontSize: 22,
    color: '#000000',
    lineHeight: 22,
  },
  beginButton: {
    position: 'absolute',
    width: 338,
    height: 63,
    top: 272,
    left: 198,
    backgroundColor: '#3ba99c',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  beginButtonText: {
    fontWeight: 'bold',
    fontSize: 20,
    color: '#ffffff',
  },
  loginText: {
    position: 'absolute',
    width: 205,
    top: 352,
    left: 265,
    fontWeight: '500',
    fontSize: 17,
    color: '#000000',
    textDecorationLine: 'underline',
  },
});
