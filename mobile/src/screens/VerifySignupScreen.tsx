import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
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

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={onBack}>
        <Text style={styles.backButtonText}>{'←'} Back</Text>
      </TouchableOpacity>
      <Text style={styles.title}>Verify Your Email</Text>
      <Text style={styles.label}>Email</Text>
      <TextInput
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
        editable={!route.params?.email}
        placeholder="Enter your email"
        placeholderTextColor="#aaa"
      />
      <Text style={styles.label}>Verification Code</Text>
      <TextInput
        style={styles.input}
        value={code}
        onChangeText={setCode}
        keyboardType="number-pad"
        maxLength={6}
        placeholder="Enter code"
        placeholderTextColor="#aaa"
      />
      <TouchableOpacity style={styles.button} onPress={handleVerify} disabled={loading} activeOpacity={0.85}>
        <Text style={styles.buttonText}>{loading ? 'Verifying...' : 'Verify'}</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    backgroundColor: theme.colors.backgroundLight || '#e6f9ed', // greenish background
  },
  backButton: {
    position: 'absolute',
    top: 32,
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
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 32,
    textAlign: 'center',
    color: theme.colors.primary || '#10b981',
    letterSpacing: 0.5,
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
    color: theme.colors.text.primary || '#065f46',
    fontWeight: '600',
  },
  input: {
    borderWidth: 1,
    borderColor: theme.colors.primary || '#10b981',
    borderRadius: 8,
    padding: 14,
    marginBottom: 20,
    fontSize: 16,
    backgroundColor: '#fff',
    color: theme.colors.text.primary || '#065f46',
  },
  button: {
    backgroundColor: theme.colors.primary || '#10b981',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
    shadowColor: theme.colors.primary || '#10b981',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 3,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
});

export default VerifySignupScreen;
