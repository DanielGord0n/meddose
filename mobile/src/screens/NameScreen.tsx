import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Animated,
  Keyboard,
  Image,
} from 'react-native';
import { validateName, capitalizeName } from '../../lib/smartDefaults';
import { theme, globalStyles } from '../styles/theme';

interface NameScreenProps {
  value: string;
  onNext: (name: string) => void;
  onBack: () => void;
}

export const NameScreen: React.FC<NameScreenProps> = ({
  value,
  onNext,
  onBack,
}) => {
  const [name, setName] = useState(value || '');
  const [error, setError] = useState('');
  const [isValid, setIsValid] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const shakeAnim = useRef(new Animated.Value(0)).current;
  const inputRef = useRef<TextInput>(null);

  useEffect(() => {
    // Entry animation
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
    ]).start();

    // Auto-focus input after animation
    const timer = setTimeout(() => {
      inputRef.current?.focus();
    }, 600);

    return () => clearTimeout(timer);
  }, []);

  const validateInput = (text: string) => {
    if (!text.trim()) {
      setError('');
      setIsValid(false);
      return;
    }

    if (text.trim().length < 2) {
      setError('Name must be at least 2 characters');
      setIsValid(false);
      return;
    }

    if (!validateName(text)) {
      setError('Please enter a valid name (letters, spaces, apostrophes, and hyphens only)');
      setIsValid(false);
      return;
    }

    setError('');
    setIsValid(true);
  };

  const handleNameChange = (text: string) => {
    setName(text);
    validateInput(text);
  };

  const handleNext = () => {
    if (!isValid) {
      // Shake animation for invalid input
      Animated.sequence([
        Animated.timing(shakeAnim, {
          toValue: 10,
          duration: 100,
          useNativeDriver: true,
        }),
        Animated.timing(shakeAnim, {
          toValue: -10,
          duration: 100,
          useNativeDriver: true,
        }),
        Animated.timing(shakeAnim, {
          toValue: 10,
          duration: 100,
          useNativeDriver: true,
        }),
        Animated.timing(shakeAnim, {
          toValue: 0,
          duration: 100,
          useNativeDriver: true,
        }),
      ]).start();
      
      inputRef.current?.focus();
      return;
    }

    Keyboard.dismiss();
    const capitalizedName = capitalizeName(name);
    onNext(capitalizedName);
  };

  return (
    <SafeAreaView style={styles.container}>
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
          <TouchableOpacity onPress={onBack} style={styles.backButton}>
            <Image
              source={require('../../assets/images/chevron-left-5-1-4.png')}
              style={styles.backIcon}
            />
          </TouchableOpacity>
          <Text style={styles.progressText}>Question 1 of 8</Text>
        </View>

        {/* Main Content */}
        <View style={styles.mainContent}>
          <View style={styles.titleSection}>
            <Text style={styles.title}>What's your name?</Text>
            <Text style={styles.subtitle}>
              We'll use this to personalize your experience and create your health profile.
            </Text>
          </View>

          {/* Input Section */}
          <Animated.View
            style={[
              styles.inputSection,
              {
                transform: [{ translateX: shakeAnim }],
              },
            ]}
          >
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>First Name</Text>
              <TextInput
                ref={inputRef}
                style={[
                  styles.input,
                  isFocused && styles.inputFocused,
                  error && styles.inputError,
                  isValid && !error && styles.inputValid,
                ]}
                value={name}
                onChangeText={handleNameChange}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                placeholder="Enter your first name"
                placeholderTextColor={theme.colors.text.tertiary}
                autoCapitalize="words"
                autoCorrect={false}
                autoComplete="off"
                textContentType="none"
                importantForAutofill="no"
                returnKeyType="next"
                onSubmitEditing={handleNext}
              />
              
              {/* Error Message */}
              {error && (
                <Animated.View style={styles.errorContainer}>
                  <Text style={styles.errorText}>{error}</Text>
                </Animated.View>
              )}
              
              {/* Success Indicator */}
              {isValid && !error && (
                <Animated.View style={styles.successContainer}>
                  <Text style={styles.successText}>✓ Looks good!</Text>
                </Animated.View>
              )}
            </View>
          </Animated.View>

          {/* Helper Text */}
          <View style={styles.helperSection}>
            <Text style={styles.helperText}>
              Your name will be used to personalize your dosage recommendations and create a secure health profile.
            </Text>
          </View>
        </View>

        {/* Decorative Elements */}
        <View style={styles.decorativeContainer}>
          <View style={[styles.decorativeShape, styles.shape1]} />
          <View style={[styles.decorativeShape, styles.shape2]} />
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <TouchableOpacity
            style={[
              styles.nextButton,
              !isValid && styles.nextButtonDisabled,
            ]}
            onPress={handleNext}
            disabled={!isValid}
          >
            <Text style={styles.nextButtonText}>Next</Text>
          </TouchableOpacity>
        </View>
      </Animated.View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    flex: 1,
    paddingHorizontal: theme.spacing[6],
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: theme.spacing[4],
    marginBottom: theme.spacing[6],
  },
  backButton: {
    padding: theme.spacing[2],
  },
  backIcon: {
    width: 24,
    height: 24,
    tintColor: theme.colors.primary,
  },
  progressText: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text.tertiary,
    fontWeight: '500',
  },
  mainContent: {
    flex: 1,
    justifyContent: 'center',
    zIndex: 2,
  },
  titleSection: {
    marginBottom: theme.spacing[10],
    alignItems: 'center',
  },
  title: {
    fontSize: theme.typography.fontSize['4xl'],
    fontWeight: '700',
    color: theme.colors.text.primary,
    textAlign: 'center',
    marginBottom: theme.spacing[4],
  },
  subtitle: {
    fontSize: theme.typography.fontSize.lg,
    color: theme.colors.text.secondary,
    textAlign: 'center',
    lineHeight: theme.typography.fontSize.lg * theme.typography.lineHeight.relaxed,
    paddingHorizontal: theme.spacing[4],
  },
  inputSection: {
    marginBottom: theme.spacing[8],
  },
  inputContainer: {
    marginBottom: theme.spacing[4],
  },
  inputLabel: {
    fontSize: theme.typography.fontSize.base,
    fontWeight: '600',
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[2],
  },
  input: {
    backgroundColor: theme.colors.backgroundLight,
    borderWidth: 2,
    borderColor: theme.colors.border.light,
    borderRadius: theme.borderRadius.lg,
    paddingVertical: theme.spacing[5],
    paddingHorizontal: theme.spacing[5],
    fontSize: theme.typography.fontSize.lg,
    color: theme.colors.text.primary,
    ...theme.shadows.sm,
  },
  inputFocused: {
    borderColor: theme.colors.primary,
    ...theme.shadows.base,
  },
  inputError: {
    borderColor: theme.colors.status.error,
  },
  inputValid: {
    borderColor: theme.colors.status.success,
  },
  errorContainer: {
    marginTop: theme.spacing[2],
  },
  errorText: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.status.error,
    fontWeight: '500',
  },
  successContainer: {
    marginTop: theme.spacing[2],
  },
  successText: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.status.success,
    fontWeight: '500',
  },
  helperSection: {
    paddingHorizontal: theme.spacing[4],
  },
  helperText: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text.tertiary,
    textAlign: 'center',
    lineHeight: theme.typography.fontSize.sm * theme.typography.lineHeight.relaxed,
  },
  decorativeContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 400,
    zIndex: 1,
  },
  decorativeShape: {
    position: 'absolute',
    backgroundColor: theme.colors.primaryLight,
    borderRadius: theme.borderRadius['3xl'],
    opacity: 0.3,
  },
  shape1: {
    width: 200,
    height: 200,
    bottom: 100,
    left: -50,
    transform: [{ rotate: '-25deg' }],
  },
  shape2: {
    width: 250,
    height: 300,
    bottom: 50,
    right: -80,
    transform: [{ rotate: '15deg' }],
  },
  footer: {
    paddingVertical: theme.spacing[6],
    zIndex: 3,
  },
  nextButton: {
    backgroundColor: theme.colors.primary,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: theme.spacing[5],
    borderRadius: theme.borderRadius.xl,
    ...theme.shadows.lg,
  },
  nextButtonDisabled: {
    backgroundColor: theme.colors.gray[400],
    ...theme.shadows.sm,
  },
  nextButtonText: {
    fontSize: theme.typography.fontSize.xl,
    fontWeight: '700',
    color: theme.colors.text.inverse,
    marginRight: theme.spacing[2],
  },
  nextButtonArrow: {
    fontSize: theme.typography.fontSize.lg,
    color: theme.colors.text.inverse,
    fontWeight: '600',
  },
});
