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

      <View style={styles.bottomSection}>
        <View style={[styles.decorativeShape, styles.shape1]} />
        <View style={[styles.decorativeShape, styles.shape2]} />
        
        <TouchableOpacity style={styles.beginButton} onPress={onStartAssessment}>
          <Text style={styles.beginButtonText}>Let's Begin</Text>
          <Image
            source={require('../../assets/images/chevron-left-2-2-1.png')}
            style={styles.chevronIcon}
          />
        </TouchableOpacity>
        
        <View style={styles.navigationBar}>
          <TouchableOpacity style={styles.navItem} onPress={onStartAssessment}>
            <Image
              source={require('../../assets/images/stethoscope-7-1.png')}
              style={styles.navIcon}
            />
            <Text style={[styles.navText, styles.navTextActive]}>Dosage</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.navItem} onPress={onHistory}>
            <Image
              source={require('../../assets/images/history-3-1.png')}
              style={styles.navIcon}
            />
            <Text style={styles.navText}>History</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.navItem} onPress={onConnect}>
            <Image
              source={require('../../assets/images/plug-zap-2-2.png')}
              style={styles.navIcon}
            />
            <Text style={styles.navText}>Connect</Text>
          </TouchableOpacity>
          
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
    backgroundColor: '#fafafa',
    overflow: 'hidden',
  },
  topSection: {
    width: 350,
    height: 453,
    position: 'relative',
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
    fontWeight: 'bold',
    fontSize: 33,
    color: '#000000',
    textAlign: 'center',
    lineHeight: 37.9,
  },
  subtitle: {
    position: 'absolute',
    width: 309,
    top: 387,
    left: 41,
    fontWeight: '300',
    fontSize: 20,
    color: '#000000',
    textAlign: 'center',
    lineHeight: 24,
  },
  bottomSection: {
    position: 'absolute',
    width: 869,
    height: 562,
    top: 437,
    left: -183,
  },
  decorativeShape: {
    position: 'absolute',
    backgroundColor: '#e4f2f0',
    borderRadius: 70,
  },
  shape1: {
    width: 290,
    height: 290,
    top: 215,
    left: 56,
    transform: [{ rotate: '-34.13deg' }],
  },
  shape2: {
    width: 402,
    height: 430,
    top: 38,
    left: 426,
    transform: [{ rotate: '-12.47deg' }],
  },
  beginButton: {
    position: 'absolute',
    width: 363,
    height: 54,
    top: 242,
    left: 196,
    backgroundColor: '#3ba99c',
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  beginButtonText: {
    fontWeight: '600',
    fontSize: 18,
    color: '#ffffff',
    marginRight: 8,
  },
  chevronIcon: {
    width: 27,
    height: 27,
  },
  navigationBar: {
    position: 'absolute',
    width: 390,
    height: 94,
    top: 313,
    left: 183,
    backgroundColor: '#ffffff',
    borderTopWidth: 0.5,
    borderTopColor: '#000000',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingTop: 18,
  },
  navItem: {
    alignItems: 'center',
    paddingHorizontal: 12,
  },
  navIcon: {
    width: 26,
    height: 26,
    marginBottom: 8,
  },
  navText: {
    fontWeight: '800',
    fontSize: 11,
    color: '#000000',
  },
  navTextActive: {
    color: '#3ba99c',
  },
});
