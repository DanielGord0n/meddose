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
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const buttonScaleAnim = useRef(new Animated.Value(0.9)).current;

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
    } else {
      // Allow feet/inches format like "5'7" for ft
      const feetInchesText = text.replace(/[^0-9'\"]/g, '');
      if (feetInchesText.length <= 5) {
        setCurrentHeight(feetInchesText);
      }
    }
  };

  const handleUnitChange = (newUnit: 'cm' | 'ft') => {
    if (newUnit !== currentUnit && currentHeight) {
      try {
        const convertedHeight = convertHeight(currentHeight, currentUnit, newUnit);
        setCurrentHeight(convertedHeight);
      } catch (error) {
        // If conversion fails, use default for the new unit
        setCurrentHeight(getDefaultHeight(newUnit));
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

              <TouchableOpacity style={styles.infoButton}>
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

                <TextInput
                  style={[
                    styles.heightInput,
                    !isValid && currentHeight.length > 0 && styles.heightInputError,
                  ]}
                  value={currentHeight}
                  onChangeText={handleHeightChange}
                  placeholder={getPlaceholder()}
                  placeholderTextColor={theme.colors.text.tertiary}
                  keyboardType={currentUnit === 'cm' ? 'decimal-pad' : 'default'}
                  maxLength={currentUnit === 'cm' ? 6 : 5}
                  textAlign="center"
                  selectTextOnFocus
                  returnKeyType="done"
                  onSubmitEditing={Keyboard.dismiss}
                />
                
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
});
