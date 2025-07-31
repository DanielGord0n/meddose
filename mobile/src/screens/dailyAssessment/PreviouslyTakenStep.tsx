import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Image,
  TextInput,
} from 'react-native';
import { theme } from '../../styles/theme';
import { NavigationButton } from '../../components/NavigationButton';

interface PreviouslyTakenStepProps {
  selectedMedication: string;
  previouslyTakenMedication: string;
  previousMedicationName: string;
  onNext: (previouslyTaken: string, medicationName: string) => void;
  onBack: () => void;
  stepNumber: number;
  totalSteps: number;
}

export const PreviouslyTakenStep: React.FC<PreviouslyTakenStepProps> = ({
  selectedMedication,
  previouslyTakenMedication,
  previousMedicationName,
  onNext,
  onBack,
  stepNumber,
  totalSteps,
}) => {
  const [selectedOption, setSelectedOption] = useState(previouslyTakenMedication);
  const [medicationName, setMedicationName] = useState(previousMedicationName);

  const options = [
    { id: 'yes-same', label: `Yes, I have taken ${selectedMedication} before` },
    { id: 'yes-similar', label: 'Yes, I have taken a similar medication' },
    { id: 'no', label: 'No, I have never taken this or similar medications' },
  ];

  const handleNext = () => {
    if (selectedOption === 'yes-similar' && !medicationName.trim()) {
      return; // Don't proceed if similar selected but no name provided
    }
    onNext(selectedOption, medicationName.trim());
  };

  const canProceed = () => {
    if (!selectedOption) return false;
    if (selectedOption === 'yes-similar' && !medicationName.trim()) return false;
    return true;
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <NavigationButton type="back" onPress={onBack} style={styles.backButton} />
        
        <View style={styles.progressContainer}>
          <Text style={styles.questionCounter}>Question {stepNumber} of {totalSteps}</Text>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${(stepNumber / totalSteps) * 100}%` }]} />
          </View>
        </View>
        
        <View style={{ width: 40 }} />
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>Previous Experience</Text>
        <Text style={styles.subtitle}>
          Have you taken {selectedMedication} or similar medications before?
        </Text>

        <View style={styles.optionsContainer}>
          {options.map((option) => (
            <TouchableOpacity
              key={option.id}
              style={[
                styles.optionButton,
                selectedOption === option.id && styles.selectedOption,
              ]}
              onPress={() => setSelectedOption(option.id)}
            >
              <Text
                style={[
                  styles.optionText,
                  selectedOption === option.id && styles.selectedOptionText,
                ]}
              >
                {option.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {selectedOption === 'yes-similar' && (
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Please specify the medication name:</Text>
            <TextInput
              style={styles.textInput}
              value={medicationName}
              onChangeText={setMedicationName}
              placeholder="e.g., Ibuprofen, Acetaminophen, etc."
              placeholderTextColor={theme.colors.text.tertiary}
            />
          </View>
        )}

        <NavigationButton
          type="next"
          onPress={handleNext}
          disabled={!canProceed()}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    paddingHorizontal: theme.spacing[6],
    paddingTop: theme.spacing[2],
    paddingBottom: theme.spacing[4],
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  progressContainer: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: theme.spacing[4],
  },
  questionCounter: {
    fontSize: theme.typography.fontSize.sm,
    fontWeight: '600',
    color: theme.colors.text.secondary,
    marginBottom: theme.spacing[2],
  },
  progressBar: {
    width: '100%',
    height: 4,
    backgroundColor: theme.colors.gray[200],
    borderRadius: theme.borderRadius.full,
  },
  progressFill: {
    height: '100%',
    backgroundColor: theme.colors.primary,
    borderRadius: theme.borderRadius.full,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.backgroundLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: {
    width: 24,
    height: 24,
    tintColor: theme.colors.text.primary,
  },
  content: {
    flex: 1,
    paddingHorizontal: theme.spacing[6],
  },
  title: {
    fontSize: theme.typography.fontSize['2xl'],
    fontWeight: '700',
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[4],
    textAlign: 'center',
  },
  subtitle: {
    fontSize: theme.typography.fontSize.lg,
    color: theme.colors.text.secondary,
    marginBottom: theme.spacing[8],
    textAlign: 'center',
    lineHeight: theme.typography.fontSize.lg * 1.4,
  },
  optionsContainer: {
    gap: theme.spacing[4],
    marginBottom: theme.spacing[6],
  },
  optionButton: {
    backgroundColor: theme.colors.backgroundLight,
    paddingVertical: theme.spacing[6],
    paddingHorizontal: theme.spacing[6],
    borderRadius: theme.borderRadius.xl,
    borderWidth: 2,
    borderColor: theme.colors.border.light,
  },
  selectedOption: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  optionText: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: '600',
    color: theme.colors.text.primary,
    textAlign: 'center',
  },
  selectedOptionText: {
    color: '#ffffff',
  },
  inputContainer: {
    marginBottom: theme.spacing[8],
  },
  inputLabel: {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[3],
    fontWeight: '600',
  },
  textInput: {
    backgroundColor: theme.colors.backgroundLight,
    borderRadius: theme.borderRadius.xl,
    paddingVertical: theme.spacing[4],
    paddingHorizontal: theme.spacing[6],
    fontSize: theme.typography.fontSize.lg,
    color: theme.colors.text.primary,
    borderWidth: 2,
    borderColor: theme.colors.border.light,
  },

});
