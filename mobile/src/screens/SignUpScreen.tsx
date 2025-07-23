import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  SafeAreaView,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { theme } from '../styles/theme';
import { authAPI } from '../utils/auth';

interface SignUpScreenProps {
  onSignUpSuccess: () => void;
  onBack: () => void;
  onLogin: () => void;
  onUpdateFormData: (field: string, value: string) => void;
  onShowTerms?: () => void;
  onShowPrivacy?: () => void;
}

export const SignUpScreen: React.FC<SignUpScreenProps> = ({
  onSignUpSuccess,
  onBack,
  onLogin,
  onUpdateFormData,
  onShowTerms,
  onShowPrivacy,
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Password strength indicators
  const getPasswordStrength = (pwd: string) => {
    let strength = 0;
    const checks = {
      length: pwd.length >= 8,
      hasUpper: /[A-Z]/.test(pwd),
      hasLower: /[a-z]/.test(pwd),
      hasNumber: /\d/.test(pwd),
      hasSpecial: /[!@#$%^&*(),.?":{}|<>]/.test(pwd),
    };
    strength = Object.values(checks).filter(Boolean).length;
    return { strength, checks };
  };

  const { strength, checks } = getPasswordStrength(password);
  const strengthText = strength < 2 ? 'Weak' : strength < 4 ? 'Medium' : 'Strong';
  const strengthColor = strength < 2 ? '#ef4444' : strength < 4 ? '#f59e0b' : '#10b981';

  const handleSignUp = async () => {
    if (!email || !password || !confirmPassword) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }
    if (strength < 3) {
      Alert.alert('Error', 'Password is too weak. Please choose a stronger password.');
      return;
    }
    setLoading(true);
    try {
      onUpdateFormData('email', email);
      onUpdateFormData('password', password);
      // Call backend signup API with only email and password
      const res = await authAPI.initialSignUp({
        email,
        password
      });
      setLoading(false);
      if (res.success) {
        onSignUpSuccess(); // Go to verification screen
      } else {
        Alert.alert('Error', res.message || 'Signup failed');
      }
    } catch (error: any) {
      setLoading(false);
      Alert.alert('Error', error.message || 'Signup failed');
      console.error('Sign up error:', error);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled">
          <View style={styles.header}>
            <TouchableOpacity style={styles.backButton} onPress={onBack}>
              <Image
                source={require('../../assets/images/chevron-left-2-2-1.png')}
                style={styles.backIcon}
              />
            </TouchableOpacity>
            <Image
              source={require('../../assets/images/aptamer-logo-removebg-preview-1.png')}
              style={styles.headerLogo}
              resizeMode="contain"
            />
          </View>

          <View style={styles.content}>
            <Text style={styles.title}>Create your account</Text>
            <Text style={styles.subtitle}>
              Get started — just two more simple steps and you're in!
            </Text>

            <View style={styles.form}>
              <View style={styles.inputContainer}>
                <Text style={styles.label}>Email</Text>
                <TextInput
                  style={styles.input}
                  value={email}
                  onChangeText={setEmail}
                  placeholder="Enter your email"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  autoComplete="off"
                  textContentType="none"
                  importantForAutofill="no"
                  placeholderTextColor="#aaa"
                />
              </View>

              <View style={styles.inputContainer}>
                <Text style={styles.label}>Password</Text>
                <View style={styles.passwordContainer}>
                  <TextInput
                    style={styles.passwordInput}
                    value={password}
                    onChangeText={setPassword}
                    placeholder="Enter your password"
                    secureTextEntry={!showPassword}
                    autoComplete="off"
                    textContentType="none"
                    importantForAutofill="no"
                    placeholderTextColor="#aaa"
                  />
                  <TouchableOpacity
                    style={styles.eyeButton}
                    onPress={() => setShowPassword(!showPassword)}
                  >
                    <Text style={styles.eyeText}>{showPassword ? '🙈' : '👁️'}</Text>
                  </TouchableOpacity>
                </View>
                {/* Password strength indicator */}
                {password.length > 0 && (
                  <View style={styles.strengthContainer}>
                    <View style={[styles.strengthBar, { backgroundColor: strengthColor, width: `${(strength / 5) * 100}%` }]} />
                    <Text style={[styles.strengthText, { color: strengthColor }]}>{strengthText}</Text>
                  </View>
                )}
                {/* Password requirements */}
                {password.length > 0 && (
                  <View style={styles.requirementsContainer}>
                    <Text style={[styles.requirement, checks.length && styles.requirementMet]}>
                      ○ Is a minimum of 8 characters
                    </Text>
                    <Text style={[styles.requirement, checks.hasUpper && checks.hasLower && styles.requirementMet]}>
                      ○ Has Uppercase and lowercase letters
                    </Text>
                    <Text style={[styles.requirement, checks.hasNumber && styles.requirementMet]}>
                      ○ Has numbers
                    </Text>
                    <Text style={[styles.requirement, checks.hasSpecial && styles.requirementMet]}>
                      ○ Has special characters
                    </Text>
                  </View>
                )}
              </View>

              <View style={styles.inputContainer}>
                <Text style={styles.label}>Confirm Password</Text>
                <View style={styles.passwordContainer}>
                  <TextInput
                    style={styles.passwordInput}
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                    placeholder="Confirm your password"
                    secureTextEntry={!showConfirmPassword}
                    placeholderTextColor="#aaa"
                  />
                  <TouchableOpacity
                    style={styles.eyeButton}
                    onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    <Text style={styles.eyeText}>{showConfirmPassword ? '🙈' : '👁️'}</Text>
                  </TouchableOpacity>
                </View>
              </View>

              <TouchableOpacity
                style={[styles.signUpButton, loading && styles.signUpButtonDisabled]}
                onPress={handleSignUp}
                disabled={loading}
                activeOpacity={0.85}
              >
                {loading ? (
                  <ActivityIndicator color={theme.colors.text.inverse} />
                ) : (
                  <Text style={styles.signUpButtonText}>Create account</Text>
                )}
              </TouchableOpacity>

              <View style={styles.termsContainer}>
                <Text style={styles.termsText}>
                  By signing in, you agree to the{' '}
                  <Text style={styles.termsLink} onPress={onShowTerms}>Terms of Service</Text> and{' '}
                  <Text style={styles.termsLink} onPress={onShowPrivacy}>Privacy Policy</Text>
                </Text>
              </View>

              <TouchableOpacity style={styles.loginButton} onPress={onLogin} activeOpacity={0.85}>
                <Text style={styles.loginText}>
                  Already have an account? <Text style={styles.loginLink}>Sign In</Text>
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    backgroundColor: theme.colors.background,
  },
  header: {
    backgroundColor: theme.colors.primary,
    paddingTop: 0,
    paddingBottom: 0,
    alignItems: 'center',
    overflow: 'visible',
    flexDirection: 'row',
    justifyContent: 'center',
    position: 'relative',
  },
  backButton: {
    position: 'absolute',
    left: theme.spacing[4],
    zIndex: 1,
    padding: theme.spacing[2],
  },
  backIcon: {
    width: 24,
    height: 24,
    tintColor: theme.colors.text.inverse,
  },
  headerLogo: {
    width: 500,
    height: 190,
    marginTop: -40,
    marginBottom: -40,
  },
  content: {
    flex: 1,
    paddingHorizontal: theme.spacing[6],
    paddingTop: theme.spacing[8],
  },
  title: {
    fontSize: theme.typography.fontSize['2xl'],
    fontWeight: '700',
    color: theme.colors.text.primary,
    textAlign: 'center',
    marginBottom: theme.spacing[2],
  },
  subtitle: {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.secondary,
    textAlign: 'center',
    marginBottom: theme.spacing[8],
  },
  form: {
    flex: 1,
  },
  inputContainer: {
    marginBottom: theme.spacing[6],
  },
  label: {
    fontSize: theme.typography.fontSize.sm,
    fontWeight: '600',
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[2],
  },
  input: {
    borderWidth: 1,
    borderColor: theme.colors.border.light,
    borderRadius: theme.borderRadius.base,
    paddingHorizontal: theme.spacing[4],
    paddingVertical: theme.spacing[3],
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.primary,
    backgroundColor: theme.colors.backgroundLight,
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.border.light,
    borderRadius: theme.borderRadius.base,
    backgroundColor: theme.colors.backgroundLight,
  },
  passwordInput: {
    flex: 1,
    paddingHorizontal: theme.spacing[4],
    paddingVertical: theme.spacing[3],
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.primary,
  },
  eyeButton: {
    padding: theme.spacing[3],
  },
  eyeText: {
    fontSize: 16,
  },
  strengthContainer: {
    marginTop: theme.spacing[2],
    flexDirection: 'row',
    alignItems: 'center',
  },
  strengthBar: {
    height: 4,
    borderRadius: 2,
    flex: 1,
    marginRight: theme.spacing[2],
    backgroundColor: theme.colors.gray[300],
  },
  strengthText: {
    fontSize: theme.typography.fontSize.xs,
    fontWeight: '600',
  },
  requirementsContainer: {
    marginTop: theme.spacing[2],
  },
  requirement: {
    fontSize: theme.typography.fontSize.xs,
    color: theme.colors.text.tertiary,
    marginBottom: theme.spacing[1],
  },
  requirementMet: {
    color: theme.colors.primary,
  },
  signUpButton: {
    backgroundColor: theme.colors.primary,
    borderRadius: theme.borderRadius.base,
    paddingVertical: theme.spacing[4],
    alignItems: 'center',
    marginTop: theme.spacing[4],
    shadowColor: '#2a7be4',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 3,
  },
  signUpButtonDisabled: {
    opacity: 0.6,
  },
  signUpButtonText: {
    fontSize: theme.typography.fontSize.base,
    fontWeight: '600',
    color: theme.colors.text.inverse,
    letterSpacing: 0.5,
  },
  termsContainer: {
    alignItems: 'center',
    marginTop: theme.spacing[4],
    paddingHorizontal: theme.spacing[4],
  },
  termsText: {
    fontSize: theme.typography.fontSize.xs,
    color: theme.colors.text.secondary,
    textAlign: 'center',
    lineHeight: 18,
  },
  termsLink: {
    color: theme.colors.primary,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
  loginButton: {
    alignItems: 'center',
    marginTop: theme.spacing[6],
  },
  loginText: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text.secondary,
  },
  loginLink: {
    color: theme.colors.primary,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
});
