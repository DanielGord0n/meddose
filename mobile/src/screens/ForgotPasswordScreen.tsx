import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator, SafeAreaView, Image } from 'react-native';
import { theme } from '../styles/theme';
import { authAPI } from '../utils/auth';

interface ForgotPasswordScreenProps {
  onCodeSent: (email: string) => void;
  onBack: () => void;
}

export const ForgotPasswordScreen: React.FC<ForgotPasswordScreenProps> = ({ onCodeSent, onBack }) => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSendCode = async () => {
    if (!email) {
      Alert.alert('Error', 'Please enter your email');
      return;
    }
    setLoading(true);
    try {
      const response = await authAPI.requestPasswordReset(email);
      if (response.success) {
        Alert.alert('Success', 'A verification code has been sent to your email.');
        onCodeSent(email);
      } else {
        Alert.alert('Error', response.message || 'Failed to send code');
      }
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to send code');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={onBack}>
        <Image
          source={require('../../assets/images/chevron-left-5-1-4.png')}
          style={styles.backIcon}
        />
      </TouchableOpacity>
      <View style={styles.content}>
        <Text style={styles.title}>Forgot Password</Text>
        <Text style={styles.subtitle}>Enter your email to receive a verification code.</Text>
        <TextInput
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          placeholder="Email"
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <TouchableOpacity style={styles.sendButton} onPress={handleSendCode} disabled={loading}>
          {loading ? <ActivityIndicator color={theme.colors.text.inverse} /> : <Text style={styles.sendButtonText}>Send Code</Text>}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    padding: theme.spacing[6],
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: theme.borderRadius.base,
    backgroundColor: theme.colors.backgroundLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: theme.spacing[2],
    marginBottom: theme.spacing[2],
    ...theme.shadows.sm,
  },
  backIcon: {
    width: 20,
    height: 20,
    tintColor: theme.colors.text.primary,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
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
    marginBottom: theme.spacing[6],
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
    marginBottom: theme.spacing[4],
  },
  sendButton: {
    backgroundColor: theme.colors.primary,
    borderRadius: theme.borderRadius.base,
    paddingVertical: theme.spacing[4],
    alignItems: 'center',
  },
  sendButtonText: {
    color: theme.colors.text.inverse,
    fontWeight: '600',
    fontSize: theme.typography.fontSize.base,
  },
});
