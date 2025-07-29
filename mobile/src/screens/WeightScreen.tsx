import React, { useRef, useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  SafeAreaView,
  Animated,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
  Modal,
} from 'react-native';
import { theme } from '../styles/theme';
import {
  getDefaultWeightUnit,
  validateWeight,
  getWeightValidationMessage,
} from '../../lib/smartDefaults';
import { convertWeight } from '../utils/conversions';

interface WeightScreenProps {
  weight: string;
  unit: 'kg' | 'lbs';
  onNext: (weight: string, unit: 'kg' | 'lbs') => void;
  onBack: () => void;
}

export const WeightScreen: React.FC<WeightScreenProps> = ({
  weight,
  unit,
  onNext,
  onBack,
}) => {
  const [currentWeight, setCurrentWeight] = useState(() => {
    if (!weight || weight.trim() === '') return '';
    const numericWeight = Number(weight);
    return isNaN(numericWeight) ? '' : String(Math.round(numericWeight));
  });
  const [currentUnit, setCurrentUnit] = useState(unit || getDefaultWeightUnit());
  const [showInfoModal, setShowInfoModal] = useState(false);
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const buttonScaleAnim = useRef(new Animated.Value(0.9)).current;

  const isValid = validateWeight(currentWeight, currentUnit);
  const validationMessage = getWeightValidationMessage(currentWeight, currentUnit);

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

  const handleUnitChange = (newUnit: 'kg' | 'lbs') => {
    if (newUnit !== currentUnit && currentWeight) {
      const parsedWeight = Number(currentWeight);
      if (!isNaN(parsedWeight) && parsedWeight > 0) {
        const convertedWeight = convertWeight(parsedWeight, currentUnit, newUnit);
        setCurrentWeight(String(Math.round(convertedWeight)));
      } else {
        setCurrentWeight('');
      }
    }
    setCurrentUnit(newUnit);
  };

  const handleNext = () => {
    if (isValid) {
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
        onNext(currentWeight, currentUnit);
      });
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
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
                  source={require('../../assets/images/chevron-left-5-1-4.png')}
                  style={styles.backIcon}
                />
              </TouchableOpacity>

              <View style={styles.progressContainer}>
                <Text style={styles.questionCounter}>Question 4 of 6</Text>
                <View style={styles.progressBar}>
                  <View style={[styles.progressFill, { width: '67%' }]} />
                </View>
              </View>

              <TouchableOpacity 
                style={styles.infoButton}
                onPress={() => setShowInfoModal(true)}
                activeOpacity={0.7}
              >
                <Image
                  source={require('../../assets/images/info-1-2.png')}
                  style={styles.infoIcon}
                />
              </TouchableOpacity>
            </View>

            {/* Question Section */}
            <View style={styles.questionSection}>
              <Text style={styles.questionTitle}>What is your weight?</Text>
              {validationMessage ? (
                <Text style={styles.validationMessage}>{validationMessage}</Text>
              ) : null}
            </View>

            {/* Weight Input Container */}
            <View style={styles.inputContainer}>
              <View style={styles.weightInputCard}>
                <TextInput
                  style={styles.weightInput}
                  value={currentWeight}
                  onChangeText={(text) => {
                    // Only allow integers, no decimals
                    const numericText = text.replace(/[^0-9]/g, '');
                    setCurrentWeight(numericText.replace(/^0+/, '') || '');
                  }}
                  placeholder=""
                  placeholderTextColor={theme.colors.text.tertiary}
                  keyboardType="numeric"
                  maxLength={4}
                />
                
                <View style={styles.underline} />
                
                {/* Unit Toggle */}
                <View style={styles.unitToggle}>
                  <TouchableOpacity
                    style={[
                      styles.unitButton,
                      currentUnit === 'kg' && styles.unitButtonActive,
                    ]}
                    onPress={() => handleUnitChange('kg')}
                  >
                    <Text
                      style={[
                        styles.unitText,
                        currentUnit === 'kg' && styles.unitTextActive,
                      ]}
                    >
                      kg
                    </Text>
                  </TouchableOpacity>
                  
                  <TouchableOpacity
                    style={[
                      styles.unitButton,
                      currentUnit === 'lbs' && styles.unitButtonActive,
                    ]}
                    onPress={() => handleUnitChange('lbs')}
                  >
                    <Text
                      style={[
                        styles.unitText,
                        currentUnit === 'lbs' && styles.unitTextActive,
                      ]}
                    >
                      lbs
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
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
                  !isValid && styles.continueButtonDisabled,
                ]}
                onPress={handleNext}
                disabled={!isValid}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.continueButtonText,
                    !isValid && styles.continueButtonTextDisabled,
                  ]}
                >
                  Next
                </Text>
              </TouchableOpacity>
            </Animated.View>
          </Animated.View>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>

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
            <Text style={styles.modalTitle}>Question 4 of 6</Text>
            <Text style={styles.modalText}>
              Your weight is essential for calculating proper medication dosages. Most drugs 
              are dosed based on body weight to ensure you receive the right amount for your 
              size, maximizing effectiveness while minimizing the risk of side effects.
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
  keyboardView: {
    flex: 1,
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
    fontSize: theme.typography.fontSize['3xl'],
    fontWeight: '700',
    color: theme.colors.text.primary,
    textAlign: 'center',
    marginBottom: theme.spacing[3],
  },
  questionSubtitle: {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.secondary,
    textAlign: 'center',
  },
  validationMessage: {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.status.warning,
    textAlign: 'center',
    fontStyle: 'italic',
    marginTop: theme.spacing[2],
  },
  inputContainer: {
    alignItems: 'center',
    marginBottom: theme.spacing[8],
  },
  weightInputCard: {
    backgroundColor: theme.colors.backgroundLight,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing[8],
    alignItems: 'center',
    width: '100%',
    maxWidth: 320,
    ...theme.shadows.lg,
  },
  weightInput: {
    fontSize: theme.typography.fontSize['4xl'],
    fontWeight: '700',
    color: theme.colors.text.primary,
    textAlign: 'center',
    minWidth: 150,
    marginBottom: theme.spacing[2],
  },
  underline: {
    width: 120,
    height: 3,
    backgroundColor: theme.colors.primary,
    marginBottom: theme.spacing[6],
    borderRadius: theme.borderRadius.full,
  },
  unitToggle: {
    flexDirection: 'row',
    backgroundColor: theme.colors.gray[100],
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing[1],
    gap: theme.spacing[1],
  },
  unitButton: {
    paddingVertical: theme.spacing[3],
    paddingHorizontal: theme.spacing[6],
    borderRadius: theme.borderRadius.base,
    minWidth: 80,
  },
  unitButtonActive: {
    backgroundColor: theme.colors.primary,
    ...theme.shadows.sm,
  },
  unitText: {
    fontSize: theme.typography.fontSize.base,
    fontWeight: '600',
    color: theme.colors.text.secondary,
    textAlign: 'center',
  },
  unitTextActive: {
    color: theme.colors.text.inverse,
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