import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, Image } from 'react-native';
import { authAPI } from '../utils/auth';
import { theme } from '../styles/theme';

interface VerifySignupScreenProps {
  route: { params: { email: string } };
  onSuccess?: () => void;
  onBack?: () => void;
}

const VerifySignupScreen: React.FC<VerifySignupScreenProps> = ({ route, onSuccess, onBack }) => {
  const [email, setEmail] = useState(route.params?.email || '');
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [resent, setResent] = useState(false);
  const [resendTimer, setResendTimer] = useState(0);

  const handleVerify = async () => {
    if (!email || !code) {
      Alert.alert('Error', 'Please enter your email and verification code.');
      return;
    }
    setLoading(true);
    try {
      const res = await authAPI.verifySignup(email, code);
      if (res.success) {
        Alert.alert('Success', 'Email verified! You can now log in.');
        if (onSuccess) onSuccess();
      } else {
        Alert.alert('Error', res.message || 'Verification failed.');
      }
    } catch (err: any) {
      Alert.alert('Error', err.message || 'Verification failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setLoading(true);
    try {
      await authAPI.resendVerificationCode(email);
      setResent(true);
      setResendTimer(60);
      Alert.alert('Code Sent', 'A new verification code has been sent to your email.');
      // Start countdown
      const interval = setInterval(() => {
        setResendTimer(prev => {
          if (prev <= 1) {
            clearInterval(interval);
            setResent(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } catch (err: any) {
      Alert.alert('Error', err.message || 'Could not resend code.');
    } finally {
      setLoading(false);
    }
  };

  // Render code input as 6 separate boxes for modern look
  const renderCodeInputs = () => {
    const codeDigits = code.split('');
    return (
      <View style={styles.codeInputRow}>
        {[0,1,2,3,4,5].map(i => (
          <View key={i} style={[styles.codeBox, codeDigits[i] && styles.codeBoxFilled]}>
            <Text style={styles.codeBoxText}>{codeDigits[i] || ''}</Text>
          </View>
        ))}
      </View>
    );
  };

  return (
    <View style={styles.bg}>
      <TouchableOpacity style={styles.backButton} onPress={onBack}>
        <Text style={styles.backButtonText}>{'←'} Back</Text>
      </TouchableOpacity>
      <View style={styles.card}>
        <Image
          source={require('../../assets/images/email-verify-modern.png')}
          style={styles.illustration}
          resizeMode="contain"
        />
        <Text style={styles.title}>Verify Your Email</Text>
        <Text style={styles.subtitle}>
          We sent a 6-digit code to
        </Text>
        <Text style={styles.emailText}>{email}</Text>
        <Text style={styles.infoText}>Enter the code below to verify your account.</Text>
        <TextInput
          style={styles.hiddenCodeInput}
          value={code}
          onChangeText={val => setCode(val.replace(/[^0-9]/g, '').slice(0,6))}
          keyboardType="number-pad"
          maxLength={6}
          autoFocus
        />
        {renderCodeInputs()}
        <TouchableOpacity
          style={[styles.button, (code.length !== 6 || loading) && styles.buttonDisabled]}
          onPress={handleVerify}
          disabled={code.length !== 6 || loading}
          activeOpacity={0.85}
        >
          <Text style={styles.buttonText}>{loading ? 'Verifying...' : 'Verify'}</Text>
        </TouchableOpacity>
        <View style={styles.resendRow}>
          <Text style={styles.resendText}>Didn't get the code?</Text>
          <TouchableOpacity onPress={handleResend} disabled={loading || resent || resendTimer > 0}>
            <Text style={[styles.resendLink, (resent || resendTimer > 0) && styles.resendLinkDisabled]}>
              {resendTimer > 0 ? `Resend (${resendTimer}s)` : resent ? 'Code Sent' : 'Resend'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  bg: {
    flex: 1,
    backgroundColor: theme.colors.backgroundLight || '#e6f9ed',
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 28,
    marginHorizontal: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 6,
  },
  illustration: {
    width: 90,
    height: 90,
    marginBottom: 18,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.colors.primary || '#10b981',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: theme.colors.text.secondary || '#4a5568',
    marginBottom: 2,
    textAlign: 'center',
  },
  emailText: {
    fontSize: 16,
    color: theme.colors.primary || '#10b981',
    fontWeight: '700',
    marginBottom: 8,
    textAlign: 'center',
  },
  infoText: {
    fontSize: 14,
    color: theme.colors.text.secondary || '#4a5568',
    marginBottom: 18,
    textAlign: 'center',
  },
  hiddenCodeInput: {
    position: 'absolute',
    opacity: 0,
    height: 0,
    width: 0,
  },
  codeInputRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 24,
    marginTop: 2,
  },
  codeBox: {
    width: 44,
    height: 54,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: theme.colors.primary || '#10b981',
    marginHorizontal: 5,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f7fafc',
  },
  codeBoxFilled: {
    backgroundColor: theme.colors.primaryLight || '#d1fae5',
    borderColor: theme.colors.primary || '#10b981',
  },
  codeBoxText: {
    fontSize: 28,
    fontWeight: '700',
    color: theme.colors.primary || '#10b981',
    letterSpacing: 1,
  },
  button: {
    backgroundColor: theme.colors.primary || '#10b981',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    width: '100%',
    marginBottom: 8,
    marginTop: 2,
    shadowColor: theme.colors.primary || '#10b981',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 2,
  },
  buttonDisabled: {
    backgroundColor: '#b7e4d8',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  resendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  resendText: {
    fontSize: 14,
    color: theme.colors.text.secondary || '#4a5568',
    marginRight: 6,
  },
  resendLink: {
    fontSize: 14,
    color: theme.colors.primary || '#10b981',
    fontWeight: '700',
    textDecorationLine: 'underline',
  },
  resendLinkDisabled: {
    color: '#a0aec0',
    textDecorationLine: 'none',
  },
  backButton: {
    position: 'absolute',
    top: 36,
    left: 16,
    zIndex: 10,
    padding: 8,
    backgroundColor: theme.colors.background || '#d1fae5',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: theme.colors.primary || '#10b981',
  },
  backButtonText: {
    color: theme.colors.primary || '#10b981',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default VerifySignupScreen;
