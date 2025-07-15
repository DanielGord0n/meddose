import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { theme, globalStyles } from '../styles/theme';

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
  const [currentHeight, setCurrentHeight] = useState(height);
  const [currentUnit, setCurrentUnit] = useState(unit);
  const isValid = currentHeight.trim().length > 0 && parseFloat(currentHeight) > 0;

  const handleNext = () => {
    if (isValid) {
      onNext(currentHeight, currentUnit);
    }
  };

  return (
    <View style={styles.container}>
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
        
        {/* Unit toggle */}
        <View style={styles.unitToggleContainer}>
          <TouchableOpacity
            style={[
              styles.unitButton,
              currentUnit === 'cm' && styles.unitButtonActive
            ]}
            onPress={() => setCurrentUnit('cm')}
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
            onPress={() => setCurrentUnit('ft')}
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
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.heightInput}
            value={currentHeight}
            onChangeText={setCurrentHeight}
            keyboardType="numeric"
            placeholder="0"
            placeholderTextColor={theme.colors.gray}
            textAlign="center"
            maxLength={3}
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
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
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
    marginBottom: 40,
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
  heightInput: {
    fontSize: 32,
    fontWeight: 'bold',
    color: theme.colors.black,
    minWidth: 100,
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
