import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  SafeAreaView,
} from 'react-native';

interface TermsScreenProps {
  onAccept: () => void;
  onDecline: () => void;
}

export const TermsScreen: React.FC<TermsScreenProps> = ({
  onAccept,
  onDecline,
}) => {
  const [hasScrolled, setHasScrolled] = useState(false);
  const [accepted, setAccepted] = useState(false);

  const handleScroll = (event: any) => {
    const { layoutMeasurement, contentOffset, contentSize } = event.nativeEvent;
    const paddingToBottom = 20;
    const scrolledToBottom = layoutMeasurement.height + contentOffset.y >= contentSize.height - paddingToBottom;
    
    if (scrolledToBottom && !hasScrolled) {
      setHasScrolled(true);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Terms & Conditions</Text>
      </View>

      <ScrollView 
        style={styles.content}
        contentContainerStyle={{ paddingBottom: 40 }}
        onScroll={handleScroll}
        scrollEventThrottle={32}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.sectionTitle}>Aptamer Therapeutic Platform - Terms of Service</Text>
        
        <Text style={styles.lastUpdated}>Last updated: December 2024</Text>

        <Text style={styles.sectionTitle}>1. Acceptance of Terms</Text>
        <Text style={styles.paragraph}>
          By accessing and using the Aptamer Therapeutic Platform ("Service"), you accept and agree to be bound by the terms and provision of this agreement.
        </Text>

        <Text style={styles.sectionTitle}>2. Medical Disclaimer</Text>
        <Text style={styles.paragraph}>
          This application is for informational purposes only and is not intended to replace professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.
        </Text>

        <Text style={styles.sectionTitle}>3. Data Collection and Privacy</Text>
        <Text style={styles.paragraph}>
          We collect health information you provide to deliver personalized dosage recommendations. All data is encrypted and stored securely. We do not share your personal health information with third parties without your explicit consent, except as required by law.
        </Text>

        <Text style={styles.sectionTitle}>4. AI-Powered Recommendations</Text>
        <Text style={styles.paragraph}>
          Our platform uses artificial intelligence to provide dosage recommendations. These recommendations are based on the information you provide and should not be considered as medical prescriptions. Always consult with your healthcare provider before making any changes to your medication regimen.
        </Text>

        <Text style={styles.sectionTitle}>5. User Responsibilities</Text>
        <Text style={styles.paragraph}>
          You are responsible for providing accurate and complete information. You must not use this service if you are under 13 years of age. You agree to use the service only for lawful purposes and in accordance with these terms.
        </Text>

        <Text style={styles.sectionTitle}>6. Limitation of Liability</Text>
        <Text style={styles.paragraph}>
          The service is provided "as is" without warranties of any kind. We shall not be liable for any damages arising from the use of this service, including but not limited to medical complications, adverse reactions, or treatment delays.
        </Text>

        <Text style={styles.sectionTitle}>7. Changes to Terms</Text>
        <Text style={styles.paragraph}>
          We reserve the right to modify these terms at any time. Continued use of the service after changes constitutes acceptance of the new terms.
        </Text>

        <Text style={styles.sectionTitle}>8. Contact Information</Text>
        <Text style={styles.paragraph}>
          For questions about these terms, please contact us at support@aptamer-therapeutic.com
        </Text>

        <View style={styles.spacer} />
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.checkboxContainer}>
          <TouchableOpacity
            style={[styles.checkbox, accepted && styles.checkboxChecked]}
            onPress={() => setAccepted(!accepted)}
          >
            {accepted && <Text style={styles.checkmark}>✓</Text>}
          </TouchableOpacity>
          <Text style={styles.checkboxLabel}>
            I have read and agree to the Terms & Conditions
          </Text>
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.declineButton} onPress={onDecline}>
            <Text style={styles.declineButtonText}>Decline</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[
              styles.acceptButton,
              (!accepted || !hasScrolled) && styles.acceptButtonDisabled,
            ]}
            onPress={onAccept}
            disabled={!accepted || !hasScrolled}
          >
            <Text style={styles.acceptButtonText}>Accept & Continue</Text>
          </TouchableOpacity>
        </View>

        {!hasScrolled && (
          <Text style={styles.scrollHint}>
            Please scroll to the bottom to enable the Accept button
          </Text>
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#2d3748',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2d3748',
    marginTop: 20,
    marginBottom: 10,
  },
  lastUpdated: {
    fontSize: 14,
    color: '#4a5568',
    fontStyle: 'italic',
    marginBottom: 20,
  },
  paragraph: {
    fontSize: 14,
    color: '#4a5568',
    lineHeight: 20,
    marginBottom: 15,
  },
  spacer: {
    height: 40,
  },
  footer: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#e9ecef',
    flexShrink: 0,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: '#e2e8f0',
    borderRadius: 4,
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxChecked: {
    backgroundColor: '#3ba99c',
    borderColor: '#3ba99c',
  },
  checkmark: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  checkboxLabel: {
    fontSize: 14,
    color: '#2d3748',
    flex: 1,
    lineHeight: 18,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  declineButton: {
    flex: 1,
    backgroundColor: '#f7fafc',
    paddingVertical: 18,
    borderRadius: 10,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    minWidth: 100,
  },
  declineButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4a5568',
    textAlign: 'center',
  },
  acceptButton: {
    flex: 2,
    backgroundColor: '#3ba99c',
    paddingVertical: 18,
    borderRadius: 10,
    marginLeft: 10,
    minWidth: 140,
  },
  acceptButtonDisabled: {
    backgroundColor: '#a0aec0',
  },
  acceptButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#ffffff',
    textAlign: 'center',
  },
  scrollHint: {
    fontSize: 12,
    color: '#e53e3e',
    textAlign: 'center',
    marginTop: 10,
    fontStyle: 'italic',
  },
});
