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
