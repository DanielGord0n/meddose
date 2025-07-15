import React, { useState } from 'react';
import { SplashScreen } from '../screens/SplashScreen';
import { IntroScreen } from '../screens/IntroScreen';
import { NameScreen } from '../screens/NameScreen';
import { SexScreen } from '../screens/SexScreen';
import { AgeScreen } from '../screens/AgeScreen';
import { WeightScreen } from '../screens/WeightScreen';
import { HeightScreen } from '../screens/HeightScreen';
import { DashboardScreen } from '../screens/DashboardScreen';
import { HistoryScreen } from '../screens/HistoryScreen';
import { ConnectScreen } from '../screens/ConnectScreen';
import { 
  getDefaultBirthYear, 
  getDefaultWeight, 
  getDefaultHeight,
  getDefaultWeightUnit,
  getDefaultHeightUnit
} from '../../lib/smartDefaults';

export type Screen = 
  | 'splash'
  | 'intro'
  | 'name'
  | 'sex'
  | 'age'
  | 'weight'
  | 'height'
  | 'dashboard'
  | 'history'
  | 'connect';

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
    weight: getDefaultWeight(getDefaultWeightUnit()), // Default to average weight
    weightUnit: getDefaultWeightUnit(), // Default to kg
    height: getDefaultHeight(getDefaultHeightUnit()), // Default to average height  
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
        return <SplashScreen onComplete={() => navigateTo('intro')} />;
      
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
              navigateTo('dashboard');
            }}
            onBack={() => navigateTo('weight')}
          />
        );
      
      case 'dashboard':
        return (
          <DashboardScreen
            userName={formData.firstName}
            onStartAssessment={() => navigateTo('name')}
            onHistory={() => navigateTo('history')}
            onConnect={() => navigateTo('connect')}
          />
        );
      
      case 'history':
        return (
          <HistoryScreen
            onBack={() => navigateTo('dashboard')}
          />
        );
      
      case 'connect':
        return (
          <ConnectScreen
            onBack={() => navigateTo('dashboard')}
          />
        );
      
      default:
        return <SplashScreen onComplete={() => navigateTo('intro')} />;
    }
  };

  return renderScreen();
};
