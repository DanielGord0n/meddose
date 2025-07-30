import React, { useState } from 'react';
import { Modal } from 'react-native';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Image,
  ScrollView,
  TextInput,
} from 'react-native';
import { theme } from '../../styles/theme';
import { getMedicationsByCategory } from '../../../lib/medications';

interface MedicationSelectionStepProps {
  selectedValue: string;
  onNext: (value: string) => void;
  onBack: () => void;
  stepNumber: number;
  totalSteps: number;
}

export const MedicationSelectionStep: React.FC<MedicationSelectionStepProps> = ({
  selectedValue,
  onNext,
  onBack,
  stepNumber,
  totalSteps,
}) => {
  const [selectedMedication, setSelectedMedication] = useState(selectedValue);
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [customMedication, setCustomMedication] = useState('');
  const [showInfoModal, setShowInfoModal] = useState(false);

  const medicationsByCategory = getMedicationsByCategory();

  const handleMedicationSelect = (medication: string) => {
    setSelectedMedication(medication);
    setShowCustomInput(false);
    setCustomMedication('');
  };

  const handleCustomMedicationSubmit = () => {
    if (customMedication.trim()) {
      setSelectedMedication(customMedication.trim());
      setShowCustomInput(false);
    }
  };

  const handleNext = () => {
    if (selectedMedication) {
      onNext(selectedMedication);
    }
  };

  const renderCategorySection = (categoryName: string, medications: string[]) => {
    // Skip rendering 'Other' category as it's now handled separately
    if (categoryName === 'Other') return null;
    
    return (
      <View key={categoryName} style={styles.categorySection}>
        <Text style={styles.categoryTitle}>{categoryName}</Text>
        <View style={styles.medicationsGrid}>
          {medications.map((medication) => (
            <TouchableOpacity
              key={medication}
              style={[
                styles.medicationButton,
                selectedMedication === medication && styles.selectedMedicationButton,
              ]}
              onPress={() => handleMedicationSelect(medication)}
            >
              <Text
                style={[
                  styles.medicationText,
                  selectedMedication === medication && styles.selectedMedicationText,
                ]}
              >
                {medication}
              </Text>
              {selectedMedication === medication && (
                <View style={styles.checkmark}>
                  <Text style={styles.checkmarkText}>✓</Text>
                </View>
              )}
            </TouchableOpacity>
          ))}
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={onBack}>
            <Image
              source={require('../../../assets/images/chevron-left-5-1-4.png')}
              style={styles.backIcon}
            />
          </TouchableOpacity>

          <View style={styles.progressContainer}>
            <Text style={styles.progressText}>Question {stepNumber} of {totalSteps}</Text>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${(stepNumber / totalSteps) * 100}%` }]} />
            </View>
          </View>

          <TouchableOpacity 
            style={styles.infoButton}
            onPress={() => setShowInfoModal(true)}
            activeOpacity={0.7}
          >
            <Image
              source={require('../../../assets/images/info-1-2.png')}
              style={styles.infoIcon}
            />
          </TouchableOpacity>
        </View>

        {/* Question */}
        <Text style={styles.questionText}>
          Which medication would you like to add?
        </Text>

        {/* Content */}
        {showCustomInput ? (
          <View style={styles.customInputContainer}>
            <Text style={styles.customInputLabel}>Enter medication name:</Text>
            <TextInput
              style={styles.customInput}
              value={customMedication}
              onChangeText={setCustomMedication}
              placeholder="Type medication name..."
              placeholderTextColor={theme.colors.text.tertiary}
              autoFocus
              onSubmitEditing={handleCustomMedicationSubmit}
            />
            <TouchableOpacity
              style={styles.backToCategoriesButton}
              onPress={() => setShowCustomInput(false)}
            >
              <Text style={styles.backToCategoriesText}>← Back to categories</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
            <View style={styles.categoriesContainer}>
              {/* Custom medication option at the top */}
              <View style={styles.categorySection}>
                <TouchableOpacity
                  style={[
                    styles.medicationButton,
                    styles.customMedicationButton
                  ]}
                  onPress={() => setShowCustomInput(true)}
                >
                  <Text style={[styles.medicationText, styles.customMedicationText]}>Enter custom medication...</Text>
                </TouchableOpacity>
              </View>

              {Object.entries(medicationsByCategory).map(([category, medications]) =>
                renderCategorySection(category, medications as string[])
              )}
            </View>
          </ScrollView>
        )}

        {/* Next Button */}
        <TouchableOpacity
          style={[
            styles.nextButton,
            !selectedMedication && styles.disabledButton,
          ]}
          onPress={handleNext}
          disabled={!selectedMedication}
        >
          <Text
            style={[
              styles.nextButtonText,
              !selectedMedication && styles.disabledButtonText,
            ]}
          >
            Next
          </Text>
        </TouchableOpacity>
      </View>

      {/* Info Modal */}
      <Modal
        visible={showInfoModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowInfoModal(false)}
      >
        <TouchableOpacity 
          style={styles.modalOverlay}
          onPress={() => setShowInfoModal(false)}
          activeOpacity={1}
        >
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Medication Selection Info</Text>
            <Text style={styles.modalText}>
              Different medications require different dosing rules. Selecting one helps us tailor the calculation specifically to that drug.
            </Text>
          </View>
        </TouchableOpacity>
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
    paddingVertical: theme.spacing[4],
    marginBottom: theme.spacing[6],
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: theme.borderRadius.base,
    backgroundColor: theme.colors.backgroundLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: {
    width: 24,
    height: 24,
    tintColor: theme.colors.text.primary,
  },
  progressContainer: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: theme.spacing[4],
  },
  progressText: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text.secondary,
    marginBottom: theme.spacing[2],
    fontWeight: '500',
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
  },
  infoIcon: {
    width: 20,
    height: 20,
    tintColor: theme.colors.text.secondary,
  },
  questionText: {
    fontSize: theme.typography.fontSize['2xl'],
    fontWeight: '700',
    color: theme.colors.text.primary,
    textAlign: 'center',
    lineHeight: 32,
    marginBottom: theme.spacing[8],
  },
  scrollView: {
    flex: 1,
    marginBottom: theme.spacing[6],
  },
  categoriesContainer: {
    paddingBottom: theme.spacing[4],
  },
  categorySection: {
    marginBottom: theme.spacing[6],
  },
  categoryTitle: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: '700',
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[4],
    paddingLeft: theme.spacing[2],
  },
  medicationsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing[3],
  },
  medicationButton: {
    backgroundColor: theme.colors.backgroundLight,
    paddingVertical: theme.spacing[3],
    paddingHorizontal: theme.spacing[4],
    borderRadius: theme.borderRadius.lg,
    borderWidth: 2,
    borderColor: theme.colors.border.light,
    minWidth: '45%',
    flexGrow: 1,
    flexShrink: 0,
    flexBasis: 0,
    position: 'relative',
  },
  selectedMedicationButton: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  medicationText: {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.primary,
    textAlign: 'center',
    fontWeight: '500',
  },
  selectedMedicationText: {
    color: '#ffffff',
    fontWeight: '600',
  },
  checkmark: {
    position: 'absolute',
    top: -2,
    right: -2,
    backgroundColor: '#ffffff',
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkmarkText: {
    color: theme.colors.primary,
    fontSize: 12,
    fontWeight: 'bold',
  },
  customInputContainer: {
    padding: theme.spacing[4],
  },
  customInputLabel: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: '600',
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[4],
  },
  customInput: {
    backgroundColor: theme.colors.backgroundLight,
    borderRadius: theme.borderRadius.lg,
    paddingVertical: theme.spacing[4],
    paddingHorizontal: theme.spacing[6],
    fontSize: theme.typography.fontSize.lg,
    color: theme.colors.text.primary,
    borderWidth: 2,
    borderColor: theme.colors.border.light,
    marginBottom: theme.spacing[4],
  },
  backToCategoriesButton: {
    alignSelf: 'flex-start',
  },
  backToCategoriesText: {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.primary,
    fontWeight: '600',
  },
  nextButton: {
    backgroundColor: theme.colors.primary,
    paddingVertical: theme.spacing[4],
    paddingHorizontal: theme.spacing[8],
    borderRadius: theme.borderRadius.lg,
    alignItems: 'center',
    marginBottom: theme.spacing[6],
  },
  disabledButton: {
    backgroundColor: theme.colors.gray[300],
  },
  nextButtonText: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: '700',
    color: '#ffffff',
  },
  disabledButtonText: {
    color: theme.colors.text.tertiary,
  },
  customMedicationButton: {
    backgroundColor: theme.colors.backgroundLight,
    borderColor: theme.colors.primary,
    borderWidth: 2,
    borderStyle: 'dashed',
  },
  customMedicationText: {
    color: theme.colors.primary,
    fontWeight: '600',
  },
  // Modal styles (copied from SexScreen for consistency)
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  modalContent: {
    backgroundColor: '#6b6b6b',
    borderRadius: 12,
    padding: 20,
    maxWidth: '90%',
    minWidth: '80%',
  },
  modalTitle: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 15,
  },
  modalText: {
    color: '#ffffff',
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'left',
  },
});
