import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  SafeAreaView,
  ScrollView,
  Modal,
  Alert,
} from 'react-native';
import { theme } from '../styles/theme';
import { storage } from '../utils/storage';
import { authAPI } from '../utils/auth';

interface ProfileScreenProps {
  userName: string;
  userEmail: string;
  userSex: string;
  userAge: string;
  userWeight: string;
  userHeight: string;
  userMedicalConditions: string[];
  userMedications: string[];
  onDosage: () => void;
  onHistory: () => void;
  onConnect: () => void;
  onEditProfile: () => void;
  onLogout: () => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  userName,
  userEmail,
  userSex,
  userAge,
  userWeight,
  userHeight,
  userMedicalConditions,
  userMedications,
  onDosage,
  onHistory,
  onConnect,
  onEditProfile,
  onLogout,
}) => {
  const [showSupportModal, setShowSupportModal] = useState(false);
  const [modalContent, setModalContent] = useState<'terms' | 'privacy' | null>(null);

  // Debug logging
  console.log('ProfileScreen - userMedications:', userMedications);
  console.log('ProfileScreen - userMedicalConditions:', userMedicalConditions);

  const handleDeleteData = async () => {
    Alert.alert(
      'Delete My Data',
      'Are you sure you want to delete all your data? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: async () => {
            try {
              const token = await storage.getToken();
              if (!token) throw new Error('No token found');
              const result = await authAPI.deleteAccount(token);
              if (!result.success) throw new Error(result.message || 'Delete failed');
              await storage.clearAll();
              Alert.alert('Account Deleted', 'Your account and all data have been deleted.');
              onLogout();
            } catch (error: any) {
              Alert.alert('Delete Failed', error.message || 'Could not delete account.');
              console.error('Delete account error:', error);
            }
          }
        },
      ]
    );
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Logout', style: 'destructive', onPress: onLogout },
      ]
    );
  };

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

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          {/* Profile Section */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Profile</Text>
            </View>

            <View style={styles.profileCard}>
              <View style={styles.profileInfo}>
                <Text style={styles.profileLabel}>Personal Info</Text>
                <TouchableOpacity onPress={onEditProfile} style={styles.editButton}>
                  <Text style={styles.editButtonText}>Edit</Text>
                </TouchableOpacity>
              </View>
              <Text style={styles.profileDescription}>
                Manage your basic information to ensure you receive the most accurate dosage.
              </Text>

              <View style={styles.profileDetails}>
                <View style={styles.profileItem}>
                  <Text style={styles.profileItemLabel}>Name</Text>
                  <Text style={styles.profileItemValue}>{userName}</Text>
                </View>
                <View style={styles.profileItem}>
                  <Text style={styles.profileItemLabel}>Email</Text>
                  <Text style={styles.profileItemValue}>{userEmail}</Text>
                </View>
                <View style={styles.profileItem}>
                  <Text style={styles.profileItemLabel}>Sex</Text>
                  <Text style={styles.profileItemValue}>{userSex}</Text>
                </View>
                <View style={styles.profileItem}>
                  <Text style={styles.profileItemLabel}>Year born in</Text>
                  <Text style={styles.profileItemValue}>{userAge}</Text>
                </View>
                <View style={styles.profileItem}>
                  <Text style={styles.profileItemLabel}>Weight</Text>
                  <Text style={styles.profileItemValue}>{userWeight}</Text>
                </View>
                <View style={styles.profileItem}>
                  <Text style={styles.profileItemLabel}>Height</Text>
                  <Text style={styles.profileItemValue}>{userHeight}</Text>
                </View>
                
                <View style={styles.profileItem}>
                  <Text style={styles.profileItemLabel}>Medical Conditions</Text>
                  {userMedicalConditions.length > 0 ? (
                    <View style={styles.verticalList}>
                      {userMedicalConditions.map((condition, index) => (
                        <Text key={index} style={styles.profileItemValue}>
                          • {condition}
                        </Text>
                      ))}
                    </View>
                  ) : (
                    <Text style={styles.profileItemValue}>None reported</Text>
                  )}
                </View>
                
                <View style={styles.profileItem}>
                  <Text style={styles.profileItemLabel}>Medications</Text>
                  {userMedications.length > 0 ? (
                    <View style={styles.verticalList}>
                      {userMedications.map((medication, index) => (
                        <Text key={index} style={styles.profileItemValue}>
                          • {medication}
                        </Text>
                      ))}
                    </View>
                  ) : (
                    <Text style={styles.profileItemValue}>None reported</Text>
                  )}
                </View>
              </View>
            </View>
          </View>

          {/* App Settings Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>App Settings</Text>
            <Text style={styles.sectionDescription}>
              Manage your basic information and app settings.
            </Text>

            <TouchableOpacity style={styles.settingItem} onPress={handleLogout}>
              <Image
                source={require('../../assets/images/chevron-left-2-2-1.png')}
                style={styles.logoutIcon}
              />
              <Text style={styles.settingText}>Logout</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.settingItem} onPress={handleDeleteData}>
              <Image
                source={require('../../assets/images/chevron-left-2-2-1.png')}
                style={styles.deleteIcon}
              />
              <Text style={[styles.settingText, styles.deleteText]}>Delete my data</Text>
            </TouchableOpacity>
          </View>

          {/* Support Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Support</Text>

            <TouchableOpacity style={styles.settingItem} onPress={() => { setShowSupportModal(true); setModalContent('terms'); }}>
              <Image
                source={require('../../assets/images/chevron-left-2-2-1.png')}
                style={styles.settingIcon}
              />
              <Text style={styles.settingText}>Terms of Service</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.settingItem} onPress={() => { setShowSupportModal(true); setModalContent('privacy'); }}>
              <Image
                source={require('../../assets/images/chevron-left-2-2-1.png')}
                style={styles.settingIcon}
              />
              <Text style={styles.settingText}>Privacy Policy</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNavigation}>
        <TouchableOpacity style={styles.navItem} onPress={onDosage}>
          <Image
            source={require('../../assets/images/stethoscope-7-1.png')}
            style={styles.navIcon}
          />
          <Text style={styles.navText}>Dosage</Text>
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

        <TouchableOpacity style={[styles.navItem, styles.navItemActive]}>
          <Image
            source={require('../../assets/images/user-round-pen-2-2.png')}
            style={[styles.navIcon, styles.navIconActive]}
          />
          <Text style={[styles.navText, styles.navTextActive]}>Profile</Text>
        </TouchableOpacity>
      </View>

      {/* Support Modal */}
      <Modal
        visible={showSupportModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowSupportModal(false)}
      >
        <TouchableOpacity 
          style={styles.modalOverlay}
          onPress={() => setShowSupportModal(false)}
          activeOpacity={1}
        >
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>
              {modalContent === 'terms' ? 'Terms of Service' : modalContent === 'privacy' ? 'Privacy Policy' : 'Support'}
            </Text>
            <ScrollView style={{ maxHeight: '80%', minHeight: 200, paddingHorizontal: 4 }} contentContainerStyle={{ paddingBottom: 20 }}>
              {modalContent === 'terms' && (
                <Text style={styles.modalText}>
Aptamer Therapeutic Platform - Terms of Service

Last updated: December 2024

1. Acceptance of Terms
By accessing and using the Aptamer Therapeutic Platform ("Service"), you accept and agree to be bound by the terms and provision of this agreement.

2. Medical Disclaimer
This application is for informational purposes only and is not intended to replace professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.

3. Data Collection and Privacy
We collect health information you provide to deliver personalized dosage recommendations. All data is encrypted and stored securely. We do not share your personal health information with third parties without your explicit consent, except as required by law.

4. AI-Powered Recommendations
Our platform uses artificial intelligence to provide dosage recommendations. These recommendations are based on the information you provide and should not be considered as medical prescriptions. Always consult with your healthcare provider before making any changes to your medication regimen.

5. User Responsibilities
You are responsible for providing accurate and complete information. You must not use this service if you are under 13 years of age. You agree to use the service only for lawful purposes and in accordance with these terms.

6. Limitation of Liability
The service is provided "as is" without warranties of any kind. We shall not be liable for any damages arising from the use of this service, including but not limited to medical complications, adverse reactions, or treatment delays.

7. Changes to Terms
We reserve the right to modify these terms at any time. Continued use of the service after changes constitutes acceptance of the new terms.

8. Contact Information
For questions about these terms, please contact us at support@aptamer-therapeutic.com
                </Text>
              )}
              {modalContent === 'privacy' && (
                <Text style={styles.modalText}>
Privacy Policy

Last updated: December 2024

1. Introduction
Aptamer Therapeutic is committed to protecting your privacy. This Privacy Policy explains how we collect, use, store, and protect your personal and health information when you use our medical dosage app.

2. Information We Collect
We collect information you provide directly, such as your name, email, biological sex, age, weight, height, medical conditions, and medications. We may also collect usage data and device information for analytics and security.

3. Use of Information
We use your information to provide personalized dosage recommendations, improve our services, and communicate with you. We do not use your health data for marketing purposes.

4. Data Sharing and Disclosure
We do not share your personal or health information with third parties except:
- With your explicit consent
- As required by law or to comply with legal obligations
- To protect the rights, property, or safety of our users or the public

5. Data Security
We use industry-standard encryption and security measures to protect your data. Access to your information is restricted to authorized personnel only.

6. Data Retention
We retain your information only as long as necessary to provide our services or as required by law. You may request deletion of your data at any time.

7. Your Rights
You have the right to access, update, or delete your personal information. Contact us at support@aptamer-therapeutic.com for any privacy-related requests.

8. Children's Privacy
Our app is not intended for children under 13. We do not knowingly collect information from children under 13.

9. Changes to This Policy
We may update this Privacy Policy from time to time. We will notify you of any significant changes.

10. Contact Us
If you have questions about this Privacy Policy, contact us at support@aptamer-therapeutic.com
                </Text>
              )}
            </ScrollView>
          </View>
        </TouchableOpacity>
      </Modal>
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
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: theme.spacing[5],
    paddingVertical: theme.spacing[6],
    paddingBottom: theme.spacing[20],
  },
  section: {
    marginBottom: theme.spacing[8],
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing[4],
  },
  sectionTitle: {
    fontSize: theme.typography.fontSize.xl,
    fontWeight: '700',
    color: theme.colors.text.primary,
  },
  sectionDescription: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text.secondary,
    marginBottom: theme.spacing[4],
    lineHeight: 20,
  },
  profileCard: {
    backgroundColor: theme.colors.backgroundLight,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing[5],
    ...theme.shadows.sm,
  },
  profileInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing[2],
  },
  profileLabel: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: '600',
    color: theme.colors.text.primary,
  },
  editButton: {
    paddingHorizontal: theme.spacing[3],
    paddingVertical: theme.spacing[1],
  },
  editButtonText: {
    fontSize: theme.typography.fontSize.sm,
    fontWeight: '600',
    color: theme.colors.primary,
  },
  profileDescription: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text.secondary,
    marginBottom: theme.spacing[4],
    lineHeight: 18,
  },
  profileDetails: {
    gap: theme.spacing[4],
  },
  profileItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  profileItemLabel: {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.secondary,
    fontWeight: '500',
  },
  profileItemValue: {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.primary,
    fontWeight: '600',
  },
  verticalList: {
    marginTop: 4,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: theme.spacing[4],
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.gray[200],
  },
  settingIcon: {
    width: 20,
    height: 20,
    marginRight: theme.spacing[3],
    tintColor: theme.colors.text.secondary,
  },
  logoutIcon: {
    width: 20,
    height: 20,
    marginRight: theme.spacing[3],
    tintColor: theme.colors.primary,
  },
  deleteIcon: {
    width: 20,
    height: 20,
    marginRight: theme.spacing[3],
    tintColor: '#ef4444',
  },
  settingText: {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.primary,
    fontWeight: '500',
  },
  deleteText: {
    color: '#ef4444',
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
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  modalContent: {
    backgroundColor: '#6b6b6b',
    borderRadius: 32,
    padding: 22,
    maxWidth: 380,
    width: '90%',
    maxHeight: 480,
    minWidth: 0,
    alignItems: 'center',
  },
  modalTitle: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 15,
  },
  modalText: {
    color: '#ffffff',
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'left',
  },
});
