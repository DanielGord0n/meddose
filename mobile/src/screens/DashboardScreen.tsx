import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, Dimensions } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { theme, globalStyles } from '../styles/theme';

interface DashboardScreenProps {
  userName: string;
  onStartAssessment: () => void;
  onHistory: () => void;
  onConnect: () => void;
}

const { width, height } = Dimensions.get('window');

export const DashboardScreen: React.FC<DashboardScreenProps> = ({ 
  userName,
  onStartAssessment,
  onHistory,
  onConnect
}) => {
  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      {/* Top curved section with welcome message */}
      <View style={styles.topSection}>
        <Image
          source={require('../../assets/images/aptamer-logo-2-removebg-preview-1-2.png')}
          style={styles.logo}
          resizeMode="contain"
        />
        
        <Text style={styles.welcomeTitle}>
          Welcome {userName || 'User'}
        </Text>
        
        <Text style={styles.subtitle}>
          Answer a few questions on how you're feeling to get your dosage recommendation for today.
        </Text>
      </View>

      {/* Bottom section with decorative elements and navigation */}
      <View style={styles.bottomSection}>
        {/* Decorative background shapes */}
        <View style={[styles.decorativeShape, styles.shape1]} />
        <View style={[styles.decorativeShape, styles.shape2]} />
        
        {/* Begin button */}
        <TouchableOpacity style={styles.beginButton} onPress={onStartAssessment}>
          <Text style={styles.beginButtonText}>Let's Begin</Text>
          <Image
            source={require('../../assets/images/chevron-left-2-2-1.png')}
            style={styles.chevronIcon}
          />
        </TouchableOpacity>
        
        {/* Bottom navigation bar */}
        <View style={styles.navigationBar}>
          {/* Dosage Tab - Active */}
          <TouchableOpacity style={styles.navItem} onPress={onStartAssessment}>
            <Image
              source={require('../../assets/images/stethoscope-7-1.png')}
              style={styles.navIcon}
            />
            <Text style={[styles.navText, styles.navTextActive]}>Dosage</Text>
          </TouchableOpacity>
          
          {/* History Tab */}
          <TouchableOpacity style={styles.navItem} onPress={onHistory}>
            <Image
              source={require('../../assets/images/history-3-1.png')}
              style={styles.navIcon}
            />
            <Text style={styles.navText}>History</Text>
          </TouchableOpacity>
          
          {/* Connect Tab */}
          <TouchableOpacity style={styles.navItem} onPress={onConnect}>
            <Image
              source={require('../../assets/images/plug-zap-2-2.png')}
              style={styles.navIcon}
            />
            <Text style={styles.navText}>Connect</Text>
          </TouchableOpacity>
          
          {/* Profile Tab */}
          <TouchableOpacity style={styles.navItem}>
            <Image
              source={require('../../assets/images/user-round-pen-2-2.png')}
              style={styles.navIcon}
            />
            <Text style={styles.navText}>Profile</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fafafa', // neutral-50
  },
  topSection: {
    height: 453,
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
  welcomeTitle: {
    position: 'absolute',
    width: 300,
    top: 331,
    left: 45,
    fontSize: 33,
    fontWeight: 'bold',
    color: theme.colors.black,
    textAlign: 'center',
    lineHeight: 37.9,
  },
  subtitle: {
    position: 'absolute',
    width: 309,
    top: 387,
    left: 41,
    fontSize: 20,
    fontWeight: '300',
    color: theme.colors.black,
    textAlign: 'center',
    lineHeight: 24,
  },
  bottomSection: {
    flex: 1,
    position: 'relative',
  },
  decorativeShape: {
    position: 'absolute',
    backgroundColor: theme.colors.primaryLight,
  },
  shape1: {
    width: 290,
    height: 290,
    borderRadius: 70,
    top: 215,
    left: -129,
    transform: [{ rotate: '-34.13deg' }],
  },
  shape2: {
    width: 402,
    height: 430,
    borderRadius: 70,
    top: 38,
    left: 243,
    transform: [{ rotate: '-12.47deg' }],
  },
  beginButton: {
    backgroundColor: theme.colors.primary,
    width: 363,
    height: 54,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: 80,
    zIndex: 1,
  },
  beginButtonText: {
    color: theme.colors.white,
    fontSize: 18,
    fontWeight: '600',
    marginRight: 8,
  },
  chevronIcon: {
    width: 27,
    height: 27,
    transform: [{ rotate: '180deg' }], // Point right
  },
  navigationBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 94,
    backgroundColor: theme.colors.white,
    borderTopWidth: 0.5,
    borderTopColor: theme.colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingTop: 16,
  },
  navItem: {
    alignItems: 'center',
    flex: 1,
  },
  navIcon: {
    width: 26,
    height: 26,
    marginBottom: 4,
  },
  navText: {
    fontSize: 11,
    fontWeight: '800',
    color: theme.colors.black,
  },
  navTextActive: {
    color: theme.colors.primary,
  },
});
