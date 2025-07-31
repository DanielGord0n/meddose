import React, { useState, useEffect } from 'react';
import { SplashScreen } from '../screens/SplashScreen';
import { IntroScreen } from '../screens/IntroScreen';
import { LoginScreen } from '../screens/LoginScreen';
import { SignUpScreen } from '../screens/SignUpScreen';
import { NameScreen } from '../screens/NameScreen';
import { SexScreen } from '../screens/SexScreen';
import { AgeScreen } from '../screens/AgeScreen';
import { WeightScreen } from '../screens/WeightScreen';
import { HeightScreen } from '../screens/HeightScreen';
import { MedicalConditionsScreen } from '../screens/MedicalConditionsScreen';
import { MedicationsScreen } from '../screens/MedicationsScreen';

import { TermsScreen } from '../screens/TermsScreen';
import { PrivacyPolicyScreen } from '../screens/PrivacyPolicyScreen';
import { DailyAssessmentFlow } from '../screens/DailyAssessmentFlow';
import { DashboardScreen } from '../screens/DashboardScreen';
import { HistoryScreen } from '../screens/HistoryScreen';
import { ConnectScreen } from '../screens/ConnectScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { getDefaultBirthYear, getDefaultWeightUnit, getDefaultHeightUnit } from '../../lib/smartDefaults';
import { authAPI, User } from '../utils/auth';
import { storage } from '../utils/storage';
import { Alert, Modal, TouchableOpacity, ScrollView, Text, View } from 'react-native';

import { ForgotPasswordScreen } from '../screens/ForgotPasswordScreen';
import { ResetPasswordScreen } from '../screens/ResetPasswordScreen';
import VerifySignupScreen from '../screens/VerifySignupScreen';

export type Screen = 
  | 'splash'
  | 'intro'
  | 'terms_screen'
  | 'privacy_policy'
  | 'login'
  | 'signup'
  | 'verify_signup'
  | 'terms'
  | 'name'
  | 'sex'
  | 'age'
  | 'weight'
  | 'height'
  | 'medical_conditions'
  | 'medications'
  | 'dashboard'
  | 'daily_assessment'
  | 'history'
  | 'connect'
  | 'profile'
  | 'forgot_password'
  | 'reset_password';

export interface FormData {
  firstName: string;
  lastName: string;
  biologicalSex: string;
  birthYear: string;
  weight: string;
  weightUnit: 'kg' | 'lbs';
  height: string;
  heightUnit: 'cm' | 'ft';
  medicalConditions: string[];
  medications: string[];
  email: string;
  password: string;
}

interface AssessmentHistory {
  id: string;
  date: string;
  time: string;
  medication: string;
  dosage: string;
  assessmentData: any;
  dosageResult: any; // Store the complete dosage result with AI analysis
}

