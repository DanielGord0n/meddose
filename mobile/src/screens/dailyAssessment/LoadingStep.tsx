import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, Animated } from 'react-native';
import { theme } from '../../styles/theme';

export const LoadingStep: React.FC = () => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.loadingContainer}>
          <View style={styles.progressCircle}>
            <Text style={styles.progressText}>30%</Text>
          </View>
          <Text style={styles.loadingTitle}>Calculating your dosage for today...</Text>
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
  },
  progressCircle: {
    width: 200,
    height: 200,
    borderRadius: 100,
    borderWidth: 8,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    borderTopColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing[10],
  },
  progressText: {
    fontSize: theme.typography.fontSize['4xl'],
    fontWeight: '700',
    color: '#ffffff',
  },
  loadingTitle: {
    fontSize: theme.typography.fontSize['2xl'],
    fontWeight: '700',
    color: '#ffffff',
    textAlign: 'center',
  },
});
