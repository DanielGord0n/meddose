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

interface DashboardScreenProps {
  userName: string;
  onStartAssessment: () => void;
  onHistory: () => void;
  onConnect: () => void;
}

const { width } = Dimensions.get('window');

export const DashboardScreen: React.FC<DashboardScreenProps> = ({
  userName,
  onStartAssessment,
  onHistory,
  onConnect,
}) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const scaleAnim = useRef(new Animated.Value(0.95)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const formatGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <Animated.View
          style={[
            styles.content,
            {
              opacity: fadeAnim,
              transform: [
                { translateY: slideAnim },
                { scale: scaleAnim },
              ],
            },
          ]}
        >
          {/* Header Section */}
          <View style={styles.headerSection}>
            <View style={styles.logoContainer}>
              <Image
                source={require('../../assets/images/aptamer-logo-2-removebg-preview-1-2.png')}
                style={styles.logo}
                resizeMode="contain"
              />
            </View>

            <View style={styles.greetingContainer}>
              <Text style={styles.greetingText}>{formatGreeting()},</Text>
              <Text style={styles.nameText}>{userName || 'User'}</Text>
            </View>

            <Text style={styles.subtitleText}>
              Ready for your daily health assessment? Answer a few quick questions to get your personalized dosage recommendation.
            </Text>
          </View>

          {/* Quick Stats Card */}
          <View style={styles.statsCard}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>7</Text>
              <Text style={styles.statLabel}>Days tracked</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>95%</Text>
              <Text style={styles.statLabel}>Adherence</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>2.5mg</Text>
              <Text style={styles.statLabel}>Last dose</Text>
            </View>
          </View>

          {/* Main Action Button */}
          <TouchableOpacity style={styles.assessmentButton} onPress={onStartAssessment}>
            <View style={styles.assessmentButtonContent}>
              <View style={styles.assessmentIcon}>
                <Image
                  source={require('../../assets/images/stethoscope-7-1.png')}
                  style={styles.assessmentIconImage}
                />
              </View>
              <View style={styles.assessmentTextContainer}>
                <Text style={styles.assessmentButtonTitle}>Start Daily Assessment</Text>
                <Text style={styles.assessmentButtonSubtitle}>Get your personalized dosage</Text>
              </View>
              <View style={styles.assessmentArrow}>
                <Text style={styles.assessmentArrowText}>→</Text>
              </View>
            </View>
          </TouchableOpacity>

          {/* Quick Actions */}
          <View style={styles.quickActionsContainer}>
            <Text style={styles.quickActionsTitle}>Quick Actions</Text>
            <View style={styles.quickActionsGrid}>
              <TouchableOpacity style={styles.quickActionCard} onPress={onHistory}>
                <Image
                  source={require('../../assets/images/history-3-1.png')}
                  style={styles.quickActionIcon}
                />
                <Text style={styles.quickActionText}>View History</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.quickActionCard} onPress={onConnect}>
                <Image
                  source={require('../../assets/images/plug-zap-2-2.png')}
                  style={styles.quickActionIcon}
                />
                <Text style={styles.quickActionText}>Connect Device</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Recent Activity */}
          <View style={styles.recentActivityContainer}>
            <Text style={styles.recentActivityTitle}>Recent Activity</Text>
            <View style={styles.activityItem}>
              <View style={styles.activityDot} />
              <View style={styles.activityContent}>
                <Text style={styles.activityText}>Completed daily assessment</Text>
                <Text style={styles.activityTime}>2 hours ago</Text>
              </View>
            </View>
            <View style={styles.activityItem}>
              <View style={[styles.activityDot, styles.activityDotSecondary]} />
              <View style={styles.activityContent}>
                <Text style={styles.activityText}>Dosage recommendation updated</Text>
                <Text style={styles.activityTime}>Yesterday</Text>
              </View>
            </View>
          </View>
        </Animated.View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNavigation}>
        <TouchableOpacity style={[styles.navItem, styles.navItemActive]} onPress={onStartAssessment}>
          <Image
            source={require('../../assets/images/stethoscope-7-1.png')}
            style={[styles.navIcon, styles.navIconActive]}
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
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: theme.spacing[6],
    paddingBottom: theme.spacing[20],
  },
  headerSection: {
    alignItems: 'center',
    paddingTop: theme.spacing[6],
    marginBottom: theme.spacing[8],
  },
  logoContainer: {
    marginBottom: theme.spacing[6],
  },
  logo: {
    width: 80,
    height: 80,
  },
  greetingContainer: {
    alignItems: 'center',
    marginBottom: theme.spacing[4],
  },
  greetingText: {
    fontSize: theme.typography.fontSize.lg,
    color: theme.colors.text.secondary,
    fontWeight: '400',
  },
  nameText: {
    fontSize: theme.typography.fontSize['4xl'],
    fontWeight: '700',
    color: theme.colors.text.primary,
    marginTop: theme.spacing[1],
  },
  subtitleText: {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.secondary,
    textAlign: 'center',
    lineHeight: theme.typography.fontSize.base * theme.typography.lineHeight.relaxed,
    paddingHorizontal: theme.spacing[4],
  },
  statsCard: {
    backgroundColor: theme.colors.backgroundLight,
    borderRadius: theme.borderRadius.lg,
    flexDirection: 'row',
    paddingVertical: theme.spacing[5],
    marginBottom: theme.spacing[8],
    ...theme.shadows.base,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: theme.typography.fontSize['2xl'],
    fontWeight: '700',
    color: theme.colors.primary,
    marginBottom: theme.spacing[1],
  },
  statLabel: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text.tertiary,
    fontWeight: '500',
  },
  statDivider: {
    width: 1,
    backgroundColor: theme.colors.border.light,
    marginVertical: theme.spacing[2],
  },
  assessmentButton: {
    backgroundColor: theme.colors.backgroundLight,
    borderRadius: theme.borderRadius.lg,
    marginBottom: theme.spacing[8],
    overflow: 'hidden',
    ...theme.shadows.md,
  },
  assessmentButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing[6],
  },
  assessmentIcon: {
    width: 60,
    height: 60,
    borderRadius: theme.borderRadius.lg,
    backgroundColor: theme.colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing[4],
  },
  assessmentIconImage: {
    width: 32,
    height: 32,
    tintColor: theme.colors.primary,
  },
  assessmentTextContainer: {
    flex: 1,
  },
  assessmentButtonTitle: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: '700',
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[1],
  },
  assessmentButtonSubtitle: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text.secondary,
  },
  assessmentArrow: {
    width: 40,
    height: 40,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  assessmentArrowText: {
    fontSize: theme.typography.fontSize.lg,
    color: theme.colors.text.inverse,
    fontWeight: '600',
  },
  quickActionsContainer: {
    marginBottom: theme.spacing[8],
  },
  quickActionsTitle: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: '700',
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[4],
  },
  quickActionsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  quickActionCard: {
    backgroundColor: theme.colors.backgroundLight,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing[5],
    alignItems: 'center',
    width: (width - theme.spacing[6] * 2 - theme.spacing[4]) / 2,
    ...theme.shadows.sm,
  },
  quickActionIcon: {
    width: 32,
    height: 32,
    marginBottom: theme.spacing[3],
    tintColor: theme.colors.primary,
  },
  quickActionText: {
    fontSize: theme.typography.fontSize.sm,
    fontWeight: '600',
    color: theme.colors.text.primary,
    textAlign: 'center',
  },
  recentActivityContainer: {
    marginBottom: theme.spacing[6],
  },
  recentActivityTitle: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: '700',
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[4],
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing[4],
  },
  activityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: theme.colors.primary,
    marginRight: theme.spacing[3],
  },
  activityDotSecondary: {
    backgroundColor: theme.colors.gray[400],
  },
  activityContent: {
    flex: 1,
  },
  activityText: {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.primary,
    fontWeight: '500',
    marginBottom: theme.spacing['0.5'],
  },
  activityTime: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text.tertiary,
  },
  bottomNavigation: {
    flexDirection: 'row',
    backgroundColor: theme.colors.backgroundLight,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border.light,
    paddingTop: theme.spacing[3],
    paddingBottom: theme.spacing[6],
    paddingHorizontal: theme.spacing[4],
    ...theme.shadows.lg,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: theme.spacing[2],
  },
  navItemActive: {
    backgroundColor: theme.colors.primaryLight,
    borderRadius: theme.borderRadius.base,
  },
  navIcon: {
    width: 24,
    height: 24,
    marginBottom: theme.spacing[1],
    tintColor: theme.colors.text.tertiary,
  },
  navIconActive: {
    tintColor: theme.colors.primary,
  },
  navText: {
    fontSize: theme.typography.fontSize.xs,
    fontWeight: '600',
    color: theme.colors.text.tertiary,
  },
  navTextActive: {
    color: theme.colors.primary,
  },
});
