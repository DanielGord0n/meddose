import React, { useState, useEffect } from 'react';
import { SafeAreaView, StyleSheet, Alert } from 'react-native';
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

const getSteps = (data: AssessmentData) => {
  // Base steps that are always included
  const steps = [
    'medicationSelection',    // 1. Select medication
    'mood',                   // 2. Mood assessment
    'previouslyTaken',        // 3. Previous medication history
    'recentMedication',      // 4. Recent medication question
    'eating',                // 5. Eating habits
    'activity',              // 6. Activity level
    'sleep',                 // 7. Sleep quality
    'symptoms',              // 8. Symptoms
    'additionalInfo',        // Not counted in total
    'loading',               // Not counted in total
    'results'                // Not counted in total
  ];

  // For prescription medications, ask about valid prescription
  if (data.selectedMedication && !isOverTheCounterMedication(data.selectedMedication)) {
    const index = steps.indexOf('mood');
    steps.splice(index, 0, 'validPrescription');
    
    // Only ask for prescribed dosage if they have a valid prescription
    if (data.hasValidPrescription === 'yes') {
      steps.splice(index + 1, 0, 'prescribedDosage');
    }
  }

  // Only show side effects question if user has taken the medication before
  if (data.previouslyTakenMedication === 'yes-same' || data.previouslyTakenMedication === 'yes-similar') {
    const index = steps.indexOf('recentMedication');
    steps.splice(index, 0, 'sideEffects');
  }

  // Only show medications list if user answered yes to recent medication
  if (data.recentMedication === 'yes') {
    const index = steps.indexOf('eating');
    steps.splice(index, 0, 'medications');
  }

  return steps;
};

