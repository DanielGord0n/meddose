import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, Animated, Image } from 'react-native';
import { theme } from '../../styles/theme';

export const LoadingStep: React.FC = () => {
  const [loadingText, setLoadingText] = useState('Analyzing health data...');
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;
  const loadingBarWidth = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Loading bar animation sequence
    Animated.sequence([
      // Initial fade in
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      // Progress bar animation
      Animated.timing(loadingBarWidth, {
        toValue: 1,
        duration: 12000, // Total duration for loading
        useNativeDriver: false,
      })
    ]).start();

    // Shimmer effect animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(progressAnim, {
          toValue: 1,
          duration: 1500,
          useNativeDriver: false,
        }),
        Animated.timing(progressAnim, {
          toValue: 0,
          duration: 1500,
          useNativeDriver: false,
        }),
      ])
    ).start();

    // Update loading text with a professional message
    const messages = [
      'Analyzing personal health factors...',
      'Evaluating medical parameters...',
      'Computing optimal dosage...',
      'Generating personalized recommendations...'
    ];
    
    let currentIndex = 0;
    const textInterval = setInterval(() => {
      currentIndex = (currentIndex + 1) % messages.length;
      setLoadingText(messages[currentIndex]);
    }, 3000);

    return () => {
      clearInterval(textInterval);
      fadeAnim.stopAnimation();
      progressAnim.stopAnimation();
      loadingBarWidth.stopAnimation();
    };
  }, []);

  // Calculate the shimmer gradient position
  const shimmerTranslate = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['-100%', '100%'],
  });

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Animated.View 
          style={[
            styles.loadingContainer,
            { opacity: fadeAnim }
          ]}
        >
          <Text style={styles.appTitle}>MedDose</Text>
          
          <View style={styles.progressBarContainer}>
            <Animated.View 
              style={[
                styles.progressBarFill,
                { width: loadingBarWidth.interpolate({
                    inputRange: [0, 1],
                    outputRange: ['0%', '100%']
                  })
                }
              ]}
            />
            <Animated.View 
              style={[
                styles.shimmer,
                {
                  transform: [{ translateX: shimmerTranslate }]
                }
              ]}
            />
          </View>
          
          <Animated.View style={styles.textContainer}>
            <Text style={styles.loadingTitle}>{loadingText}</Text>
          </Animated.View>
        </Animated.View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.primary,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: theme.spacing[6],
  },
  loadingContainer: {
    alignItems: 'center',
    width: '100%',
    justifyContent: 'center',
    flex: 1,
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: theme.spacing[8],
    tintColor: '#ffffff',
  },
  progressBarContainer: {
    width: '80%',
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: theme.spacing[8],
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#ffffff',
    borderRadius: 4,
  },
  shimmer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    opacity: 0.3,
    backgroundColor: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent)',
  },
  textContainer: {
    alignItems: 'center',
    marginTop: theme.spacing[4],
  },
  appTitle: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#ffffff',
    letterSpacing: 2,
    marginBottom: theme.spacing[6],
  },
  loadingTitle: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: '600',
    color: '#ffffff',
    textAlign: 'center',
    paddingHorizontal: theme.spacing[4],
    lineHeight: theme.typography.fontSize.lg * 1.3,
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
});
