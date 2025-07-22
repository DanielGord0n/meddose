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

interface PrescribedDosageStepProps {
  selectedMedication: string;
  selectedValue: string;
  onNext: (value: string) => void;
  onBack: () => void;
}

export const PrescribedDosageStep: React.FC<PrescribedDosageStepProps> = ({
  selectedMedication,
  selectedValue,
  onNext,
  onBack,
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
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Image
            source={require('../../../assets/images/chevron-left-2-2-1.png')}
            style={styles.backIcon}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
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

        <TouchableOpacity
          style={[
            styles.nextButton,
            !inputValue.trim() && styles.disabledButton,
          ]}
          onPress={handleNext}
          disabled={!inputValue.trim()}
        >
          <Text
            style={[
              styles.nextButtonText,
              !inputValue.trim() && styles.disabledButtonText,
            ]}
          >
            Continue
          </Text>
        </TouchableOpacity>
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
  nextButton: {
    backgroundColor: theme.colors.primary,
    paddingVertical: theme.spacing[4],
    paddingHorizontal: theme.spacing[8],
    borderRadius: theme.borderRadius.xl,
    alignItems: 'center',
  },
  disabledButton: {
    backgroundColor: theme.colors.gray[300],
  },
  nextButtonText: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: '600',
    color: '#ffffff',
  },
  disabledButtonText: {
    color: theme.colors.text.tertiary,
  },
});