export const DailyAssessmentFlow: React.FC<DailyAssessmentFlowProps> = ({
  userName,
  userProfile,
  onComplete,
  onBack,
  historicalAssessment,
}) => {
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
  const [isLoading, setIsLoading] = useState(false);
  const [steps, setSteps] = useState(getSteps(assessmentData));
  const initialTotalStepsRef = React.useRef(0);
  const [currentStep, setCurrentStep] = useState(0);
  const [dosageResult, setDosageResult] = useState<any>(historicalAssessment?.dosageResult || null);

  // Jump to results step when viewing historical assessment
  useEffect(() => {
    if (historicalAssessment) {
      // Set assessment data from historical data
      setAssessmentData(historicalAssessment.assessmentData);
      // Find the index of the results step and jump to it
      const newSteps = getSteps(historicalAssessment.assessmentData);
      setSteps(newSteps);
      const resultsIndex = newSteps.findIndex(step => step === 'results');
      if (resultsIndex !== -1) {
        setCurrentStep(resultsIndex);
      }
    }
  }, [historicalAssessment]);

  // Update steps whenever relevant assessment data changes (but not for historical assessments)
  useEffect(() => {
    if (!historicalAssessment) {
      const newSteps = getSteps(assessmentData);
      setSteps(newSteps);
    }
  }, [assessmentData.selectedMedication, assessmentData.hasValidPrescription, assessmentData.previouslyTakenMedication, assessmentData.recentMedication, historicalAssessment]);

  useEffect(() => {
    // Don't reset currentStep for historical assessments
    if (!historicalAssessment && currentStep >= steps.length) {
      setCurrentStep(steps.length - 1);
    }
  }, [steps, currentStep, historicalAssessment]);

  const updateAssessmentData = (key: keyof AssessmentData, value: any) => {
    setAssessmentData(prev => ({ ...prev, [key]: value }));
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    } else {
      onBack();
    }
  };

  // Get current step name and calculate visible step numbers
  const stepName = steps[currentStep];
  
  // Fixed step mapping for consistent numbering
  const stepToNumber: { [key: string]: number } = {
    'medicationSelection': 1,
    'mood': 2,
    'previouslyTaken': 3,
    'sideEffects': 4,
    'recentMedication': 5,
    'medications': 6,
    'eating': 7,
    'activity': 8,
    'sleep': 9,
    'symptoms': 10,
    'validPrescription': 2,
    'prescribedDosage': 3,
    'additionalInfo': 10,
    'loading': 10,
    'results': 10
  };

  const stepNumber = stepToNumber[stepName] || 1;
  const totalSteps = 10;  const renderStep = () => {
    switch (stepName) {
      case 'medicationSelection':
        return (
          <MedicationSelectionStep
            selectedValue={assessmentData.selectedMedication}
            onNext={(medication: string) => {
              updateAssessmentData('selectedMedication', medication);
              setCurrentStep(currentStep + 1);
            }}
            onBack={handleBack}
            stepNumber={stepNumber}
            totalSteps={totalSteps}
          />
        );
      case 'validPrescription':
        return (
          <ValidPrescriptionStep
            selectedMedication={assessmentData.selectedMedication}
            selectedValue={assessmentData.hasValidPrescription}
            onNext={(value: string) => {
              updateAssessmentData('hasValidPrescription', value);
              setCurrentStep(currentStep + 1);
            }}
            onBack={handleBack}
            stepNumber={stepNumber}
            totalSteps={totalSteps}
          />
        );
      case 'prescribedDosage':
        return (
          <PrescribedDosageStep
            selectedMedication={assessmentData.selectedMedication}
            selectedValue={assessmentData.prescribedDosage}
            onNext={(value: string) => {
              updateAssessmentData('prescribedDosage', value);
              setCurrentStep(currentStep + 1);
            }}
            onBack={handleBack}
            stepNumber={stepNumber}
            totalSteps={totalSteps}
          />
        );
      case 'mood':
        return (
          <MoodScreen
            value={assessmentData.mood}
            onNext={(mood: string) => {
              updateAssessmentData('mood', mood);
              setCurrentStep(currentStep + 1);
            }}
            onBack={handleBack}
            stepNumber={stepNumber}
            totalSteps={totalSteps}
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
              setCurrentStep(currentStep + 1);
            }}
            onBack={handleBack}
            stepNumber={stepNumber}
            totalSteps={totalSteps}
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
              setCurrentStep(currentStep + 1);
            }}
            onBack={handleBack}
            stepNumber={stepNumber}
            totalSteps={totalSteps}
          />
        );
      case 'recentMedication':
        return (
          <RecentMedicationStep
            value={assessmentData.recentMedication}
            onNext={(answer: string) => {
              updateAssessmentData('recentMedication', answer);
              setCurrentStep(currentStep + 1);
            }}
            onBack={handleBack}
            stepNumber={stepNumber}
            totalSteps={totalSteps}
          />
        );
      case 'medications':
        return (
          <MedicationsScreen
            value={assessmentData.medications}
            onNext={(medications: string[]) => {
              updateAssessmentData('medications', medications);
              setCurrentStep(currentStep + 1);
            }}
            onBack={handleBack}
            stepNumber={stepNumber}
            totalSteps={totalSteps}
          />
        );
      case 'eating':
        return (
          <EatingStep
            value={assessmentData.lastEating}
            onNext={(eating: string) => {
              updateAssessmentData('lastEating', eating);
              setCurrentStep(currentStep + 1);
            }}
            onBack={handleBack}
            stepNumber={stepNumber}
            totalSteps={totalSteps}
          />
        );
      case 'activity':
        return (
          <ActivityStep
            value={assessmentData.activityLevel}
            onNext={(activity: string) => {
              updateAssessmentData('activityLevel', activity);
              setCurrentStep(currentStep + 1);
            }}
            onBack={handleBack}
            stepNumber={stepNumber}
            totalSteps={totalSteps}
          />
        );
      case 'sleep':
        return (
          <SleepStep
            value={assessmentData.sleepQuality}
            onNext={(sleep: string) => {
              updateAssessmentData('sleepQuality', sleep);
              setCurrentStep(currentStep + 1);
            }}
            onBack={handleBack}
            stepNumber={stepNumber}
            totalSteps={totalSteps}
          />
        );
      case 'symptoms':
        return (
          <SymptomsScreen
            value={assessmentData.symptoms}
            onNext={(symptoms: string[]) => {
              updateAssessmentData('symptoms', symptoms);
              setCurrentStep(currentStep + 1);
            }}
            onBack={handleBack}
            stepNumber={stepNumber}
            totalSteps={totalSteps}
          />
        );
      case 'additionalInfo':
        return (
          <AdditionalInfoStep
            additionalInformation={assessmentData.additionalInformation}
            onNext={(value: string) => {
              updateAssessmentData('additionalInformation', value);
              setCurrentStep(currentStep + 1);
            }}
            onBack={handleBack}
          />
        );
      case 'loading':
        // Trigger AI calculation if not already started
        if (!isLoading && !dosageResult) {
          setIsLoading(true);
          (async () => {
            try {
              // Replace with your actual API call logic
              const result = await fetch('http://localhost:3001/api/calculate-dosage', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ assessmentData, userProfile }),
              });
              const data = await result.json();
              setDosageResult(data);
              setCurrentStep(currentStep + 1); // Advance to results
            } catch (error) {
              Alert.alert('Error', 'Failed to calculate dosage. Please try again.');
            } finally {
              setIsLoading(false);
            }
          })();
        }
        return <LoadingStep />;
      case 'results':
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
              if (!historicalAssessment && dosageResult) {
                onComplete({ ...dosageResult, assessmentData });
              }
              onBack();
            }}
            onUpdateDosage={historicalAssessment ? undefined : async (additionalInfo: string) => {
              setIsLoading(true);
              try {
                // Update the additional information in assessment data
                const updatedAssessmentData = {
                  ...assessmentData,
                  additionalInformation: additionalInfo
                };
                
                // Recalculate dosage with the updated information
                const result = await fetch('http://localhost:3001/api/calculate-dosage', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ 
                    assessmentData: updatedAssessmentData, 
                    userProfile 
                  }),
                });
                const data = await result.json();
                
                // Update the dosage result and assessment data
                setDosageResult(data);
                updateAssessmentData('additionalInformation', additionalInfo);
              } catch (error) {
                console.error('Error updating dosage:', error);
                Alert.alert('Error', 'Failed to update dosage. Please try again.');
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
