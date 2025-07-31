import React, { useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Image,
} from 'react-native';
import { theme } from '../../styles/theme';
import { isOverTheCounterMedication } from '../../../lib/medications';

interface ValidPrescriptionStepProps {
  selectedMedication: string;
  selectedValue: string;
  onNext: (value: string) => void;
  onBack: () => void;
  stepNumber: number;
  totalSteps: number;
}

export const ValidPrescriptionStep: React.FC<ValidPrescriptionStepProps> = ({
  selectedMedication,
  selectedValue,
  onNext,
  onBack,
  stepNumber,
  totalSteps,
}) => {
  // Auto-advance for OTC medications
  useEffect(() => {
    if (isOverTheCounterMedication(selectedMedication)) {
      // Automatically set to "otc" for over-the-counter medications
      onNext('otc');
    }
  }, [selectedMedication, onNext]);

  // Don't render the step for OTC medications since it auto-advances
  if (isOverTheCounterMedication(selectedMedication)) {
    return null;
  }

  const options = [
    { id: 'yes', label: 'Yes, I have a valid prescription' },
    { id: 'no', label: 'No, I do not have a prescription' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Image
            source={require('../../../assets/images/chevron-left-5-1-4.png')}
            style={styles.backIcon}
          />
        </TouchableOpacity>

        <View style={styles.progressContainer}>
          <Text style={styles.questionCounter}>Question {stepNumber} of {totalSteps}</Text>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${(stepNumber / totalSteps) * 100}%` }]} />
          </View>
        </View>

        <View style={{ width: 40 }} />
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>Prescription Status</Text>
        <Text style={styles.subtitle}>
          Do you have a valid prescription for {selectedMedication}?
        </Text>

        <View style={styles.optionsContainer}>
          {options.map((option) => (
            <TouchableOpacity
              key={option.id}
              style={[
                styles.optionButton,
                selectedValue === option.id && styles.selectedOption,
              ]}
              onPress={() => onNext(option.id)}
            >
              <Text
                style={[
                  styles.optionText,
                  selectedValue === option.id && styles.selectedOptionText,
                ]}
              >
                {option.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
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
});
