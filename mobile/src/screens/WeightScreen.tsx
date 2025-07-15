import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  Image, 
  Alert,
  Keyboard,
  TouchableWithoutFeedback,
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { theme, globalStyles } from '../styles/theme';
import { 
  getDefaultWeight, 
  getDefaultWeightUnit, 
  validateWeight, 
  convertWeight 
} from '../../lib/smartDefaults';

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
  onBack 
}) => {
  const [currentWeight, setCurrentWeight] = useState(weight || getDefaultWeight(unit));
  const [currentUnit, setCurrentUnit] = useState(unit || getDefaultWeightUnit());
  
  // Validate weight input
  const isValid = validateWeight(currentWeight, currentUnit);
  const weightValue = parseFloat(currentWeight);
  
  // Handle unit conversion
  const handleUnitChange = (newUnit: 'kg' | 'lbs') => {
    if (newUnit !== currentUnit && currentWeight) {
      const convertedWeight = convertWeight(currentWeight, currentUnit, newUnit);
      setCurrentWeight(convertedWeight);
    }
    setCurrentUnit(newUnit);
  };

  const handleWeightChange = (text: string) => {
    // Allow only numbers and decimal point
    const numericText = text.replace(/[^0-9.]/g, '');
    
    // Prevent multiple decimal points
    const parts = numericText.split('.');
    if (parts.length > 2) {
      return;
    }
    
    // Limit to reasonable length
    if (numericText.length <= 6) {
      setCurrentWeight(numericText);
    }
  };

  const handleNext = () => {
    if (!isValid) {
      const minWeight = currentUnit === 'kg' ? '30' : '66';
      const maxWeight = currentUnit === 'kg' ? '300' : '660';
      
      Alert.alert(
        'Invalid Weight',
        `Please enter a weight between ${minWeight} and ${maxWeight} ${currentUnit}.`,
        [{ text: 'OK' }]
      );
      return;
    }
    
    onNext(currentWeight, currentUnit);
  };

  const getWeightRangeText = () => {
    if (currentUnit === 'kg') {
      return '30-300 kg';
    } else {
      return '66-660 lbs';
    }
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.innerContainer}>
          <StatusBar style="dark" />
          
          {/* Top section with question */}
          <View style={styles.topSection}>
        {/* Back button */}
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Image
            source={require('../../assets/images/chevron-left-5-1-4.png')}
            style={styles.backIcon}
          />
        </TouchableOpacity>
        
        {/* Question counter */}
        <Text style={styles.questionCounter}>Question 4 of 6</Text>
        
        {/* Question title */}
        <Text style={styles.title}>What is your weight?</Text>
        
        {/* Weight range helper text */}
        <Text style={styles.helperText}>Enter weight between {getWeightRangeText()}</Text>
        
        {/* Weight input container */}
        <View style={[styles.inputContainer, !isValid && currentWeight.length > 0 && styles.inputContainerError]}>
          <TextInput
            style={[styles.weightInput, !isValid && currentWeight.length > 0 && styles.weightInputError]}
            placeholder={getDefaultWeight(currentUnit)}
            placeholderTextColor={theme.colors.gray}
            value={currentWeight}
            onChangeText={handleWeightChange}
            keyboardType="decimal-pad"
            maxLength={6}
            selectTextOnFocus
            returnKeyType="done"
            onSubmitEditing={Keyboard.dismiss}
            blurOnSubmit={true}
          />
          
          {/* Unit selector */}
          <View style={styles.unitSelector}>
            <TouchableOpacity
              style={[
                styles.unitButton,
                currentUnit === 'kg' && styles.unitButtonActive
              ]}
              onPress={() => handleUnitChange('kg')}
            >
              <Text style={[
                styles.unitText,
                currentUnit === 'kg' && styles.unitTextActive
              ]}>
                kg
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[
                styles.unitButton,
                currentUnit === 'lbs' && styles.unitButtonActive
              ]}
              onPress={() => handleUnitChange('lbs')}
            >
              <Text style={[
                styles.unitText,
                currentUnit === 'lbs' && styles.unitTextActive
              ]}>
                lbs
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Bottom section with decorative elements and next button */}
      <View style={styles.bottomSection}>
        {/* Decorative background shapes */}
        <View style={[styles.decorativeShape, styles.shape1]} />
        <View style={[styles.decorativeShape, styles.shape2]} />
        
        <TouchableOpacity 
          style={[styles.nextButton, !isValid && styles.nextButtonDisabled]} 
          onPress={handleNext}
          disabled={!isValid}
        >
          <Text style={[styles.nextButtonText, !isValid && styles.nextButtonTextDisabled]}>
            Next
          </Text>
        </TouchableOpacity>
      </View>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  innerContainer: {
    flex: 1,
  },
  topSection: {
    height: 426,
    position: 'relative',
  },
  backgroundEllipse: {
    position: 'absolute',
    width: 344,
    height: 426,
    top: 0,
    left: 0,
  },
  backButton: {
    position: 'absolute',
    top: 43,
    left: 12,
    padding: 8,
    zIndex: 2,
  },
  backIcon: {
    width: 31,
    height: 31,
  },
  questionCounter: {
    position: 'absolute',
    top: 49,
    left: 144,
    width: 103,
    ...globalStyles.questionCounter,
    zIndex: 2,
  },
  title: {
    position: 'absolute',
    top: 190,
    left: 29,
    width: 335,
    ...globalStyles.title,
    textAlign: 'center',
    zIndex: 2,
  },
  helperText: {
    position: 'absolute',
    top: 225,
    left: 29,
    width: 335,
    fontSize: 14,
    color: theme.colors.gray,
    textAlign: 'center',
    zIndex: 2,
  },
  inputContainer: {
    position: 'absolute',
    top: 260,
    left: 25,
    width: 341,
    height: 260,
    backgroundColor: theme.colors.background,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  inputContainerError: {
    borderColor: theme.colors.error,
    borderWidth: 2,
  },
  weightInput: {
    fontSize: 32,
    fontWeight: 'bold',
    color: theme.colors.black,
    textAlign: 'center',
    marginBottom: 30,
    minWidth: 100,
    borderBottomWidth: 2,
    borderBottomColor: theme.colors.primary,
    paddingBottom: 8,
  },
  weightInputError: {
    borderBottomColor: theme.colors.error,
    color: theme.colors.error,
  },
  unitSelector: {
    backgroundColor: theme.colors.primary,
    borderRadius: 25,
    flexDirection: 'row',
    padding: 4,
  },
  unitButton: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    minWidth: 50,
    alignItems: 'center',
  },
  unitButtonActive: {
    backgroundColor: theme.colors.white,
  },
  unitText: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.white,
  },
  unitTextActive: {
    color: theme.colors.primary,
  },
  bottomSection: {
    flex: 1,
    position: 'relative',
    justifyContent: 'flex-end',
    paddingBottom: 60,
  },
  decorativeShape: {
    position: 'absolute',
    backgroundColor: '#e9f6f2',
  },
  shape1: {
    width: 290,
    height: 290,
    borderRadius: 70,
    top: 258,
    left: -113,
    transform: [{ rotate: '-65.32deg' }],
  },
  shape2: {
    width: 402,
    height: 430,
    borderRadius: 70,
    top: 38,
    left: 242,
    transform: [{ rotate: '-12.47deg' }],
  },
  nextButton: {
    backgroundColor: theme.colors.primary,
    width: 338,
    height: 63,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    zIndex: 1,
  },
  nextButtonDisabled: {
    backgroundColor: theme.colors.grayLight,
  },
  nextButtonText: {
    color: theme.colors.white,
    fontSize: 20,
    fontWeight: 'bold',
  },
  nextButtonTextDisabled: {
    color: theme.colors.white,
  },
});
