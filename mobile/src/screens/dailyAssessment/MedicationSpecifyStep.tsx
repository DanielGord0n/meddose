import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Animated,
  Image,
  ScrollView,
} from 'react-native';
import { theme } from '../../styles/theme';
import { commonMedications } from '../../../lib/medications';

interface MedicationSpecifyStepProps {
  value: string[];
  onNext: (medications: string[]) => void;
  onBack: () => void;
  stepNumber: number;
  totalSteps: number;
}

const specificMedications = [
  'Acetaminophen (Tylenol)',
  'Ibuprofen (Advil)',
  'Aspirin',
  'Allergy Meds',
  'Birth control',
  'Insulin',
  'Other',
];

export const MedicationSpecifyStep: React.FC<MedicationSpecifyStepProps> = ({
  value,
  onNext,
  onBack,
  stepNumber,
  totalSteps,
}) => {
  const [selectedMedications, setSelectedMedications] = useState<string[]>(value || []);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const buttonScaleAnim = useRef(new Animated.Value(0.9)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(buttonScaleAnim, {
        toValue: 1,
        duration: 400,
        delay: 200,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleNext = () => {
    onNext(selectedMedications);
  };

  const toggleMedication = (medication: string) => {
    setSelectedMedications(prev => {
      if (prev.includes(medication)) {
        return prev.filter(m => m !== medication);
      } else {
        return [...prev, medication];
      }
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          },
        ]}
      >
        {/* Header */}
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

          <TouchableOpacity style={styles.infoButton}>
            <Image
              source={require('../../../assets/images/info-1-2.png')}
              style={styles.infoIcon}
            />
          </TouchableOpacity>
        </View>

        {/* Question Section */}
        <View style={styles.questionSection}>
          <Text style={styles.questionTitle}>Please specify...</Text>
          <Text style={styles.questionSubtitle}>Select all that apply.</Text>
        </View>

        {/* Medications List */}
        <ScrollView style={styles.medicationsContainer} showsVerticalScrollIndicator={false}>
          <View style={styles.medicationsGrid}>
            {specificMedications.map((medication) => (
              <TouchableOpacity
                key={medication}
                style={[
                  styles.medicationButton,
                  selectedMedications.includes(medication) && styles.medicationButtonSelected,
                ]}
                onPress={() => toggleMedication(medication)}
                activeOpacity={0.7}
              >
                <View style={styles.medicationContent}>
                  <Text
                    style={[
                      styles.medicationText,
                      selectedMedications.includes(medication) && styles.medicationTextSelected,
                    ]}
                  >
                    {medication}
                  </Text>
                  {selectedMedications.includes(medication) && (
                    <View style={styles.checkmark}>
                      <Text style={styles.checkmarkText}>✓</Text>
                    </View>
                  )}
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>

        {/* Continue Button */}
        <Animated.View
          style={[
            styles.buttonContainer,
            {
              transform: [{ scale: buttonScaleAnim }],
            },
          ]}
        >
          <TouchableOpacity
            style={styles.continueButton}
            onPress={handleNext}
            activeOpacity={0.8}
          >
            <Text style={styles.continueButtonText}>Next</Text>
            <View style={styles.buttonArrow}>
              <Text style={styles.buttonArrowText}>→</Text>
            </View>
          </TouchableOpacity>
        </Animated.View>
      </Animated.View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    flex: 1,
    paddingHorizontal: theme.spacing[6],
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: theme.spacing[4],
    marginBottom: theme.spacing[8],
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: theme.borderRadius.base,
    backgroundColor: theme.colors.backgroundLight,
    justifyContent: 'center',
    alignItems: 'center',
    ...theme.shadows.sm,
  },
  backIcon: {
    width: 20,
    height: 20,
    tintColor: theme.colors.text.primary,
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
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: theme.colors.primary,
    borderRadius: theme.borderRadius.full,
  },
  infoButton: {
    width: 40,
    height: 40,
    borderRadius: theme.borderRadius.base,
    backgroundColor: theme.colors.backgroundLight,
    justifyContent: 'center',
    alignItems: 'center',
    ...theme.shadows.sm,
  },
  infoIcon: {
    width: 20,
    height: 20,
    tintColor: theme.colors.text.secondary,
  },
  questionSection: {
    alignItems: 'center',
    marginBottom: theme.spacing[8],
  },
  questionTitle: {
    fontSize: theme.typography.fontSize['2xl'],
    fontWeight: '700',
    color: theme.colors.text.primary,
    textAlign: 'center',
    marginBottom: theme.spacing[2],
  },
  questionSubtitle: {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.secondary,
    textAlign: 'center',
  },
  medicationsContainer: {
    flex: 1,
    marginBottom: theme.spacing[6],
  },
  medicationsGrid: {
    gap: theme.spacing[3],
  },
  medicationButton: {
    backgroundColor: theme.colors.backgroundLight,
    borderRadius: theme.borderRadius.lg,
    borderWidth: 2,
    borderColor: theme.colors.border.light,
    paddingVertical: theme.spacing[4],
    paddingHorizontal: theme.spacing[5],
    ...theme.shadows.sm,
  },
  medicationButtonSelected: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  medicationContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  medicationText: {
    fontSize: theme.typography.fontSize.base,
    fontWeight: '600',
    color: theme.colors.text.primary,
    flex: 1,
  },
  medicationTextSelected: {
    color: theme.colors.text.inverse,
  },
  checkmark: {
    width: 24,
    height: 24,
    borderRadius: theme.borderRadius.full,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkmarkText: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text.inverse,
    fontWeight: '700',
  },
  buttonContainer: {
    paddingBottom: theme.spacing[8],
  },
  continueButton: {
    backgroundColor: theme.colors.primary,
    borderRadius: theme.borderRadius.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: theme.spacing[5],
    paddingHorizontal: theme.spacing[6],
    ...theme.shadows.lg,
  },
  continueButtonText: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: '700',
    color: theme.colors.text.inverse,
    marginRight: theme.spacing[2],
  },
  buttonArrow: {
    width: 24,
    height: 24,
    borderRadius: theme.borderRadius.full,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonArrowText: {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.inverse,
    fontWeight: '600',
  },
});
