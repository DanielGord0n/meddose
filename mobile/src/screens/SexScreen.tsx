import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { theme, globalStyles } from '../styles/theme';

interface SexScreenProps {
  value: string;
  onNext: (value: string) => void;
  onBack: () => void;
}

const sexOptions = [
  { value: 'male', label: 'Male' },
  { value: 'female', label: 'Female' },
  { value: 'other', label: 'Other' },
];

export const SexScreen: React.FC<SexScreenProps> = ({ 
  value, 
  onNext, 
  onBack 
}) => {
  const [selectedSex, setSelectedSex] = useState(value);
  const isValid = selectedSex.length > 0;

  const handleNext = () => {
    if (isValid) {
      onNext(selectedSex);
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
        <Text style={styles.questionCounter}>Question 2 of 6</Text>
        
        {/* Question title */}
        <Text style={styles.title}>What is your biological sex?</Text>
        
        {/* Sex options */}
        <View style={styles.optionsContainer}>
          {sexOptions.map((option) => (
            <TouchableOpacity
              key={option.value}
              style={[
                styles.optionButton,
                selectedSex === option.value && styles.optionButtonSelected
              ]}
              onPress={() => setSelectedSex(option.value)}
            >
              <Text style={[
                styles.optionText,
                selectedSex === option.value && styles.optionTextSelected
              ]}>
                {option.label}
              </Text>
            </TouchableOpacity>
          ))}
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
    height: 402,
    position: 'relative',
  },
  backButton: {
    position: 'absolute',
    top: 43,
    left: 12,
    padding: 8,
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
  },
  title: {
    position: 'absolute',
    top: 190,
    left: 29,
    width: 335,
    ...globalStyles.title,
    textAlign: 'left',
  },
  optionsContainer: {
    position: 'absolute',
    top: 240,
    left: 25,
    width: 341,
  },
  optionButton: {
    backgroundColor: theme.colors.white,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: 15,
    paddingVertical: 18,
    paddingHorizontal: 24,
    marginVertical: 6,
    alignItems: 'center',
  },
  optionButtonSelected: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  optionText: {
    fontSize: 18,
    color: theme.colors.black,
    fontWeight: '500',
  },
  optionTextSelected: {
    color: theme.colors.white,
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
