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
import { SymptomsScreen } from '../screens/SymptomsScreen';
import { MoodScreen } from '../screens/MoodScreen';
import { TermsScreen } from '../screens/TermsScreen';
import { DailyAssessmentScreen } from '../screens/DailyAssessmentScreen';
import { DashboardScreen } from '../screens/DashboardScreen';
import { HistoryScreen } from '../screens/HistoryScreen';
import { ConnectScreen } from '../screens/ConnectScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { 
  getDefaultBirthYear, 
  getDefaultWeight, 
  getDefaultHeight,
  getDefaultWeightUnit,
  getDefaultHeightUnit
} from '../../lib/smartDefaults';
import { authAPI, User } from '../utils/auth';
import { storage } from '../utils/storage';
import { Alert } from 'react-native';

export type Screen = 
  | 'splash'
  | 'intro'
  | 'login'
  | 'signup'
  | 'terms'
  | 'name'
  | 'sex'
  | 'age'
  | 'weight'
  | 'height'
  | 'medical_conditions'
  | 'medications'
  | 'symptoms'
  | 'mood'
  | 'dashboard'
  | 'daily_assessment'
  | 'history'
  | 'connect'
  | 'profile';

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
  medication: string;
  symptoms: string[];
  mood: string;
  email: string;
  password: string;
}

export const AppNavigator: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>('splash');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  
  // Initialize form data with smart defaults
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    biologicalSex: '',
    birthYear: getDefaultBirthYear(), // Default to 25 years old
    weight: '', // Start with empty weight
    weightUnit: getDefaultWeightUnit(), // Default to kg
    height: '', // Start with empty height  
    heightUnit: getDefaultHeightUnit(), // Default to cm
    medicalConditions: [],
    medication: '',
    symptoms: [],
    mood: '',
    email: '',
    password: '',
  });

  // Check for existing authentication on app start
  useEffect(() => {
    checkAuthStatus();
  }, []);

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
          setCurrentScreen('dashboard');
          return;
        } else {
          // Clear invalid token
          await storage.clearAll();
        }
      }
    } catch (error) {
      console.error('Error checking auth status:', error);
    }
  };

  const navigateTo = (screen: Screen) => {
    setCurrentScreen(screen);
  };

  const updateFormData = (field: keyof FormData, value: string | string[]) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleLoginSuccess = async (authResponse: any) => {
    try {
      await storage.setToken(authResponse.token);
      await storage.setUserData(authResponse.user);
      setCurrentUser(authResponse.user);
      setIsAuthenticated(true);
      navigateTo('dashboard');
    } catch (error) {
      console.error('Error handling login success:', error);
      Alert.alert('Error', 'Something went wrong. Please try again.');
    }
  };

  const handleSignUpComplete = async () => {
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
        medication: formData.medication,
        symptoms: formData.symptoms,
        mood: formData.mood,
      };

      const authResponse = await authAPI.signUp(signUpData);
      await handleLoginSuccess(authResponse);
    } catch (error: any) {
      console.error('Sign up error:', error);
      Alert.alert('Sign Up Failed', error.message || 'Something went wrong. Please try again.');
    }
  };

  const handleLogout = async () => {
    try {
      await storage.clearAll();
      setCurrentUser(null);
      setIsAuthenticated(false);
      setCurrentScreen('splash');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'splash':
        return <SplashScreen onComplete={() => navigateTo('intro')} />;
      
      case 'intro':
        return (
          <IntroScreen
            onNext={() => navigateTo('signup')}
            onLogin={() => navigateTo('login')}
          />
        );

      case 'login':
        return (
          <LoginScreen
            onLoginSuccess={handleLoginSuccess}
            onBack={() => navigateTo('intro')}
            onSignUp={() => navigateTo('signup')}
          />
        );

      case 'signup':
        return (
          <SignUpScreen
            onSignUpSuccess={() => navigateTo('terms')}
            onBack={() => navigateTo('intro')}
            onLogin={() => navigateTo('login')}
            onUpdateFormData={(field, value) => updateFormData(field as keyof FormData, value)}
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
            onBack={() => navigateTo('terms')}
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
        return (
          <MedicationsScreen
            value={formData.medication}
            onNext={(medication) => {
              updateFormData('medication', medication);
              navigateTo('symptoms');
            }}
            onBack={() => navigateTo('medical_conditions')}
          />
        );

      case 'symptoms':
        return (
          <SymptomsScreen
            value={formData.symptoms}
            onNext={(symptoms) => {
              updateFormData('symptoms', symptoms);
              navigateTo('mood');
            }}
            onBack={() => navigateTo('medications')}
          />
        );

      case 'mood':
        return (
          <MoodScreen
            value={formData.mood}
            onNext={async (mood) => {
              updateFormData('mood', mood);
              await handleSignUpComplete();
            }}
            onBack={() => navigateTo('symptoms')}
          />
        );
      
      case 'dashboard':
        return (
          <DashboardScreen
            userName={currentUser?.firstName || formData.firstName}
            onStartAssessment={() => navigateTo('daily_assessment')}
            onHistory={() => navigateTo('history')}
            onConnect={() => navigateTo('connect')}
            onProfile={() => navigateTo('profile')}
          />
        );

      case 'daily_assessment':
        return (
          <DailyAssessmentScreen
            userName={currentUser?.firstName || formData.firstName}
            onComplete={(assessment) => {
              // Here you would typically save the assessment and calculate dosage
              // For now, just go back to dashboard
              navigateTo('dashboard');
            }}
            onBack={() => navigateTo('dashboard')}
          />
        );
      
      case 'history':
        return (
          <HistoryScreen
            onDosage={() => navigateTo('dashboard')}
            onConnect={() => navigateTo('connect')}
            onProfile={() => navigateTo('profile')}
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
        return (
          <ProfileScreen
            userName={currentUser?.firstName || formData.firstName}
            userEmail={currentUser?.email || formData.email}
            userSex={currentUser?.biologicalSex || formData.biologicalSex}
            userAge={currentUser?.birthYear || formData.birthYear}
            userWeight={`${currentUser?.weight || formData.weight} ${currentUser?.weightUnit || formData.weightUnit}`}
            userHeight={`${currentUser?.height || formData.height} ${currentUser?.heightUnit || formData.heightUnit}`}
            onDosage={() => navigateTo('dashboard')}
            onHistory={() => navigateTo('history')}
            onConnect={() => navigateTo('connect')}
            onEditProfile={() => navigateTo('name')} // Go back to start of profile setup
            onLogout={handleLogout}
          />
        );
      
      default:
        return <SplashScreen onComplete={() => navigateTo('terms')} />;
    }
  };

  return renderScreen();
};
