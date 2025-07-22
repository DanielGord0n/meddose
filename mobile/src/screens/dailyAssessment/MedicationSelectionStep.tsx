import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Animated,
  Image,
  Modal,
  FlatList,
} from 'react-native';
import { theme } from '../../styles/theme';
import { commonMedications } from '../../../lib/medications';

interface MedicationSelectionStepProps {
  value: string;
  onNext: (medication: string) => void;
  onBack: () => void;
  stepNumber: number;
  totalSteps: number;
}

export const MedicationSelectionStep: React.FC<MedicationSelectionStepProps> = ({
  value,
  onNext,
  onBack,
  stepNumber,
  totalSteps,
}) => {
  const [selectedMedication, setSelectedMedication] = useState(value || '');
  const [showDropdown, setShowDropdown] = useState(false);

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
    if (selectedMedication) {
      Animated.sequence([
        Animated.timing(buttonScaleAnim, {
          toValue: 0.95,
          duration: 100,
          useNativeDriver: true,
        }),
        Animated.timing(buttonScaleAnim, {
          toValue: 1,
          duration: 100,
          useNativeDriver: true,
        }),
      ]).start(() => {
        onNext(selectedMedication);
      });
    }
  };

  const selectMedication = (medication: string) => {
    setSelectedMedication(medication);
    setShowDropdown(false);
  };

  const renderMedicationItem = ({ item }: { item: string }) => (
    <TouchableOpacity
      style={styles.dropdownItem}
      onPress={() => selectMedication(item)}
    >
      <Text style={styles.dropdownItemText}>{item}</Text>
    </TouchableOpacity>
  );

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
          <Text style={styles.questionTitle}>Which medication would you like a dosage recommendation for?</Text>
        </View>

        {/* Medication Selection */}
        <View style={styles.inputContainer}>
          <TouchableOpacity
            style={[
              styles.dropdown,
              selectedMedication ? styles.dropdownSelected : null,
            ]}
            onPress={() => setShowDropdown(true)}
          >
            <Text
              style={[
                styles.dropdownText,
                selectedMedication ? styles.dropdownTextSelected : null,
              ]}
            >
              {selectedMedication || 'Select your medication'}
            </Text>
            <Image
              source={require('../../../assets/images/chevron-down-2.png')}
              style={[
                styles.chevronIcon,
                showDropdown && styles.chevronIconRotated,
              ]}
            />
          </TouchableOpacity>
        </View>

        {/* Spacer */}
        <View style={styles.spacer} />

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
            style={[
              styles.continueButton,
              !selectedMedication && styles.continueButtonDisabled,
            ]}
            onPress={handleNext}
            disabled={!selectedMedication}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.continueButtonText,
                !selectedMedication && styles.continueButtonTextDisabled,
              ]}
            >
              Next
            </Text>
            <View style={styles.buttonArrow}>
              <Text style={styles.buttonArrowText}>→</Text>
            </View>
          </TouchableOpacity>
        </Animated.View>
      </Animated.View>

      {/* Medication Selection Modal */}
      <Modal
        visible={showDropdown}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowDropdown(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select Medication</Text>
              <TouchableOpacity
                style={styles.modalCloseButton}
                onPress={() => setShowDropdown(false)}
              >
                <Text style={styles.modalCloseText}>×</Text>
              </TouchableOpacity>
            </View>
            <FlatList
              data={commonMedications}
              renderItem={renderMedicationItem}
              keyExtractor={(item, index) => `${item}-${index}`}
              showsVerticalScrollIndicator={false}
            />
          </View>
        </View>
      </Modal>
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
    marginBottom: theme.spacing[10],
  },
  questionTitle: {
    fontSize: theme.typography.fontSize['2xl'],
    fontWeight: '700',
    color: theme.colors.text.primary,
    textAlign: 'center',
    lineHeight: 32,
  },
  inputContainer: {
    alignItems: 'center',
    marginBottom: theme.spacing[8],
  },
  dropdown: {
    width: '100%',
    backgroundColor: theme.colors.backgroundLight,
    borderRadius: theme.borderRadius.lg,
    borderWidth: 2,
    borderColor: theme.colors.border.light,
    paddingHorizontal: theme.spacing[4],
    paddingVertical: theme.spacing[4],
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    ...theme.shadows.sm,
  },
  dropdownSelected: {
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.primaryLight,
  },
  dropdownText: {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.tertiary,
    flex: 1,
  },
  dropdownTextSelected: {
    color: theme.colors.text.primary,
    fontWeight: '600',
  },
  chevronIcon: {
    width: 20,
    height: 20,
    tintColor: theme.colors.text.secondary,
  },
  chevronIconRotated: {
    transform: [{ rotate: '180deg' }],
  },
  spacer: {
    flex: 1,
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
  continueButtonDisabled: {
    backgroundColor: theme.colors.gray[300],
  },
  continueButtonText: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: '700',
    color: theme.colors.text.inverse,
    marginRight: theme.spacing[2],
  },
  continueButtonTextDisabled: {
    color: theme.colors.text.tertiary,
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
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: theme.colors.backgroundLight,
    borderTopLeftRadius: theme.borderRadius.xl,
    borderTopRightRadius: theme.borderRadius.xl,
    maxHeight: '70%',
    paddingTop: theme.spacing[4],
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing[6],
    paddingBottom: theme.spacing[4],
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border.light,
  },
  modalTitle: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: '700',
    color: theme.colors.text.primary,
  },
  modalCloseButton: {
    width: 32,
    height: 32,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.gray[200],
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalCloseText: {
    fontSize: theme.typography.fontSize.xl,
    color: theme.colors.text.secondary,
    fontWeight: '300',
  },
  dropdownItem: {
    paddingHorizontal: theme.spacing[6],
    paddingVertical: theme.spacing[4],
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border.light,
  },
  dropdownItemText: {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.primary,
  },
});
