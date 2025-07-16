import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { theme, globalStyles } from '../styles/theme';

interface HistoryScreenProps {
  onBack: () => void;
}

export const HistoryScreen: React.FC<HistoryScreenProps> = ({ onBack }) => {
  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={styles.backButtonText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>History</Text>
      </View>
      
      <View style={styles.content}>
        <View style={styles.historyCard}>
          <Text style={styles.cardTitle}>Previous Dosages</Text>
          <Text style={styles.cardSubtitle}>Your dosage history will appear here</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#3e7b74',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
  },
  backButton: {
    marginRight: 16,
  },
  backButtonText: {
    fontSize: 24,
    color: theme.colors.text.inverse,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '600',
    color: theme.colors.text.inverse,
  },
  content: {
    flex: 1,
    backgroundColor: theme.colors.backgroundLight,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 20,
  },
  historyCard: {
    backgroundColor: theme.colors.backgroundLight,
    borderRadius: 15,
    padding: 24,
    marginTop: 20,
    borderWidth: 1,
    borderColor: '#00000087',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.colors.text.primary,
    marginBottom: 8,
  },
  cardSubtitle: {
    fontSize: 14,
    color: theme.colors.text.secondary,
  },
});
