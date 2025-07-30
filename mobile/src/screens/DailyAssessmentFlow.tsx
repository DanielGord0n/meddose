import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  Animated,
  Image,
  Alert,
} from 'react-native';
import { theme } from '../styles/theme';
import { isOverTheCounterMedication } from '../../lib/medications';
import { MedicationsScreen } from './MedicationsScreen';
import { MoodScreen } from './MoodScreen';
import { SymptomsScreen } from './SymptomsScreen';
import {
  MedicationSelectionStep,
  RecentMedicationStep,
  EatingStep,
  ActivityStep,
  SleepStep,
  LoadingStep,
  ResultsStep,
} from './dailyAssessment';
import { ValidPrescriptionStep } from './dailyAssessment/ValidPrescriptionStep';
import { PrescribedDosageStep } from './dailyAssessment/PrescribedDosageStep';
import { PreviouslyTakenStep } from './dailyAssessment/PreviouslyTakenStep';
import { SideEffectsStep } from './dailyAssessment/SideEffectsStep';
import { AdditionalInfoStep } from './dailyAssessment/AdditionalInfoStep';

interface DailyAssessmentFlowProps {
  userName: string;
  userProfile: any;
  onComplete: (results: any) => void;
  onBack: () => void;
  historicalAssessment?: {
    assessmentData: any;
    dosageResult: any;
  };
}

interface AssessmentData {
  selectedMedication: string;
  hasValidPrescription: string;
  prescribedDosage: string;
  previouslyTakenMedication: string;
  previousMedicationName: string;
  sideEffectsExperienced: string;
  sideEffectsDetails: string;
  mood: string;
  recentMedication: string;
  medications: string[];
  lastEating: string;
  activityLevel: string;
  sleepQuality: string;
  symptoms: string[];
  additionalInformation: string;
}

