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
  getDefaultHeight,
  getDefaultHeightUnit,
  validateHeight,
  convertHeight,
} from '../../lib/smartDefaults';

interface HeightScreenProps {
  height: string;
  unit: 'cm' | 'ft';
  onNext: (height: string, unit: 'cm' | 'ft') => void;
  onBack: () => void;
}

export const HeightScreen: React.FC<HeightScreenProps> = ({
  height,
  unit,
  onNext,
  onBack,
}) => {
  const [currentHeight, setCurrentHeight] = useState(height || getDefaultHeight(unit));
  const [currentUnit, setCurrentUnit] = useState(unit || getDefaultHeightUnit());
  const [showInfoModal, setShowInfoModal] = useState(false);
  const [feet, setFeet] = useState('6');
  const [inches, setInches] = useState('0');
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const buttonScaleAnim = useRef(new Animated.Value(0.9)).current;

  // Initialize feet and inches from height prop
  useEffect(() => {
    if (currentUnit === 'ft' && currentHeight) {
      const match = currentHeight.match(/(\d+)'(\d+)"/);
      if (match) {
        setFeet(match[1] || '6');
        setInches(match[2] || '0');
      }
    }
  }, [currentHeight, currentUnit]);

  // Update currentHeight when feet or inches change
  useEffect(() => {
    if (currentUnit === 'ft') {
      setCurrentHeight(`${feet}'${inches}"`);
    }
  }, [feet, inches, currentUnit]);

  const isValid = validateHeight(currentHeight, currentUnit);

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

  const handleHeightChange = (text: string) => {
    if (currentUnit === 'cm') {
      // Allow only numbers and decimal point for cm
      const numericText = text.replace(/[^0-9.]/g, '');
      if (numericText.length <= 6) {
        setCurrentHeight(numericText);
      }
    }
    // For ft, we handle feet and inches separately
  };

  const handleFeetChange = (text: string) => {
    const numericText = text.replace(/[^0-9]/g, '');
    if (numericText.length <= 1) {
      const feetValue = parseInt(numericText) || 0;
      if (feetValue >= 4 && feetValue <= 8) {
        setFeet(numericText);
      } else if (numericText === '') {
        setFeet('');
      }
    }
  };

  const handleInchesChange = (text: string) => {
    const numericText = text.replace(/[^0-9]/g, '');
    if (numericText.length <= 2) {
      const inchesValue = parseInt(numericText);
      if (inchesValue >= 0 && inchesValue <= 11) {
        setInches(numericText);
      } else if (numericText === '') {
        setInches('');
      }
    }
  };

  const handleUnitChange = (newUnit: 'cm' | 'ft') => {
    if (newUnit !== currentUnit && currentHeight) {
      try {
        const convertedHeight = convertHeight(currentHeight, currentUnit, newUnit);
        setCurrentHeight(convertedHeight);
        
        // If switching to ft, parse the converted value
        if (newUnit === 'ft') {
          const match = convertedHeight.match(/(\d+)'(\d+)"/);
          if (match) {
            setFeet(match[1] || '6');
            setInches(match[2] || '0');
          }
        }
      } catch (error) {
        // If conversion fails, use default for the new unit
        const defaultHeight = getDefaultHeight(newUnit);
        setCurrentHeight(defaultHeight);
        
        if (newUnit === 'ft') {
          setFeet('5');
          setInches('7');
        }
      }
    } else if (newUnit === 'ft' && !currentHeight) {
      // Initialize with default values
      setFeet('5');
      setInches('7');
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
        onNext(currentHeight, currentUnit);
      });
    }
  };

  const getPlaceholder = () => {
    return currentUnit === 'cm' ? '170' : '5\'7"';
  };

  const getHeightRange = () => {
    return currentUnit === 'cm' ? '120-250 cm' : '4\'0" - 8\'11"';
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
                <Text style={styles.questionCounter}>Question 5 of 6</Text>
                <View style={styles.progressBar}>
                  <View style={[styles.progressFill, { width: '83%' }]} />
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
              <Text style={styles.questionTitle}>What is your height?</Text>
              <Text style={styles.questionSubtitle}>
                Enter height between {getHeightRange()}
              </Text>
            </View>

            {/* Height Input Container */}
            <View style={styles.inputContainer}>
              <View style={styles.heightInputCard}>
                {/* Unit Toggle */}
                <View style={styles.unitToggle}>
                  <TouchableOpacity
                    style={[
                      styles.unitButton,
                      currentUnit === 'cm' && styles.unitButtonActive,
                    ]}
                    onPress={() => handleUnitChange('cm')}
                  >
                    <Text
                      style={[
                        styles.unitText,
                        currentUnit === 'cm' && styles.unitTextActive,
                      ]}
                    >
                      cm
                    </Text>
                  </TouchableOpacity>
                  
                  <TouchableOpacity
                    style={[
                      styles.unitButton,
                      currentUnit === 'ft' && styles.unitButtonActive,
                    ]}
                    onPress={() => handleUnitChange('ft')}
                  >
                    <Text
                      style={[
                        styles.unitText,
                        currentUnit === 'ft' && styles.unitTextActive,
                      ]}
                    >
                      ft
                    </Text>
                  </TouchableOpacity>
                </View>

                {currentUnit === 'cm' ? (
                  <TextInput
                    style={[
                      styles.heightInput,
                      !isValid && currentHeight.length > 0 && styles.heightInputError,
                    ]}
                    value={currentHeight}
                    onChangeText={handleHeightChange}
                    placeholder={getPlaceholder()}
                    placeholderTextColor={theme.colors.text.tertiary}
                    keyboardType="decimal-pad"
                    maxLength={6}
                    textAlign="center"
                    selectTextOnFocus
                    returnKeyType="done"
                    onSubmitEditing={Keyboard.dismiss}
                  />
                ) : (
                  <View style={styles.feetInchesContainer}>
                    <View style={styles.feetInputContainer}>
                      <TextInput
                        style={[
                          styles.feetInput,
                          !isValid && styles.heightInputError,
                        ]}
                        value={feet}
                        onChangeText={handleFeetChange}
                        placeholder="5"
                        placeholderTextColor={theme.colors.text.tertiary}
                        keyboardType="numeric"
                        maxLength={1}
                        textAlign="center"
                        selectTextOnFocus
                        returnKeyType="next"
                      />
                      <Text style={styles.unitSymbol}>'</Text>
                    </View>
                    
                    <View style={styles.inchesInputContainer}>
                      <TextInput
                        style={[
                          styles.inchesInput,
                          !isValid && styles.heightInputError,
                        ]}
                        value={inches}
                        onChangeText={handleInchesChange}
                        placeholder="7"
                        placeholderTextColor={theme.colors.text.tertiary}
                        keyboardType="numeric"
                        maxLength={2}
                        textAlign="center"
                        selectTextOnFocus
                        returnKeyType="done"
                        onSubmitEditing={Keyboard.dismiss}
                      />
                      <Text style={styles.unitSymbol}>"</Text>
                    </View>
                  </View>
                )}
                
                <View style={styles.underline} />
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
                  Continue
                </Text>
                <View style={styles.buttonArrow}>
                  <Text style={styles.buttonArrowText}>→</Text>
                </View>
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
            <Text style={styles.modalTitle}>Question 5 of 6</Text>
            <Text style={styles.modalText}>
              Your height is important for calculating body surface area and determining 
              appropriate medication dosages. Many drugs are dosed based on body size 
              to ensure optimal therapeutic effects while minimizing side effects.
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
  inputContainer: {
    alignItems: 'center',
    marginBottom: theme.spacing[8],
  },
  heightInputCard: {
    backgroundColor: theme.colors.backgroundLight,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing[8],
    alignItems: 'center',
    width: '100%',
    maxWidth: 320,
    ...theme.shadows.lg,
  },
  unitToggle: {
    flexDirection: 'row',
    backgroundColor: theme.colors.gray[100],
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing[1],
    gap: theme.spacing[1],
    marginBottom: theme.spacing[6],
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
  heightInput: {
    fontSize: theme.typography.fontSize['4xl'],
    fontWeight: '700',
    color: theme.colors.text.primary,
    textAlign: 'center',
    minWidth: 150,
    marginBottom: theme.spacing[2],
  },
  heightInputError: {
    color: theme.colors.status.error,
  },
  feetInchesContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing[2],
  },
  feetInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: theme.spacing[3],
  },
  inchesInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  feetInput: {
    fontSize: theme.typography.fontSize['4xl'],
    fontWeight: '700',
    color: theme.colors.text.primary,
    textAlign: 'center',
    minWidth: 50,
    marginRight: theme.spacing[1],
  },
  inchesInput: {
    fontSize: theme.typography.fontSize['4xl'],
    fontWeight: '700',
    color: theme.colors.text.primary,
    textAlign: 'center',
    minWidth: 60,
    marginRight: theme.spacing[1],
  },
  unitSymbol: {
    fontSize: theme.typography.fontSize['4xl'],
    fontWeight: '700',
    color: theme.colors.text.primary,
  },
  underline: {
    width: 120,
    height: 3,
    backgroundColor: theme.colors.primary,
    borderRadius: theme.borderRadius.full,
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