export const AppNavigator: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>('splash');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [resetEmail, setResetEmail] = useState<string>('');
  const [showModal, setShowModal] = useState<null | 'terms' | 'privacy'>(null);
  
  // Initialize form data with smart defaults
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    biologicalSex: '',
    birthYear: String(getDefaultBirthYear()), // Default to 25 years old, ensure string
    weight: '', // Start with empty weight
    weightUnit: getDefaultWeightUnit() as 'kg' | 'lbs', // Default to kg
    height: '', // Start with empty height  
    heightUnit: getDefaultHeightUnit() as 'cm' | 'ft', // Default to cm
    medicalConditions: [],
    medications: [],
    email: '',
    password: '',
  });

  // Assessment history state
  const [assessmentHistory, setAssessmentHistory] = useState<AssessmentHistory[]>([]);

  // Fetch assessment history from backend
  const fetchHistory = async () => {
    try {
      const token = await storage.getToken();
      const res = await fetch('http://localhost:3001/api/history', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      if (res.ok) {
        const data = await res.json();
        setAssessmentHistory(data.history.map((h: any) => ({ ...h, id: h._id })));
      }
    } catch (err) {
      console.error('Failed to fetch assessment history:', err);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  // Fetch history after login or signup/verification
  useEffect(() => {
    if (isAuthenticated) {
      fetchHistory();
    }
  }, [isAuthenticated]);

  // Selected assessment for viewing from history
  const [selectedHistoryAssessment, setSelectedHistoryAssessment] = useState<AssessmentHistory | null>(null);

  // Helper function to calculate user stats
  const getUserStats = () => {
    const today = new Date();
    const uniqueDates = new Set(assessmentHistory.map(item => item.date));
    const daysTracked = uniqueDates.size;
    
    const lastAssessment = assessmentHistory.length > 0 
      ? assessmentHistory[0] // Assuming array is sorted by date desc
      : null;
      
    return {
      daysTracked,
      lastDose: lastAssessment ? {
        amount: lastAssessment.dosage,
        medication: lastAssessment.medication,
        date: lastAssessment.date,
      } : undefined,
    };
  };

  

  // Remove immediate auth check; handle after splash
  // useEffect(() => {
  //   checkAuthStatus();
  // }, []);
  
  // Helper: Check if user has completed signup info
  const isSignupComplete = () =>
  !!formData.email &&
  !!formData.firstName &&
  !!formData.biologicalSex &&
  !!formData.birthYear &&
  !!formData.weight &&
  !!formData.weightUnit &&
  !!formData.height &&
  !!formData.heightUnit;
  
  const checkAuthStatus = async () => {
  try {
  const token = await storage.getToken();
  const userData = await storage.getUserData();
  
  if (token && userData) {
    // Verify token is still valid
    const { valid, user } = await authAPI.verifyToken(token);
    if (valid && user) {
      setCurrentUser(user);
      setIsAuthenticated(true);
      // Populate formData with user data to pass isSignupComplete()
      setFormData(prev => ({
        ...prev,
        firstName: user.firstName,
        lastName: user.lastName || '',
        biologicalSex: user.biologicalSex,
        birthYear: user.birthYear,
        weight: user.weight,
        weightUnit: user.weightUnit,
        height: user.height,
        heightUnit: user.heightUnit,
        medicalConditions: user.medicalConditions,
        medications: user.medications,
        email: user.email,
      }));
      setCurrentScreen('dashboard');
      return;
    } else {
      // Clear invalid token
      await storage.clearAll();
      setCurrentScreen('login');
    }
  } else {
    setCurrentScreen('login');
  }
  } catch (error) {
    console.error('Error checking auth status:', error);
    setCurrentScreen('login');
  }
  };

  // Helper to reset form data to defaults
  const resetFormData = () => {
    setFormData({
      firstName: '',
      lastName: '',
      biologicalSex: '',
      birthYear: String(getDefaultBirthYear()),
      weight: '',
      weightUnit: getDefaultWeightUnit() as 'kg' | 'lbs',
      height: '',
      heightUnit: getDefaultHeightUnit() as 'cm' | 'ft',
      medicalConditions: [],
      medications: [],
      email: '',
      password: '',
    });
  };

  const navigateTo = (screen: Screen) => {
    // Reset form data when starting intro or signup
    if (screen === 'intro' || screen === 'signup') {
      resetFormData();
    }
    setCurrentScreen(screen);
  };

  const updateFormData = (field: keyof FormData, value: string | string[]) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleLoginSuccess = async (authResponse: any) => {
    try {
      console.log('handleLoginSuccess called with:', authResponse);
      // Clear previous user data before setting new user
      clearUserData();
      await storage.setToken(authResponse.token);
      await storage.setUserData(authResponse.user);
      setCurrentUser(authResponse.user);
      setIsAuthenticated(true);
      // Populate formData with user data to pass isSignupComplete()
      setFormData(prev => ({
        ...prev,
        firstName: authResponse.user.firstName,
        lastName: authResponse.user.lastName || '',
        biologicalSex: authResponse.user.biologicalSex,
        birthYear: authResponse.user.birthYear,
        weight: authResponse.user.weight,
        weightUnit: authResponse.user.weightUnit,
        height: authResponse.user.height,
        heightUnit: authResponse.user.heightUnit,
        medicalConditions: authResponse.user.medicalConditions,
        medications: authResponse.user.medications,
        email: authResponse.user.email,
      }));
      setFormData(prev => ({
        ...prev,
        firstName: authResponse.user.firstName || '',
        lastName: authResponse.user.lastName || '',
        biologicalSex: authResponse.user.biologicalSex || '',
        birthYear: authResponse.user.birthYear || '',
        weight: authResponse.user.weight || '',
        weightUnit: (authResponse.user.weightUnit === 'kg' || authResponse.user.weightUnit === 'lbs') ? authResponse.user.weightUnit : 'kg',
        height: authResponse.user.height || '',
        heightUnit: (authResponse.user.heightUnit === 'cm' || authResponse.user.heightUnit === 'ft') ? authResponse.user.heightUnit : 'cm',
        medicalConditions: authResponse.user.medicalConditions || [],
        medications: authResponse.user.medications || [],
        email: authResponse.user.email || '',
        password: '', // Don't store password
      }));
      // Check if user profile is complete
      const requiredFields = [
        'firstName', 'lastName', 'biologicalSex', 'birthYear', 'weight', 'weightUnit', 'height', 'heightUnit'
      ];
      const isProfileComplete = requiredFields.every(
        (field) => authResponse.user[field] && String(authResponse.user[field]).trim() !== ''
      );
      if (isProfileComplete) {
        console.log('Login success, navigating to dashboard');
        navigateTo('dashboard');
      } else {
        console.log('Login success, but profile incomplete. Navigating to profile completion.');
        navigateTo('profile');
      }
    } catch (error) {
      console.error('Error handling login success:', error);
      Alert.alert('Error', 'Something went wrong. Please try again.');
    }
  };

  const handleSignUpComplete = async () => {
    // Validate required fields before attempting signup
    if (!formData.email || !formData.password || !formData.firstName || !formData.biologicalSex || !formData.birthYear || !formData.weight || !formData.weightUnit || !formData.height || !formData.heightUnit) {
      Alert.alert('Missing Information', 'Please complete all required fields in the signup flow.');
      return;
    }
    try {
      // Create account with all collected data
      const signUpData = {
        email: formData.email,
        password: formData.password,
        firstName: formData.firstName,
        lastName: formData.lastName,
        biologicalSex: formData.biologicalSex,
        birthYear: formData.birthYear,
        weight: formData.weight,
        weightUnit: formData.weightUnit,
        height: formData.height,
        heightUnit: formData.heightUnit,
        medicalConditions: formData.medicalConditions,
        medications: formData.medications,
      };
      const authResponse = await authAPI.signUp(signUpData);
      // Instead of logging in, go to verify page
      navigateTo('verify_signup');
    } catch (error: any) {
    console.error('Sign up error:', error);
    if (error instanceof Error) {
    Alert.alert('Sign Up Failed', error.message || 'Something went wrong. Please try again.');
    } else {
    Alert.alert('Sign Up Failed', 'Something went wrong. Please try again.');
    }
    }
  };

  const handleProfileUpdate = async () => {
    console.log('AppNavigator: handleProfileUpdate started');
    try {
      const token = await storage.getToken();
      if (!token) {
        Alert.alert('Error', 'Authentication token not found. Please log in again.');
        return;
      }

      const updateData = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        biologicalSex: formData.biologicalSex,
        birthYear: formData.birthYear,
        weight: formData.weight,
        weightUnit: formData.weightUnit,
        height: formData.height,
        heightUnit: formData.heightUnit,
        medicalConditions: formData.medicalConditions,
        medications: formData.medications,
      };

      console.log('AppNavigator: updateData:', updateData);
      const response = await authAPI.updateProfile(token, updateData);
      
      // Update local storage and state
      await storage.setUserData(response.user);
      setCurrentUser(response.user);
      setIsEditMode(false);
      
      Alert.alert('Success', 'Profile updated successfully!');
      navigateTo('dashboard');
    } catch (error: any) {
      console.error('Profile update error:', error);
      if (error instanceof Error) {
        Alert.alert('Update Failed', error.message || 'Something went wrong. Please try again.');
      } else {
        Alert.alert('Update Failed', 'Something went wrong. Please try again.');
      }
    }
  };

  // Clear user-specific data when switching accounts
  const clearUserData = () => {
    // Clear assessment history
    setAssessmentHistory([]);
    
    // Clear selected historical assessment
    setSelectedHistoryAssessment(null);
    
    // Reset form data to completely empty defaults to prevent auto-fill
    setFormData({
      firstName: '',
      lastName: '',
      biologicalSex: '',
      birthYear: String(getDefaultBirthYear()),
      weight: '',
      weightUnit: getDefaultWeightUnit() as 'kg' | 'lbs',
      height: '',
      heightUnit: getDefaultHeightUnit() as 'cm' | 'ft',
      medicalConditions: [],
      medications: [],
      email: '',
      password: '',
    });
    
    // Force clear any cached form state
    setIsEditMode(false);
    setCurrentUser(null);
    setIsAuthenticated(false);
  };

  const handleLogout = async () => {
    try {
      await storage.clearAll();
      setCurrentUser(null);
      setIsAuthenticated(false);
      resetFormData();
      setCurrentScreen('splash');
      
      // Clear all user-specific data
      clearUserData();
      
    } catch (error) {
      if (error instanceof Error) {
        console.error('Logout error:', error.message);
      } else {
        console.error('Logout error:', error);
      }
    }
  };

  // Ensure clean state on app start
  useEffect(() => {
    const initializeApp = async () => {
      try {
        const token = await storage.getToken();
        if (!token) {
          // No token means fresh start - ensure clean state
          clearUserData();
        }
      } catch (error) {
        console.error('Error checking app state:', error);
        // On error, ensure clean state
        clearUserData();
      }
    };
    
    initializeApp();
  }, []);

  const renderScreen = () => {
    switch (currentScreen) {
      case 'splash':
        return <SplashScreen onComplete={() => navigateTo('intro')} />;
      
      case 'intro':
        return (
          <IntroScreen
            onNext={() => navigateTo('terms_screen')}
            onLogin={() => navigateTo('login')}
          />
        );
      case 'terms_screen':
        return (
          <TermsScreen
            onAccept={() => navigateTo('signup')}
            onDecline={() => navigateTo('intro')}
          />
        );
      case 'privacy_policy':
        return (
          <PrivacyPolicyScreen 
            onAccept={() => navigateTo('signup')}
            onDecline={() => navigateTo('intro')}
          />
        );

      case 'login':
        return (
          <LoginScreen
            onLoginSuccess={handleLoginSuccess}
            onBack={() => navigateTo('intro')}
            onSignUp={() => navigateTo('signup')}
            onForgotPassword={() => navigateTo('forgot_password')}
          />
        );

      case 'signup':
        return (
          <>
            <SignUpScreen
              onSignUpSuccess={() => navigateTo('verify_signup')}
              onBack={() => navigateTo('intro')}
              onLogin={() => navigateTo('login')}
              onUpdateFormData={(field, value) => updateFormData(field as keyof FormData, value)}
              onShowTerms={() => setShowModal('terms')}
              onShowPrivacy={() => setShowModal('privacy')}
            />
            <Modal
              visible={showModal !== null}
              transparent={true}
              animationType="fade"
              onRequestClose={() => setShowModal(null)}
            >
              <TouchableOpacity
                style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center', padding: 20 }}
                onPress={() => setShowModal(null)}
                activeOpacity={1}
              >
                <View style={{ backgroundColor: '#fff', borderRadius: 12, padding: 20, maxWidth: '90%', minWidth: '80%' }}>
                  <Text style={{ fontWeight: 'bold', fontSize: 18, marginBottom: 10, color: '#2d3748', textAlign: 'center' }}>
                    {showModal === 'terms' ? 'Terms of Service' : 'Privacy Policy'}
                  </Text>
                  <ScrollView style={{ maxHeight: 400 }}>
                    {showModal === 'terms' && (
                      <Text style={{ color: '#222', fontSize: 15, lineHeight: 22 }}>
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
                    {showModal === 'privacy' && (
                      <Text style={{ color: '#222', fontSize: 15, lineHeight: 22 }}>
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
          </>
        );
      
      case 'verify_signup':
        return (
          <VerifySignupScreen
            route={{ params: { email: formData.email } }}
            onBack={() => navigateTo('signup')}
            onSuccess={async () => {
              // Log the user in after verification
              try {
                const loginRes = await authAPI.login({
                  email: formData.email,
                  password: formData.password,
                });
                
                // Clear previous user data before setting new user
                clearUserData();
                
                await storage.setToken(loginRes.token);
                await storage.setUserData(loginRes.user);
                setCurrentUser(loginRes.user);
                setIsAuthenticated(true);
                // Populate formData with user data to pass isSignupComplete()
                setFormData(prev => ({
                  ...prev,
                  firstName: loginRes.user.firstName,
                  lastName: loginRes.user.lastName || '',
                  biologicalSex: loginRes.user.biologicalSex,
                  birthYear: loginRes.user.birthYear,
                  weight: loginRes.user.weight,
                  weightUnit: loginRes.user.weightUnit,
                  height: loginRes.user.height,
                  heightUnit: loginRes.user.heightUnit,
                  medicalConditions: loginRes.user.medicalConditions,
                  medications: loginRes.user.medications,
                  email: loginRes.user.email,
                }));
                navigateTo('name');
              } catch (err) {
                if (err instanceof Error) {
                  Alert.alert('Login after verification failed', err.message || 'Please try again.');
                } else {
                  Alert.alert('Login after verification failed', 'Please try again.');
                }
                navigateTo('login');
              }
            }}
          />
        );
      case 'terms':
        return (
          <TermsScreen
            onAccept={() => navigateTo('name')}
            onDecline={() => navigateTo('signup')}
          />
        );
      
      case 'name':
        return (
          <NameScreen
            value={formData.firstName}
            onNext={(value) => {
              updateFormData('firstName', value);
              navigateTo('sex');
            }}
            onBack={() => {
              if (isEditMode) {
                setIsEditMode(false);
                navigateTo('profile');
              } else {
                navigateTo('terms');
              }
            }}
          />
        );
      
      case 'sex':
        return (
          <SexScreen
            value={formData.biologicalSex}
            onNext={(value) => {
              updateFormData('biologicalSex', value);
              navigateTo('age');
            }}
            onBack={() => navigateTo('name')}
          />
        );
      
      case 'age':
        return (
          <AgeScreen
            value={formData.birthYear}
            onNext={(value) => {
              updateFormData('birthYear', value);
              navigateTo('weight');
            }}
            onBack={() => navigateTo('sex')}
          />
        );
      
      case 'weight':
        return (
          <WeightScreen
            weight={formData.weight}
            unit={formData.weightUnit}
            onNext={(weight, unit) => {
              updateFormData('weight', weight);
              updateFormData('weightUnit', unit);
              navigateTo('height');
            }}
            onBack={() => navigateTo('age')}
          />
        );
      
      case 'height':
        return (
          <HeightScreen
            height={formData.height}
            unit={formData.heightUnit}
            onNext={(height, unit) => {
              updateFormData('height', height);
              updateFormData('heightUnit', unit);
              navigateTo('medical_conditions');
            }}
            onBack={() => navigateTo('weight')}
          />
        );

      case 'medical_conditions':
        return (
          <MedicalConditionsScreen
            value={formData.medicalConditions}
            onNext={(conditions) => {
              updateFormData('medicalConditions', conditions);
              navigateTo('medications');
            }}
            onBack={() => navigateTo('height')}
          />
        );

      case 'medications':
        if (!isSignupComplete()) {
          return <SignUpScreen
            onSignUpSuccess={() => navigateTo('terms')}
            onBack={() => navigateTo('intro')}
            onLogin={() => navigateTo('login')}
            onUpdateFormData={(field, value) => updateFormData(field as keyof FormData, value)}
          />;
        }
        return (
        <MedicationsScreen
          value={formData.medications}
          onNext={async (medications) => {
            updateFormData('medications', medications);
            if (isEditMode) {
              await handleProfileUpdate();
              // handleProfileUpdate already navigates to dashboard
            } else {
              // Instead of calling signup again, update the user profile
              try {
                const token = await storage.getToken();
                if (!token) {
                  Alert.alert('Error', 'No token found. Please log in again.');
                  navigateTo('login');
                  return;
                }
                const updateData = {
                  firstName: formData.firstName,
                  lastName: formData.lastName,
                  biologicalSex: formData.biologicalSex,
                  birthYear: formData.birthYear,
                  weight: formData.weight,
                  weightUnit: formData.weightUnit,
                  height: formData.height,
                  heightUnit: formData.heightUnit,
                  medicalConditions: formData.medicalConditions,
                  medications,
                };
                const response = await authAPI.updateProfile(token, updateData);
                await storage.setUserData(response.user);
                setCurrentUser(response.user);
                navigateTo('dashboard');
              } catch (error) {
                if (error instanceof Error) {
                  Alert.alert('Profile update failed', error.message || 'Please try again.');
                } else {
                  Alert.alert('Profile update failed', 'Please try again.');
                }
              }
            }
          }}
          onBack={() => navigateTo('medical_conditions')}
        />
          
        );
      
      case 'dashboard':
        if (!isSignupComplete()) {
          return <SignUpScreen
            onSignUpSuccess={() => navigateTo('terms')}
            onBack={() => navigateTo('intro')}
            onLogin={() => navigateTo('login')}
            onUpdateFormData={(field, value) => updateFormData(field as keyof FormData, value)}
          />;
        }
        return (
          <DashboardScreen
            userName={currentUser?.firstName || formData.firstName}
            userStats={getUserStats()}
            onStartAssessment={() => navigateTo('daily_assessment')}
            onHistory={() => navigateTo('history')}
            onConnect={() => navigateTo('connect')}
            onProfile={() => navigateTo('profile')}
          />
        );

      case 'daily_assessment':
        return (
          <DailyAssessmentFlow
            userName={currentUser?.firstName || formData.firstName}
            userProfile={{
              ...currentUser,
              ...formData
            }}
            historicalAssessment={selectedHistoryAssessment ? {
              assessmentData: selectedHistoryAssessment.assessmentData,
              dosageResult: selectedHistoryAssessment.dosageResult
            } : undefined}
            onComplete={async (results: any) => {
              console.log('AppNavigator onComplete called with results:', results);
              // Clear selected historical assessment
              setSelectedHistoryAssessment(null);
              // Save the assessment results to history (only for new assessments)
              if (!selectedHistoryAssessment) {
                
                // Save to backend
                try {
                  const token = await storage.getToken();
                  console.log('Saving assessment: token =', token);
                  const response = await fetch('http://localhost:3001/api/history', {
                    method: 'POST',
                    headers: {
                      'Content-Type': 'application/json',
                      'Authorization': `Bearer ${token}`,
                    },
                    body: JSON.stringify({
                      date: new Date().toISOString().split('T')[0],
                      time: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true }),
                      medication: results.assessmentData.selectedMedication || 'Unknown',
                      dosage: results?.recommendedDose || 'N/A',
                      assessmentData: results.assessmentData,
                      dosageResult: results,
                    }),
                  });
                  if (!response.ok) {
                    const errorText = await response.text();
                    console.error('Failed to save assessment history. Status:', response.status, 'Response:', errorText);
                    alert('Failed to save assessment history: ' + errorText);
                  } else {
                    console.log('Assessment history saved successfully.');
                  }
                  // Fetch updated history after saving
                  await fetchHistory();
                } catch (err) {
                  console.error('Failed to save assessment history to backend:', err);
                  alert('Network or server error while saving assessment history: ' + err);
                }
              }
              // Do NOT navigate away; let DailyAssessmentFlow show the results page
            }}
            onBack={() => {
              // Clear selected historical assessment when going back
              setSelectedHistoryAssessment(null);
              navigateTo('dashboard');
            }}
          />
        );
      
      case 'history':
        return (
          <HistoryScreen
            historyData={assessmentHistory}
            onDosage={() => navigateTo('dashboard')}
            onConnect={() => navigateTo('connect')}
            onProfile={() => navigateTo('profile')}
            onHistoryItemPress={(item) => {
              // Set the selected assessment and navigate to daily assessment to show results
              setSelectedHistoryAssessment(item);
              navigateTo('daily_assessment');
            }}
          />
        );
      
      case 'connect':
        return (
          <ConnectScreen
            onDosage={() => navigateTo('dashboard')}
            onHistory={() => navigateTo('history')}
            onProfile={() => navigateTo('profile')}
          />
        );
      
      case 'profile':
        if (!isSignupComplete()) {
          return <SignUpScreen
            onSignUpSuccess={() => navigateTo('terms')}
            onBack={() => navigateTo('intro')}
            onLogin={() => navigateTo('login')}
            onUpdateFormData={(field, value) => updateFormData(field as keyof FormData, value)}
          />;
        }
        return (
          <ProfileScreen
            userName={currentUser?.firstName || formData.firstName}
            userEmail={currentUser?.email || formData.email}
            userSex={currentUser?.biologicalSex || formData.biologicalSex}
            userAge={currentUser?.birthYear || formData.birthYear}
            userWeight={`${currentUser?.weight || formData.weight} ${currentUser?.weightUnit || formData.weightUnit}`}
            userHeight={`${currentUser?.height || formData.height} ${currentUser?.heightUnit || formData.heightUnit}`}
            userMedicalConditions={currentUser?.medicalConditions || formData.medicalConditions}
            userMedications={currentUser?.medications || formData.medications}
            onDosage={() => navigateTo('dashboard')}
            onHistory={() => navigateTo('history')}
            onConnect={() => navigateTo('connect')}
            onEditProfile={() => {
              // Set edit mode and populate form with current user data
              setIsEditMode(true);
              if (currentUser) {
                setFormData({
                  firstName: currentUser.firstName,
                  lastName: currentUser.lastName || '',
                  biologicalSex: currentUser.biologicalSex,
                  birthYear: currentUser.birthYear,
                  weight: currentUser.weight,
                  weightUnit: currentUser.weightUnit,
                  height: currentUser.height,
                  heightUnit: currentUser.heightUnit,
                  medicalConditions: currentUser.medicalConditions,
                  medications: currentUser.medications,
                  email: currentUser.email,
                  password: '', // Don't pre-fill password
                });
              }
              navigateTo('name');
            }}
            onLogout={handleLogout}
          />
        );
      
      case 'forgot_password':
        return (
          <ForgotPasswordScreen
            onCodeSent={(email) => {
              setResetEmail(email);
              navigateTo('reset_password');
            }}
            onBack={() => navigateTo('login')}
          />
        );
      case 'reset_password':
        return (
          <ResetPasswordScreen
            email={resetEmail}
            onSuccess={() => navigateTo('login')}
            onBack={() => navigateTo('forgot_password')}
          />
        );
      default:
        return <SplashScreen onComplete={() => navigateTo('terms')} />;
    }
  };

  return renderScreen();
};
