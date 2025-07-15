import React, { useState } from 'react';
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
  getDefaultHeight, 
  getDefaultHeightUnit, 
  validateHeight, 
  formatHeight 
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
  onBack 
}) => {
  const [currentHeight, setCurrentHeight] = useState(height || getDefaultHeight(unit));
  const [currentUnit, setCurrentUnit] = useState(unit || getDefaultHeightUnit());
  
  const isValid = validateHeight(currentHeight, currentUnit);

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
    setCurrentUnit(newUnit);
    // Set appropriate default for the new unit
    if (!currentHeight || !validateHeight(currentHeight, currentUnit)) {
      setCurrentHeight(getDefaultHeight(newUnit));
    }
  };

  const handleNext = () => {
    if (!isValid) {
      const format = currentUnit === 'cm' ? '120-250 cm' : '4\'0" - 8\'11"';
      Alert.alert(
        'Invalid Height',
        `Please enter a valid height in format: ${format}`,
        [{ text: 'OK' }]
      );
      return;
    }
    
    onNext(currentHeight, currentUnit);
  };

  const getPlaceholder = () => {
    return currentUnit === 'cm' ? '170' : '5\'7"';
  };

  const getHelperText = () => {
    return currentUnit === 'cm' ? 'Enter height in cm (120-250)' : 'Enter height as 5\'7"';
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
        <Text style={styles.questionCounter}>Question 5 of 6</Text>
        
        {/* Question title */}
        <Text style={styles.title}>What is your height?</Text>
        
        {/* Helper text */}
        <Text style={styles.helperText}>{getHelperText()}</Text>
        
        {/* Unit toggle */}
        <View style={styles.unitToggleContainer}>
          <TouchableOpacity
            style={[
              styles.unitButton,
              currentUnit === 'cm' && styles.unitButtonActive
            ]}
            onPress={() => handleUnitChange('cm')}
          >
            <Text style={[
              styles.unitText,
              currentUnit === 'cm' && styles.unitTextActive
            ]}>
              cm
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[
              styles.unitButton,
              currentUnit === 'ft' && styles.unitButtonActive
            ]}
            onPress={() => handleUnitChange('ft')}
          >
            <Text style={[
              styles.unitText,
              currentUnit === 'ft' && styles.unitTextActive
            ]}>
              ft
            </Text>
          </TouchableOpacity>
        </View>
        
        {/* Height input */}
        <View style={[styles.inputContainer, !isValid && currentHeight.length > 0 && styles.inputContainerError]}>
          <TextInput
            style={[styles.heightInput, !isValid && currentHeight.length > 0 && styles.heightInputError]}
            value={currentHeight}
            onChangeText={handleHeightChange}
            keyboardType={currentUnit === 'cm' ? 'decimal-pad' : 'default'}
            placeholder={getPlaceholder()}
            placeholderTextColor={theme.colors.gray}
            textAlign="center"
            maxLength={currentUnit === 'cm' ? 6 : 5}
            selectTextOnFocus
            returnKeyType="done"
            onSubmitEditing={Keyboard.dismiss}
            blurOnSubmit={true}
          />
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
    paddingHorizontal: 25,
    paddingTop: 60,
    paddingBottom: 40,
  },
  backButton: {
    position: 'absolute',
    top: 60,
    left: 25,
    zIndex: 10,
  },
  backIcon: {
    width: 31,
    height: 31,
  },
  questionCounter: {
    ...globalStyles.questionCounter,
    textAlign: 'center',
    marginBottom: 40,
  },
  title: {
    ...globalStyles.title,
    marginBottom: 20,
  },
  helperText: {
    fontSize: 14,
    color: theme.colors.gray,
    textAlign: 'center',
    marginBottom: 30,
  },
  unitToggleContainer: {
    flexDirection: 'row',
    backgroundColor: '#e5e7eb',
    borderRadius: 25,
    padding: 2,
    alignSelf: 'center',
    marginBottom: 40,
  },
  unitButton: {
    paddingHorizontal: 30,
    paddingVertical: 8,
    borderRadius: 25,
  },
  unitButtonActive: {
    backgroundColor: theme.colors.primary,
  },
  unitText: {
    fontSize: 15,
    fontWeight: '500',
    color: '#8f8f8f',
  },
  unitTextActive: {
    color: theme.colors.white,
  },
  inputContainer: {
    alignItems: 'center',
    backgroundColor: theme.colors.background,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: 15,
    paddingVertical: 60,
    marginHorizontal: 25,
  },
  inputContainerError: {
    borderColor: theme.colors.error,
    borderWidth: 2,
  },
  heightInput: {
    fontSize: 32,
    fontWeight: 'bold',
    color: theme.colors.black,
    minWidth: 100,
  },
  heightInputError: {
    color: theme.colors.error,
  },
  bottomSection: {
    flex: 1,
    position: 'relative',
    justifyContent: 'flex-end',
    paddingBottom: 40,
  },
  decorativeShape: {
    position: 'absolute',
    backgroundColor: theme.colors.primaryLight,
  },
  shape1: {
    width: 290,
    height: 290,
    borderRadius: 70,
    bottom: 100,
    left: -50,
    transform: [{ rotate: '-65deg' }],
  },
  shape2: {
    width: 402,
    height: 430,
    borderRadius: 70,
    bottom: 50,
    right: -100,
    transform: [{ rotate: '-12deg' }],
  },
  nextButton: {
    ...globalStyles.button,
    marginBottom: 20,
  },
  nextButtonDisabled: {
    ...globalStyles.buttonDisabled,
  },
  nextButtonText: {
    ...globalStyles.buttonText,
  },
  nextButtonTextDisabled: {
    color: theme.colors.white,
  },
});
