import React, { useState } from 'react';
import { SplashScreen } from '../screens/SplashScreen';
import { IntroScreen } from '../screens/IntroScreen';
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

export type Screen = 
  | 'splash'
  | 'terms'
  | 'intro'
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

  const navigateTo = (screen: Screen) => {
    setCurrentScreen(screen);
  };

  const updateFormData = (field: keyof FormData, value: string | string[]) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'splash':
        return <SplashScreen onComplete={() => navigateTo('terms')} />;
      
      case 'terms':
        return (
          <TermsScreen
            onAccept={() => navigateTo('intro')}
            onDecline={() => navigateTo('splash')}
          />
        );
      
      case 'intro':
        return (
          <IntroScreen
            onNext={() => navigateTo('name')}
            onLogin={() => navigateTo('dashboard')} // For now, skip to dashboard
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
            onBack={() => navigateTo('intro')}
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
            onNext={(mood) => {
              updateFormData('mood', mood);
              navigateTo('dashboard');
            }}
            onBack={() => navigateTo('symptoms')}
          />
        );
      
      case 'dashboard':
        return (
          <DashboardScreen
            userName={formData.firstName}
            onStartAssessment={() => navigateTo('daily_assessment')}
            onHistory={() => navigateTo('history')}
            onConnect={() => navigateTo('connect')}
            onProfile={() => navigateTo('profile')}
          />
        );

      case 'daily_assessment':
        return (
          <DailyAssessmentScreen
            userName={formData.firstName}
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
            userName={formData.firstName}
            userEmail={`${formData.firstName.toLowerCase()}@gmail.com`} // Mock email for now
            userSex={formData.biologicalSex}
            userAge={formData.birthYear}
            userWeight={`${formData.weight} ${formData.weightUnit}`}
            userHeight={`${formData.height} ${formData.heightUnit}`}
            onDosage={() => navigateTo('dashboard')}
            onHistory={() => navigateTo('history')}
            onConnect={() => navigateTo('connect')}
            onEditProfile={() => navigateTo('name')} // Go back to start of profile setup
            onLogout={() => navigateTo('intro')} // Go back to intro
          />
        );
      
      default:
        return <SplashScreen onComplete={() => navigateTo('terms')} />;
    }
  };

  return renderScreen();
};
