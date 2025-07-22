import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, Animated } from 'react-native';
import { theme } from '../../styles/theme';

export const LoadingStep: React.FC = () => {
  const [progress, setProgress] = useState(0);
  const [loadingText, setLoadingText] = useState('Analyzing your health data...');
  const progressAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Start the pulsing animation
    const startPulsing = () => {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.1,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
        ])
      ).start();
    };

    // Progress simulation with realistic steps
    const progressSteps = [
      { percent: 15, text: 'Analyzing your health data...', delay: 600 },
      { percent: 35, text: 'Processing medication interactions...', delay: 800 },
      { percent: 55, text: 'Consulting AI medical assistant...', delay: 1000 },
      { percent: 75, text: 'Calculating optimal dosage...', delay: 900 },
      { percent: 90, text: 'Verifying safety parameters...', delay: 700 },
      { percent: 100, text: 'Finalizing your results...', delay: 500 },
    ];

    let currentStep = 0;
    let stepTimeout: NodeJS.Timeout;

    const updateProgress = () => {
      if (currentStep < progressSteps.length) {
        const step = progressSteps[currentStep];
        
        // Update text first
        setLoadingText(step.text);
        
        // Animate progress smoothly
        Animated.timing(progressAnim, {
          toValue: step.percent / 100,
          duration: step.delay,
          useNativeDriver: false,
        }).start();
        
        // Update percentage display gradually
        const startPercent = progress;
        const targetPercent = step.percent;
        const duration = step.delay;
        const startTime = Date.now();
        
        const updatePercentage = () => {
          const elapsed = Date.now() - startTime;
          const progressRatio = Math.min(elapsed / duration, 1);
          const currentPercent = Math.round(startPercent + (targetPercent - startPercent) * progressRatio);
          setProgress(currentPercent);
          
          if (progressRatio < 1) {
            requestAnimationFrame(updatePercentage);
          }
        };
        
        updatePercentage();
        
        currentStep++;
        
        // Schedule next update
        stepTimeout = setTimeout(updateProgress, step.delay + 100);
      }
    };

    startPulsing();
    updateProgress();

    return () => {
      pulseAnim.stopAnimation();
      progressAnim.stopAnimation();
      if (stepTimeout) clearTimeout(stepTimeout);
    };
  }, []);

  // Create animated progress bar
  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.loadingContainer}>
          <Animated.View style={[styles.progressCircle, { transform: [{ scale: pulseAnim }] }]}>
            <Text style={styles.progressText}>{progress}%</Text>
          </Animated.View>
          
          <View style={styles.progressBarContainer}>
            <View style={styles.progressBarBackground}>
              <Animated.View style={[styles.progressBarFill, { width: progressWidth }]} />
            </View>
          </View>
          
          <Text style={styles.loadingTitle}>{loadingText}</Text>
        </View>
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
  },
  progressCircle: {
    width: 180,
    height: 180,
    borderRadius: 90,
    borderWidth: 6,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing[8],
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  progressText: {
    fontSize: theme.typography.fontSize['4xl'],
    fontWeight: '700',
    color: '#ffffff',
  },
  progressBarContainer: {
    width: '80%',
    marginBottom: theme.spacing[8],
  },
  progressBarBackground: {
    width: '100%',
    height: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#ffffff',
    borderRadius: 3,
  },
  loadingTitle: {
    fontSize: theme.typography.fontSize.xl,
    fontWeight: '600',
    color: '#ffffff',
    textAlign: 'center',
    paddingHorizontal: theme.spacing[4],
    lineHeight: theme.typography.fontSize.xl * 1.3,
  },
});
