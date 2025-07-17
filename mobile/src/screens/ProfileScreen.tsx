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

  // Debug logging
  console.log('ProfileScreen - userMedications:', userMedications);
  console.log('ProfileScreen - userMedicalConditions:', userMedicalConditions);

  const handleDeleteData = () => {
    Alert.alert(
      'Delete My Data',
      'Are you sure you want to delete all your data? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => console.log('Delete data') },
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

            <TouchableOpacity style={styles.settingItem} onPress={() => setShowSupportModal(true)}>
              <Image
                source={require('../../assets/images/chevron-left-2-2-1.png')}
                style={styles.settingIcon}
              />
              <Text style={styles.settingText}>Terms of conditions</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.settingItem} onPress={() => setShowSupportModal(true)}>
              <Image
                source={require('../../assets/images/chevron-left-2-2-1.png')}
                style={styles.settingIcon}
              />
              <Text style={styles.settingText}>Privacy policy</Text>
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
            <Text style={styles.modalTitle}>Support</Text>
            <Text style={styles.modalText}>
              For terms of service and privacy policy information, please visit our website 
              or contact our support team.
            </Text>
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
    borderRadius: 12,
    padding: 20,
    maxWidth: '90%',
    minWidth: '80%',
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
