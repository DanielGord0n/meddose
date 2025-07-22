import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Image,
  TextInput,
  ScrollView,
} from 'react-native';
import { theme } from '../../styles/theme';

interface AdditionalInfoStepProps {
  additionalInformation: string;
  onNext: (value: string) => void;
  onBack: () => void;
}

export const AdditionalInfoStep: React.FC<AdditionalInfoStepProps> = ({
  additionalInformation,
  onNext,
  onBack,
}) => {
  const [inputValue, setInputValue] = useState(additionalInformation);

  const handleNext = () => {
    onNext(inputValue.trim());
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

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <Text style={styles.title}>Additional Information</Text>
          <Text style={styles.subtitle}>
            Is there any additional information you'd like to share that could help us provide a more accurate dosage recommendation?
          </Text>

          <View style={styles.importantInfo}>
            <View style={styles.warningIcon}>
              <Text style={styles.warningEmoji}>⚠️</Text>
            </View>
            <View style={styles.warningContent}>
              <Text style={styles.warningTitle}>Important Notice</Text>
              <Text style={styles.warningText}>
                Please inform us of any critical health conditions such as:
                {'\n'}• Pregnancy or breastfeeding
                {'\n'}• Cancer or ongoing cancer treatment
                {'\n'}• Kidney or liver disease
                {'\n'}• Heart conditions
                {'\n'}• Blood disorders
                {'\n'}• Allergies to medications
                {'\n\n'}This information is crucial for ensuring safe dosage calculations.
              </Text>
            </View>
          </View>

          <View style={styles.inputContainer}>
            <TextInput
              style={styles.textInput}
              value={inputValue}
              onChangeText={setInputValue}
              placeholder="Share any additional health information, concerns, or questions you have..."
              placeholderTextColor={theme.colors.text.tertiary}
              multiline
              numberOfLines={6}
              textAlignVertical="top"
            />
          </View>

          <TouchableOpacity
            style={styles.nextButton}
            onPress={handleNext}
          >
            <Text style={styles.nextButtonText}>
              Continue to Assessment
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.skipButton}
            onPress={() => onNext('')}
          >
            <Text style={styles.skipButtonText}>
              Skip (No additional information)
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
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
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: theme.spacing[6],
    paddingBottom: theme.spacing[8],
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
    marginBottom: theme.spacing[6],
    textAlign: 'center',
    lineHeight: theme.typography.fontSize.lg * 1.4,
  },
  importantInfo: {
    backgroundColor: '#FFF3CD',
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing[4],
    marginBottom: theme.spacing[6],
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#FFEAA7',
  },
  warningIcon: {
    marginRight: theme.spacing[3],
    paddingTop: theme.spacing[1],
  },
  warningEmoji: {
    fontSize: 24,
  },
  warningContent: {
    flex: 1,
  },
  warningTitle: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: '700',
    color: '#856404',
    marginBottom: theme.spacing[2],
  },
  warningText: {
    fontSize: theme.typography.fontSize.base,
    color: '#856404',
    lineHeight: theme.typography.fontSize.base * 1.4,
  },
  inputContainer: {
    marginBottom: theme.spacing[6],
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
    minHeight: 150,
  },
  nextButton: {
    backgroundColor: theme.colors.primary,
    paddingVertical: theme.spacing[4],
    paddingHorizontal: theme.spacing[8],
    borderRadius: theme.borderRadius.xl,
    alignItems: 'center',
    marginBottom: theme.spacing[3],
  },
  nextButtonText: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: '600',
    color: '#ffffff',
  },
  skipButton: {
    backgroundColor: 'transparent',
    paddingVertical: theme.spacing[4],
    paddingHorizontal: theme.spacing[8],
    borderRadius: theme.borderRadius.xl,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: theme.colors.border.light,
  },
  skipButtonText: {
    fontSize: theme.typography.fontSize.base,
    fontWeight: '600',
    color: theme.colors.text.secondary,
  },
});
