import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TextInput,
} from 'react-native';
import { theme } from '../../styles/theme';
import { BackButton } from '../../components/BackButton';
import { NextButton } from '../../components/NextButton';

interface PrescribedDosageStepProps {
  selectedMedication: string;
  selectedValue: string;
  onNext: (value: string) => void;
  onBack: () => void;
  stepNumber: number;
  totalSteps: number;
}

export const PrescribedDosageStep: React.FC<PrescribedDosageStepProps> = ({
  selectedMedication,
  selectedValue,
  onNext,
  onBack,
  stepNumber,
  totalSteps,
}) => {
  const [inputValue, setInputValue] = useState(selectedValue);

  const handleNext = () => {
    if (inputValue.trim()) {
      onNext(inputValue.trim());
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <BackButton onPress={onBack} />
      </View>

      <View style={styles.content}>
        <Text style={styles.questionCounter}>Question {stepNumber} of {totalSteps}</Text>
        <Text style={styles.title}>Prescribed Dosage</Text>
        <Text style={styles.subtitle}>
          What dosage were you prescribed for {selectedMedication}?
        </Text>

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.textInput}
            value={inputValue}
            onChangeText={setInputValue}
            placeholder="e.g., 50mg once daily"
            placeholderTextColor={theme.colors.text.tertiary}
            multiline
            numberOfLines={3}
            textAlignVertical="top"
          />
        </View>

        <NextButton
          onPress={handleNext}
          disabled={!inputValue.trim()}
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
  },
  content: {
    flex: 1,
    paddingHorizontal: theme.spacing[6],
  },
  questionCounter: {
    fontSize: theme.typography.fontSize.sm,
    fontWeight: '600',
    color: theme.colors.text.secondary,
    marginBottom: theme.spacing[2],
    textAlign: 'center',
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
  inputContainer: {
    marginBottom: theme.spacing[8],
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
    minHeight: 100,
  },
});
