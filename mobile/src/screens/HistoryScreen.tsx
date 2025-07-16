import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, SafeAreaView } from 'react-native';
import { theme, globalStyles } from '../styles/theme';

interface HistoryScreenProps {
  onDosage: () => void;
  onConnect: () => void;
  onProfile: () => void;
}

export const HistoryScreen: React.FC<HistoryScreenProps> = ({ 
  onDosage, 
  onConnect, 
  onProfile 
}) => {
  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Image
          source={require('../../assets/images/aptamer-logo-removebg-preview-1.png')}
          style={styles.headerLogo}
          resizeMode="contain"
        />
      </View>
      
      <View style={styles.content}>
        <Text style={styles.pageTitle}>History</Text>
        <View style={styles.historyCard}>
          <Text style={styles.cardTitle}>Previous Dosages</Text>
          <Text style={styles.cardSubtitle}>Your dosage history will appear here</Text>
        </View>
      </View>

      {/* Bottom Navigation */}
      <View style={styles.bottomNavigation}>
        <TouchableOpacity style={styles.navItem} onPress={onDosage}>
          <Image
            source={require('../../assets/images/stethoscope-7-1.png')}
            style={styles.navIcon}
          />
          <Text style={styles.navText}>Dosage</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.navItem, styles.navItemActive]}>
          <Image
            source={require('../../assets/images/history-3-1.png')}
            style={[styles.navIcon, styles.navIconActive]}
          />
          <Text style={[styles.navText, styles.navTextActive]}>History</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem} onPress={onConnect}>
          <Image
            source={require('../../assets/images/plug-zap-2-2.png')}
            style={styles.navIcon}
          />
          <Text style={styles.navText}>Connect</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem} onPress={onProfile}>
          <Image
            source={require('../../assets/images/user-round-pen-2-2.png')}
            style={styles.navIcon}
          />
          <Text style={styles.navText}>Profile</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    backgroundColor: theme.colors.primary,
    paddingTop: 0,
    paddingBottom: 0,
    alignItems: 'center',
    overflow: 'visible',
  },
  headerLogo: {
    width: 500,
    height: 190,
    marginTop: -45,
    marginBottom: -45,
  },
  content: {
    flex: 1,
    backgroundColor: theme.colors.backgroundLight,
    padding: theme.spacing[5],
    paddingBottom: theme.spacing[20],
  },
  pageTitle: {
    fontSize: theme.typography.fontSize['2xl'],
    fontWeight: '700',
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[6],
  },
  historyCard: {
    backgroundColor: theme.colors.backgroundLight,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing[6],
    borderWidth: 1,
    borderColor: theme.colors.gray[200],
    ...theme.shadows.sm,
  },
  cardTitle: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: '600',
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[2],
  },
  cardSubtitle: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text.secondary,
  },
  bottomNavigation: {
    flexDirection: 'row',
    backgroundColor: theme.colors.backgroundLight,
    paddingTop: theme.spacing[3],
    paddingBottom: theme.spacing[6],
    paddingHorizontal: theme.spacing[4],
    borderTopWidth: 1,
    borderTopColor: theme.colors.gray[200],
    ...theme.shadows.md,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: theme.spacing[2],
  },
  navItemActive: {
    backgroundColor: 'rgba(59, 169, 156, 0.1)',
    borderRadius: theme.borderRadius.md,
  },
  navIcon: {
    width: 24,
    height: 24,
    marginBottom: theme.spacing[1],
    tintColor: theme.colors.text.secondary,
  },
  navIconActive: {
    tintColor: theme.colors.primary,
  },
  navText: {
    fontSize: theme.typography.fontSize.xs,
    color: theme.colors.text.secondary,
    fontWeight: '500',
  },
  navTextActive: {
    color: theme.colors.primary,
    fontWeight: '600',
  },
});
