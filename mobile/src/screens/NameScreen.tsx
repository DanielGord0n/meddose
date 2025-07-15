import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  Image,
  Keyboard,
  TouchableWithoutFeedback,
  Alert
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { theme, globalStyles } from '../styles/theme';
import { validateName, capitalizeName } from '../../lib/smartDefaults';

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
  const isValid = validateName(inputValue);

  const handleTextChange = (text: string) => {
    // Allow only letters, spaces, apostrophes, and hyphens
    const cleanText = text.replace(/[^a-zA-Z\s'-]/g, '');
    setInputValue(cleanText);
  };

  const handleNext = () => {
    if (!isValid) {
      Alert.alert(
        'Invalid Name',
        'Please enter a valid name with at least 2 characters.',
        [{ text: 'OK' }]
      );
      return;
    }
    
    // Capitalize the name properly before passing it on
    const formattedName = capitalizeName(inputValue);
    onNext(formattedName);
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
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
          style={[styles.input, !isValid && inputValue.length > 0 && styles.inputError]}
          placeholder="First name"
          placeholderTextColor={theme.colors.gray}
          value={inputValue}
          onChangeText={handleTextChange}
          autoCapitalize="words"
          autoCorrect={false}
          maxLength={50}
          returnKeyType="done"
          onSubmitEditing={Keyboard.dismiss}
          blurOnSubmit={true}
        />
        
        {!isValid && inputValue.length > 0 && (
          <Text style={styles.errorText}>
            Name must be at least 2 characters and contain only letters
          </Text>
        )}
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
  inputError: {
    borderColor: theme.colors.error,
    borderWidth: 2,
  },
  errorText: {
    position: 'absolute',
    top: 305,
    left: 25,
    right: 25,
    fontSize: 14,
    color: theme.colors.error,
    textAlign: 'center',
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
