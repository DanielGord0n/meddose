import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, Animated, Image, Modal } from 'react-native';
import { theme } from '../../styles/theme';

interface SleepStepProps {
  value: string;
  onNext: (sleep: string) => void;
  onBack: () => void;
  stepNumber: number;
  totalSteps: number;
}

const options = [
  { value: 'well_rested', label: 'I slept well and feel rested' },
  { value: 'not_best', label: 'I slept but not the best' },
  { value: 'poor_tired', label: 'I had poor sleep and feel tired' },
];

export const SleepStep: React.FC<SleepStepProps> = ({ value, onNext, onBack, stepNumber, totalSteps }) => {
  const [selected, setSelected] = useState(value || '');
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const [showInfoModal, setShowInfoModal] = useState(false);
  
  useEffect(() => {
  Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }).start();
  }, []);
  
  return (
  <SafeAreaView style={styles.container}>
  <Animated.View style={[styles.content, { opacity: fadeAnim }]}> 
  <View style={styles.header}>
  <TouchableOpacity style={styles.backButton} onPress={onBack}>
  <Image source={require('../../../assets/images/chevron-left-5-1-4.png')} style={styles.backIcon} />
  </TouchableOpacity>
  <View style={styles.progressContainer}>
  <Text style={styles.questionCounter}>Question {stepNumber} of {totalSteps}</Text>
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

        <View style={styles.questionSection}>
          <Text style={styles.questionTitle}>How did you sleep last night?</Text>
        </View>

        <View style={styles.optionsContainer}>
          {options.map((option) => (
            <TouchableOpacity
              key={option.value}
              style={[styles.optionButton, selected === option.value && styles.optionButtonSelected]}
              onPress={() => setSelected(option.value)}
            >
              <Text style={[styles.optionText, selected === option.value && styles.optionTextSelected]}>
                {option.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.spacer} />

        <TouchableOpacity
          style={[styles.continueButton, !selected && styles.continueButtonDisabled]}
          onPress={() => selected && onNext(selected)}
          disabled={!selected}
        >
          <Text style={[styles.continueButtonText, !selected && styles.continueButtonTextDisabled]}>Next</Text>
        </TouchableOpacity>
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
            <Text style={styles.modalTitle}>Sleep Info</Text>
            <Text style={styles.modalText}>
              Sleep quality can reflect your overall health and impact how your body handles medication, especially if sleep is irregular.
            </Text>
          </View>
        </TouchableOpacity>
      </Modal>
      </Animated.View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  content: { flex: 1, paddingHorizontal: theme.spacing[6] },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: theme.spacing[4], marginBottom: theme.spacing[8] },
  backButton: { width: 40, height: 40, borderRadius: theme.borderRadius.base, backgroundColor: theme.colors.backgroundLight, justifyContent: 'center', alignItems: 'center' },
  backIcon: { width: 20, height: 20, tintColor: theme.colors.text.primary },
  progressContainer: { flex: 1, alignItems: 'center', paddingHorizontal: theme.spacing[4] },
  questionCounter: { fontSize: theme.typography.fontSize.sm, fontWeight: '600', color: theme.colors.text.secondary, marginBottom: theme.spacing[2] },
  progressBar: { width: '100%', height: 4, backgroundColor: theme.colors.gray[200], borderRadius: theme.borderRadius.full },
  progressFill: { height: '100%', backgroundColor: theme.colors.primary, borderRadius: theme.borderRadius.full },
  infoButton: { width: 40, height: 40, borderRadius: theme.borderRadius.base, backgroundColor: theme.colors.backgroundLight, justifyContent: 'center', alignItems: 'center' },
  infoIcon: { width: 20, height: 20, tintColor: theme.colors.text.secondary },
  // Modal styles (copied for consistency)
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
  questionSection: { alignItems: 'center', marginBottom: theme.spacing[10] },
  questionTitle: { fontSize: theme.typography.fontSize['2xl'], fontWeight: '700', color: theme.colors.text.primary, textAlign: 'center' },
  optionsContainer: { gap: theme.spacing[4], marginBottom: theme.spacing[8] },
  optionButton: { backgroundColor: theme.colors.backgroundLight, borderRadius: theme.borderRadius.lg, borderWidth: 2, borderColor: theme.colors.border.light, paddingVertical: theme.spacing[5], paddingHorizontal: theme.spacing[6], alignItems: 'center' },
  optionButtonSelected: { backgroundColor: theme.colors.primary, borderColor: theme.colors.primary },
  optionText: { fontSize: theme.typography.fontSize.base, fontWeight: '600', color: theme.colors.text.secondary, textAlign: 'center' },
  optionTextSelected: { color: theme.colors.text.inverse },
  spacer: { flex: 1 },
  continueButton: { backgroundColor: theme.colors.primary, borderRadius: theme.borderRadius.lg, paddingVertical: theme.spacing[5], alignItems: 'center', marginBottom: theme.spacing[8] },
  continueButtonDisabled: { backgroundColor: theme.colors.gray[300] },
  continueButtonText: { fontSize: theme.typography.fontSize.lg, fontWeight: '700', color: theme.colors.text.inverse },
  continueButtonTextDisabled: { color: theme.colors.text.tertiary },
});
