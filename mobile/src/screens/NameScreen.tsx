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
  Alert,
  Dimensions
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { theme, globalStyles } from '../styles/theme';
import { validateName, capitalizeName } from '../../lib/smartDefaults';

interface NameScreenProps {
  value: string;
  onNext: (value: string) => void;
  onBack: () => void;
}

const { width, height } = Dimensions.get('window');

export const NameScreen: React.FC<NameScreenProps> = ({ 
  value, 
  onNext, 
  onBack 
}) => {
  const [inputValue, setInputValue] = useState(value);
  const isValid = validateName(inputValue);

  const handleTextChange = (text: string) => {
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
    
    const formattedName = capitalizeName(inputValue);
    onNext(formattedName);
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={styles.container}>
        <StatusBar style="dark" />
        
        <View style={styles.topSection}>
          <TouchableOpacity style={styles.backButton} onPress={onBack}>
            <Image
              source={require('../../assets/images/chevron-left-5-1-4.png')}
              style={styles.backIcon}
            />
          </TouchableOpacity>
          
          <Text style={styles.questionCounter}>Question 1 of 6</Text>
          <Text style={styles.title}>What is your name?</Text>
          
          <View style={[styles.inputContainer, !isValid && inputValue.length > 0 && styles.inputError]}>
            <TextInput
              style={styles.input}
              placeholder="First name"
              placeholderTextColor="#9b9696"
              value={inputValue}
              onChangeText={handleTextChange}
              autoCapitalize="words"
              autoCorrect={false}
              maxLength={50}
              returnKeyType="done"
              onSubmitEditing={Keyboard.dismiss}
              blurOnSubmit={true}
            />
          </View>
          
          {!isValid && inputValue.length > 0 && (
            <Text style={styles.errorText}>
              Name must be at least 2 characters and contain only letters
            </Text>
          )}
        </View>

        <View style={styles.bottomSection}>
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
    backgroundColor: '#f5f5f5',
    overflow: 'hidden',
  },
  topSection: {
    width: 366,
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
    fontWeight: '600',
    fontSize: 14,
    color: '#00000066',
    textAlign: 'center',
  },
  title: {
    position: 'absolute',
    top: 217,
    left: 29,
    fontWeight: 'bold',
    fontSize: 26,
    color: '#000000',
  },
  inputContainer: {
    position: 'absolute',
    top: 277,
    left: 25,
    width: 341,
    height: 60,
    backgroundColor: '#f5f5f5',
    borderWidth: 1,
    borderColor: '#000000',
    borderRadius: 15,
  },
  input: {
    flex: 1,
    paddingHorizontal: 29,
    paddingVertical: 14,
    fontSize: 20,
    color: '#000000',
  },
  inputError: {
    borderColor: theme.colors.error,
    borderWidth: 2,
  },
  errorText: {
    position: 'absolute',
    top: 345,
    left: 25,
    right: 25,
    fontSize: 14,
    color: theme.colors.error,
    textAlign: 'center',
  },
  bottomSection: {
    position: 'absolute',
    width: 846,
    height: 596,
    top: 437,
    left: -160,
  },
  decorativeShape: {
    position: 'absolute',
    backgroundColor: '#e9f6f2',
    borderRadius: 70,
  },
  shape1: {
    width: 290,
    height: 290,
    top: 258,
    left: 47,
    transform: [{ rotate: '-65.32deg' }],
  },
  shape2: {
    width: 402,
    height: 430,
    top: 38,
    left: 402,
    transform: [{ rotate: '-12.47deg' }],
  },
  nextButton: {
    position: 'absolute',
    width: 338,
    height: 63,
    top: 305,
    left: 185,
    backgroundColor: '#3ba99c',
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  nextButtonDisabled: {
    backgroundColor: '#b4ccc7',
  },
  nextButtonText: {
    fontWeight: 'bold',
    fontSize: 20,
    color: '#ffffff',
  },
  nextButtonTextDisabled: {
    color: '#ffffff',
  },
});