export const DailyAssessmentFlow: React.FC<DailyAssessmentFlowProps> = ({
  userName,
  userProfile,
  onComplete,
  onBack,
  historicalAssessment,
}) => {
  // Helper function to get steps based on medication type
  const getStepsForMedication = (medicationName: string) => {
    const baseSteps = ['medicationSelection'];
    
    if (medicationName && !isOverTheCounterMedication(medicationName)) {
      // Prescription medication - include prescription-related steps
      baseSteps.push('validPrescription', 'prescribedDosage');
    }
    
    // Common steps for all medications
    baseSteps.push(
      'previouslyTaken',
      'sideEffects',
      'mood', 
      'recentMedication',
      'medications', // Always included, but conditionally rendered
      'eating',
      'activity',
      'sleep',
      'symptoms',
      'additionalInfo',
      'loading',
      'results'
    );
    
    return baseSteps;
  };

  const [steps, setSteps] = useState([
    'medicationSelection',
    'validPrescription',
    'prescribedDosage',
    'previouslyTaken',
    'sideEffects',
    'mood', 
    'recentMedication',
    'medications', // Always included, but conditionally rendered
    'eating',
    'activity',
    'sleep',
    'symptoms',
    'additionalInfo',
    'loading',
    'results'
  ]);

  // If viewing historical assessment, start directly at results
  const [currentStep, setCurrentStep] = useState(historicalAssessment ? steps.length - 1 : 0);
  const [assessmentData, setAssessmentData] = useState<AssessmentData>({
    selectedMedication: '',
    hasValidPrescription: '',
    prescribedDosage: '',
    previouslyTakenMedication: '',
    previousMedicationName: '',
    sideEffectsExperienced: '',
    sideEffectsDetails: '',
    mood: '',
    recentMedication: '',
    medications: [],
    lastEating: '',
    activityLevel: '',
    sleepQuality: '',
    symptoms: [],
    additionalInformation: '',
  });

  // Update steps when medication changes
  useEffect(() => {
    if (assessmentData.selectedMedication) {
      const newSteps = getStepsForMedication(assessmentData.selectedMedication);
      setSteps(newSteps);
      
      // If current step is no longer valid (e.g., OTC medication skipping prescription steps)
      const currentStepName = steps[currentStep];
      if (!newSteps.includes(currentStepName)) {
        // Find the next valid step
        const currentStepInNewFlow = newSteps.findIndex(step => 
          newSteps.indexOf(step) > newSteps.indexOf('medicationSelection')
        );
        if (currentStepInNewFlow !== -1) {
          setCurrentStep(Math.max(1, currentStepInNewFlow)); // At least step 1 (after medication selection)
        }
      }
    }
  }, [assessmentData.selectedMedication]);
  const [dosageResult, setDosageResult] = useState<any>(
    historicalAssessment?.dosageResult || null
  );
  const [isLoading, setIsLoading] = useState(false);

  // Handle step adjustments when conditions change
  useEffect(() => {
    const currentStepName = steps[currentStep];
    
    // If we're on prescribed dosage step but user said "no" to valid prescription, skip to previously taken
    // (Note: OTC medications will have hasValidPrescription = 'otc' so they won't skip)
    if (currentStepName === 'prescribedDosage' && assessmentData.hasValidPrescription === 'no') {
      const nextStepIndex = steps.indexOf('previouslyTaken');
      setCurrentStep(nextStepIndex);
    }
    
    // If we're on medications step but user said "no" to recent medications, skip to eating
    if (currentStepName === 'medications' && assessmentData.recentMedication === 'no') {
      const eatingStepIndex = steps.indexOf('eating');
      setCurrentStep(eatingStepIndex);
    }
  }, [currentStep, assessmentData.recentMedication, assessmentData.hasValidPrescription]);

  const updateAssessmentData = (key: keyof AssessmentData, value: any) => {
    setAssessmentData(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleRecentMedicationNext = (answer: string) => {
    updateAssessmentData('recentMedication', answer);
    
    if (answer === 'no') {
      // Skip medications step, go directly to eating
      const eatingStepIndex = steps.indexOf('eating');
      setCurrentStep(eatingStepIndex);
    } else {
      // Continue to medications step
      setCurrentStep(currentStep + 1);
    }
  };

  const handleNext = async () => {
    // Handle reaching the end (before loading)
    if (currentStep === steps.length - 3) { // Before loading step
      setCurrentStep(currentStep + 1); // Go to loading
      setIsLoading(true);
      try {
        const result = await calculateDosageWithGemini(assessmentData, userProfile);
        
        // Ensure the result has a current date
        const resultWithDate = {
          ...result,
          date: result.date || new Date().toISOString().split('T')[0],
        };
        setDosageResult(resultWithDate);
        setCurrentStep(currentStep + 2); // Go to results
      } catch (error) {
        console.error('Error calculating dosage:', error);
        Alert.alert('Error', 'Failed to calculate dosage. Please try again.');
        setCurrentStep(currentStep - 1); // Go back
      } finally {
        setIsLoading(false);
      }
    } else if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    const currentStepName = steps[currentStep];
    
    // Special handling when going back from eating step if medications was skipped
    if (currentStepName === 'eating' && assessmentData.recentMedication === 'no') {
      // Go back to recentMedication step, skipping medications
      const recentMedStepIndex = steps.indexOf('recentMedication');
      setCurrentStep(recentMedStepIndex);
      return;
    }
    
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    } else {
      onBack();
    }
  };
//change the API URL to match your backend
  const calculateDosageWithGemini = async (data: AssessmentData, profile: any) => {
    try {
      console.log('Making API call to calculate dosage...');
      console.log('API URL:', 'http://localhost:3001/api/calculate-dosage');
      
      const response = await fetch('http://localhost:3001/api/calculate-dosage', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          assessmentData: data,
          userProfile: profile,
        }),
      });

      console.log('Response status:', response.status);
      console.log('Response ok:', response.ok);

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Backend error details:', {
          status: response.status,
          statusText: response.statusText,
          errorText: errorText
        });
        
        if (response.status === 500) {
          throw new Error(`Server error: ${errorText}`);
        } else if (response.status === 400) {
          throw new Error(`Invalid request: ${errorText}`);
        } else {
          throw new Error(`Server responded with status ${response.status}: ${errorText}`);
        }
      }

      const result = await response.json();
      console.log('Successfully received dosage calculation');
      return result;
      
    } catch (error: any) {
      console.error('Detailed error information:', {
        name: error.name,
        message: error.message,
        stack: error.stack
      });
      
      if (error.message.includes('Network request failed') || error.message.includes('fetch')) {
        throw new Error('Unable to connect to server. Please ensure the backend is running on localhost:3001');
      } else if (error.message.includes('JSON')) {
        throw new Error('Server returned invalid response format');
      } else if (error.message.includes('Server error')) {
        throw new Error(`AI service error: ${error.message}`);
      }
      throw error;
    }
  };

  const renderStep = () => {
    const stepName = steps[currentStep];
    
    // Calculate step numbers dynamically based on skipped steps
    let displayStepNumber = currentStep + 1;
    let totalDisplaySteps = steps.length - 2; // Exclude loading and results
    
    // If OTC medication, subtract prescription steps from display
    if (assessmentData.selectedMedication && isOverTheCounterMedication(assessmentData.selectedMedication)) {
      totalDisplaySteps = totalDisplaySteps - 2; // Remove validPrescription and prescribedDosage steps
      // Adjust current step number if we're past where prescription steps would have been
      if (currentStep >= steps.indexOf('previouslyTaken')) {
        displayStepNumber = displayStepNumber - 2; // Account for skipped prescription steps
      }
    }
    
    // If user said "no" to recent medications, adjust step numbers
    if (assessmentData.recentMedication === 'no') {
      totalDisplaySteps = totalDisplaySteps - 1; // Remove medications from total
      if (currentStep > steps.indexOf('recentMedication')) {
        displayStepNumber = displayStepNumber - 1; // Adjust for skipped medications step
      }
    }

    switch (stepName) {
      case 'medicationSelection':
        return (
          <MedicationSelectionStep
            selectedValue={assessmentData.selectedMedication}
            onNext={(medication: string) => {
              updateAssessmentData('selectedMedication', medication);
              
              // Check if this is an OTC medication
              if (isOverTheCounterMedication(medication)) {
                // For OTC medications, update steps to skip prescription-related steps
                const newSteps = getStepsForMedication(medication);
                setSteps(newSteps);
                
                // Set hasValidPrescription to 'otc' for OTC medications
                setAssessmentData(prev => ({
                  ...prev,
                  selectedMedication: medication,
                  hasValidPrescription: 'otc'
                }));
                
                // Move to the first non-prescription step (previouslyTaken)
                const nextStepIndex = newSteps.indexOf('previouslyTaken');
                setCurrentStep(nextStepIndex);
              } else {
                // For prescription medications, proceed normally
                handleNext();
              }
            }}
            onBack={handleBack}
            stepNumber={displayStepNumber}
            totalSteps={totalDisplaySteps}
          />
        );
      case 'validPrescription':
        return (
          <ValidPrescriptionStep
            selectedMedication={assessmentData.selectedMedication}
            selectedValue={assessmentData.hasValidPrescription}
            onNext={(value: string) => {
              updateAssessmentData('hasValidPrescription', value);
              handleNext();
            }}
            onBack={handleBack}
          />
        );
      case 'prescribedDosage':
        // Skip if user doesn't have prescription (but not for OTC medications)
        if (assessmentData.hasValidPrescription === 'no') {
          const nextStepIndex = steps.indexOf('previouslyTaken');
          setCurrentStep(nextStepIndex);
          return null;
        }
        return (
          <PrescribedDosageStep
            selectedMedication={assessmentData.selectedMedication}
            selectedValue={assessmentData.prescribedDosage}
            onNext={(value: string) => {
              updateAssessmentData('prescribedDosage', value);
              handleNext();
            }}
            onBack={handleBack}
          />
        );
      case 'previouslyTaken':
        return (
          <PreviouslyTakenStep
            selectedMedication={assessmentData.selectedMedication}
            previouslyTakenMedication={assessmentData.previouslyTakenMedication}
            previousMedicationName={assessmentData.previousMedicationName}
            onNext={(previouslyTaken: string, medicationName: string) => {
              updateAssessmentData('previouslyTakenMedication', previouslyTaken);
              updateAssessmentData('previousMedicationName', medicationName);
              handleNext();
            }}
            onBack={handleBack}
          />
        );
      case 'sideEffects':
        return (
          <SideEffectsStep
            selectedMedication={assessmentData.selectedMedication}
            previouslyTakenMedication={assessmentData.previouslyTakenMedication}
            previousMedicationName={assessmentData.previousMedicationName}
            sideEffectsExperienced={assessmentData.sideEffectsExperienced}
            sideEffectsDetails={assessmentData.sideEffectsDetails}
            onNext={(experienced: string, details: string) => {
              updateAssessmentData('sideEffectsExperienced', experienced);
              updateAssessmentData('sideEffectsDetails', details);
              handleNext();
            }}
            onBack={handleBack}
          />
        );
      case 'mood':
        return (
          <MoodScreen
            value={assessmentData.mood}
            onNext={(mood: string) => {
              updateAssessmentData('mood', mood);
              handleNext();
            }}
            onBack={handleBack}
          />
        );
      case 'recentMedication':
        return (
          <RecentMedicationStep
            value={assessmentData.recentMedication}
            onNext={handleRecentMedicationNext}
            onBack={handleBack}
            stepNumber={displayStepNumber}
            totalSteps={totalDisplaySteps}
          />
        );
      case 'medications':
        // Skip medications step if user said "no" to recent medications
        if (assessmentData.recentMedication === 'no') {
          // Redirect to eating step
          const eatingStepIndex = steps.indexOf('eating');
          setCurrentStep(eatingStepIndex);
          return null;
        }
        return (
          <MedicationsScreen
            value={assessmentData.medications}
            onNext={(medications: string[]) => {
              // Limit to single medication selection for dosage calculation
              const selectedMed = medications.length > 0 ? [medications[0]] : [];
              updateAssessmentData('medications', selectedMed);
              handleNext();
            }}
            onBack={handleBack}
          />
        );
      case 'eating':
        return (
          <EatingStep
            value={assessmentData.lastEating}
            onNext={(eating: string) => {
              updateAssessmentData('lastEating', eating);
              handleNext();
            }}
            onBack={handleBack}
            stepNumber={displayStepNumber}
            totalSteps={totalDisplaySteps}
          />
        );
      case 'activity':
        return (
          <ActivityStep
            value={assessmentData.activityLevel}
            onNext={(activity: string) => {
              updateAssessmentData('activityLevel', activity);
              handleNext();
            }}
            onBack={handleBack}
            stepNumber={displayStepNumber}
            totalSteps={totalDisplaySteps}
          />
        );
      case 'sleep':
        return (
          <SleepStep
            value={assessmentData.sleepQuality}
            onNext={(sleep: string) => {
              updateAssessmentData('sleepQuality', sleep);
              handleNext();
            }}
            onBack={handleBack}
            stepNumber={displayStepNumber}
            totalSteps={totalDisplaySteps}
          />
        );
      case 'symptoms':
        return (
          <SymptomsScreen
            value={assessmentData.symptoms}
            onNext={(symptoms: string[]) => {
              updateAssessmentData('symptoms', symptoms);
              handleNext();
            }}
            onBack={handleBack}
          />
        );
      case 'additionalInfo':
        return (
          <AdditionalInfoStep
            additionalInformation={assessmentData.additionalInformation}
            onNext={(value: string) => {
              updateAssessmentData('additionalInformation', value);
              handleNext();
            }}
            onBack={handleBack}
          />
        );
      case 'loading':
        return <LoadingStep />;
      case 'results':
        // Show loading if updating dosage
        if (isLoading) {
          return <LoadingStep />;
        }
        return (
          <ResultsStep
            dosageResult={{
              ...dosageResult,
              userProfile: userProfile,
              assessmentData: historicalAssessment?.assessmentData || assessmentData,
            }}
            isHistorical={!!historicalAssessment}
            onHome={() => {
              // Only save if this is a new assessment (not historical)
              if (!historicalAssessment && dosageResult) {
                onComplete({ ...dosageResult, assessmentData });
              }
              onBack();
            }}
            onUpdateDosage={historicalAssessment ? undefined : async (additionalInfo: string) => {
              setIsLoading(true);
              try {
                const updatedResult = await calculateDosageWithGemini({
                  ...assessmentData,
                  additionalInformation: assessmentData.additionalInformation + '\n\nAdditional Information: ' + additionalInfo
                }, userProfile);
                setDosageResult(updatedResult);
              } catch (error) {
                throw error;
              } finally {
                setIsLoading(false);
              }
            }}
            onStartOver={() => {
              setCurrentStep(0);
              setAssessmentData({
                selectedMedication: '',
                hasValidPrescription: '',
                prescribedDosage: '',
                previouslyTakenMedication: '',
                previousMedicationName: '',
                sideEffectsExperienced: '',
                sideEffectsDetails: '',
                mood: '',
                recentMedication: '',
                medications: [],
                lastEating: '',
                activityLevel: '',
                sleepQuality: '',
                symptoms: [],
                additionalInformation: '',
              });
              setDosageResult(null);
            }}
          />
        );
      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {renderStep()}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
});
