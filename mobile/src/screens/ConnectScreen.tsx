import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { theme, globalStyles } from '../styles/theme';

interface ConnectScreenProps {
  onBack: () => void;
}

export const ConnectScreen: React.FC<ConnectScreenProps> = ({ onBack }) => {
  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      
      <View style={styles.content}>
        <Text style={styles.workingText}>WE'RE WORKING ON IT</Text>
        
        <Text style={styles.description}>
          Soon, you'll be able to link your dosage to Aptamer's patch. Stay Tuned.
        </Text>
        
        <TouchableOpacity style={styles.notifyButton}>
          <Text style={styles.notifyButtonText}>Notify Me</Text>
        </TouchableOpacity>
        
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.backgroundLight,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  workingText: {
    fontSize: 17,
    fontWeight: '600',
    color: '#676666',
    marginBottom: 100,
    textAlign: 'center',
  },
  description: {
    fontSize: 14,
    color: theme.colors.text.primary,
    textAlign: 'center',
    lineHeight: 28,
    marginBottom: 60,
  },
  notifyButton: {
    backgroundColor: theme.colors.primary,
    borderRadius: 10,
    paddingVertical: 16,
    paddingHorizontal: 48,
    marginBottom: 40,
  },
  notifyButtonText: {
    color: theme.colors.text.inverse,
    fontSize: 18,
    fontWeight: '600',
  },
  backButton: {
    position: 'absolute',
    bottom: 60,
    left: 20,
  },
  backButtonText: {
    fontSize: 16,
    color: theme.colors.primary,
  },
});
