import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { theme, globalStyles } from '../styles/theme';

interface NameScreenProps {
  value: string;
  onNext: (value: string) => void;
  onBack: () => void;
}

export const NameScreen: React.FC<NameScreenProps> = ({ 
  value, 
  onNext, 
  onBack 
}) => {
  const [inputValue, setInputValue] = useState(value);
  const isValid = inputValue.trim().length > 0;

  const handleNext = () => {
    if (isValid) {
      onNext(inputValue);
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
        <Text style={styles.questionCounter}>Question 1 of 6</Text>
        
        {/* Question title */}
        <Text style={styles.title}>What is your name?</Text>
        
        {/* Input field */}
        <TextInput
          style={styles.input}
          placeholder="First name"
          placeholderTextColor={theme.colors.gray}
          value={inputValue}
          onChangeText={setInputValue}
          autoCapitalize="words"
          autoCorrect={false}
        />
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
    top: 217,
    left: 29,
    width: 335,
    ...globalStyles.title,
    textAlign: 'left',
  },
  input: {
    position: 'absolute',
    top: 277,
    left: 25,
    width: 341,
    height: 60,
    backgroundColor: theme.colors.background,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: 15,
    paddingHorizontal: 24,
    paddingVertical: 18,
    fontSize: 20,
    color: theme.colors.black,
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
