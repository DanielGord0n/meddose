import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  SafeAreaView,
  Animated,
  Dimensions,
  ScrollView,
} from 'react-native';
import { theme } from '../styles/theme';

interface IntroScreenProps {
  onNext: () => void;
  onLogin: () => void;
}

const { width, height } = Dimensions.get('window');

export const IntroScreen: React.FC<IntroScreenProps> = ({ onNext, onLogin }) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideUpAnim = useRef(new Animated.Value(50)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;
  const buttonScaleAnim = useRef(new Animated.Value(0.95)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(slideUpAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();

    // Button entrance animation with slight delay
    Animated.timing(buttonScaleAnim, {
      toValue: 1,
      duration: 500,
      delay: 400,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleBeginPress = () => {
    Animated.sequence([
      Animated.timing(buttonScaleAnim, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(buttonScaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start(() => {
      onNext();
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        style={styles.scrollContainer}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header Section */}
        <Animated.View
          style={[
            styles.headerSection,
            {
              opacity: fadeAnim,
              transform: [
                { translateY: slideUpAnim },
                { scale: scaleAnim },
              ],
            },
          ]}
        >
          <View style={styles.logoContainer}>
            <Image
              source={require('../../assets/images/aptamer-logo-2-removebg-preview-1-2.png')}
              style={styles.logo}
              resizeMode="contain"
            />
          </View>

          <Text style={styles.mainTitle}>
            Your personalized{'\n'}dosage starts here.
          </Text>

          <Text style={styles.subtitle}>
            Answer a few quick questions to receive personalized dosage recommendations based on your health profile.
          </Text>
        </Animated.View>

        {/* Feature Highlights */}
        <Animated.View
          style={[
            styles.featuresSection,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideUpAnim }],
            },
          ]}
        >
          <View style={styles.featureItem}>
            <View style={styles.featureIcon}>
              <Image
                source={require('../../assets/images/stethoscope-7-1.png')}
                style={styles.featureIconImage}
              />
            </View>
            <Text style={styles.featureText}>Personalized recommendations</Text>
          </View>

          <View style={styles.featureItem}>
            <View style={styles.featureIcon}>
              <Image
                source={require('../../assets/images/history-3-1.png')}
                style={styles.featureIconImage}
              />
            </View>
            <Text style={styles.featureText}>Track your progress</Text>
          </View>

          <View style={styles.featureItem}>
            <View style={styles.featureIcon}>
              <Image
                source={require('../../assets/images/plug-zap-2-2.png')}
                style={styles.featureIconImage}
              />
            </View>
            <Text style={styles.featureText}>Connect with devices</Text>
          </View>
        </Animated.View>

        {/* Action Buttons */}
        <Animated.View
          style={[
            styles.buttonSection,
            {
              opacity: fadeAnim,
              transform: [{ scale: buttonScaleAnim }],
            },
          ]}
        >
          <TouchableOpacity
            style={styles.beginButton}
            onPress={handleBeginPress}
            activeOpacity={0.8}
          >
            <Text style={styles.beginButtonText}>Get Started</Text>
            <View style={styles.buttonArrow}>
              <Text style={styles.buttonArrowText}>→</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.loginButton} onPress={onLogin} activeOpacity={0.7}>
            <Text style={styles.loginText}>I already have an account</Text>
          </TouchableOpacity>
        </Animated.View>

        {/* Bottom Decorative Elements */}
        <View style={styles.decorativeContainer}>
          <View style={[styles.decorativeShape, styles.shape1]} />
          <View style={[styles.decorativeShape, styles.shape2]} />
          <View style={[styles.decorativeShape, styles.shape3]} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollContainer: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: theme.spacing[6],
  },
  headerSection: {
    alignItems: 'center',
    paddingTop: theme.spacing[12],
    marginBottom: theme.spacing[10],
  },
  logoContainer: {
    marginBottom: theme.spacing[8],
  },
  logo: {
    width: 100,
    height: 100,
  },
  mainTitle: {
    fontSize: theme.typography.fontSize['4xl'],
    fontWeight: '800',
    color: theme.colors.text.primary,
    textAlign: 'center',
    lineHeight: theme.typography.fontSize['4xl'] * theme.typography.lineHeight.tight,
    marginBottom: theme.spacing[6],
  },
  subtitle: {
    fontSize: theme.typography.fontSize.lg,
    color: theme.colors.text.secondary,
    textAlign: 'center',
    lineHeight: theme.typography.fontSize.lg * theme.typography.lineHeight.relaxed,
    paddingHorizontal: theme.spacing[4],
  },
  featuresSection: {
    marginBottom: theme.spacing[12],
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing[5],
    backgroundColor: theme.colors.backgroundLight,
    padding: theme.spacing[4],
    borderRadius: theme.borderRadius.lg,
    ...theme.shadows.sm,
  },
  featureIcon: {
    width: 48,
    height: 48,
    borderRadius: theme.borderRadius.base,
    backgroundColor: theme.colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing[4],
  },
  featureIconImage: {
    width: 24,
    height: 24,
    tintColor: theme.colors.primary,
  },
  featureText: {
    fontSize: theme.typography.fontSize.base,
    fontWeight: '600',
    color: theme.colors.text.primary,
    flex: 1,
  },
  buttonSection: {
    marginBottom: theme.spacing[8],
  },
  beginButton: {
    backgroundColor: theme.colors.primary,
    borderRadius: theme.borderRadius.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: theme.spacing[5],
    paddingHorizontal: theme.spacing[6],
    marginBottom: theme.spacing[4],
    ...theme.shadows.lg,
  },
  beginButtonText: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: '700',
    color: theme.colors.text.inverse,
    marginRight: theme.spacing[2],
  },
  buttonArrow: {
    width: 24,
    height: 24,
    borderRadius: theme.borderRadius.full,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonArrowText: {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.inverse,
    fontWeight: '600',
  },
  loginButton: {
    alignSelf: 'center',
    paddingVertical: theme.spacing[3],
    paddingHorizontal: theme.spacing[4],
  },
  loginText: {
    fontSize: theme.typography.fontSize.base,
    fontWeight: '600',
    color: theme.colors.primary,
    textDecorationLine: 'underline',
  },
  decorativeContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 200,
    overflow: 'hidden',
    zIndex: -1,
  },
  decorativeShape: {
    position: 'absolute',
    backgroundColor: theme.colors.primaryLight,
    borderRadius: 60,
    opacity: 0.6,
  },
  shape1: {
    width: 120,
    height: 120,
    bottom: -20,
    left: -30,
    transform: [{ rotate: '25deg' }],
  },
  shape2: {
    width: 80,
    height: 80,
    bottom: 60,
    right: -20,
    transform: [{ rotate: '-15deg' }],
  },
  shape3: {
    width: 60,
    height: 60,
    bottom: -10,
    right: 100,
    transform: [{ rotate: '45deg' }],
  },
});
