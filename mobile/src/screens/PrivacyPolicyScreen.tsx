import React from 'react';
import { View, Text, ScrollView, StyleSheet, SafeAreaView } from 'react-native';

export const PrivacyPolicyScreen: React.FC = () => (
  <SafeAreaView style={styles.container}>
    <View style={styles.header}>
      <Text style={styles.title}>Privacy Policy</Text>
    </View>
    <ScrollView style={styles.content}>
      <Text style={styles.lastUpdated}>Last updated: December 2024</Text>
      <Text style={styles.sectionTitle}>1. Introduction</Text>
      <Text style={styles.paragraph}>
        Aptamer Therapeutic is committed to protecting your privacy. This Privacy Policy explains how we collect, use, store, and protect your personal and health information when you use our medical dosage app.
      </Text>
      <Text style={styles.sectionTitle}>2. Information We Collect.</Text>
      <Text style={styles.paragraph}>
        We collect information you provide directly, such as your name, email, biological sex, age, weight, height, medical conditions, and medications. We may also collect usage data and device information for analytics and security.
      </Text>
      <Text style={styles.sectionTitle}>3. Use of Information</Text>
      <Text style={styles.paragraph}>
        We use your information to provide personalized dosage recommendations, improve our services, and communicate with you. We do not use your health data for marketing purposes.
      </Text>
      <Text style={styles.sectionTitle}>4. Data Sharing and Disclosure</Text>
      <Text style={styles.paragraph}>
        We do not share your personal or health information with third parties except:
        {'\n'}- With your explicit consent
        {'\n'}- As required by law or to comply with legal obligations
        {'\n'}- To protect the rights, property, or safety of our users or the public
      </Text>
      <Text style={styles.sectionTitle}>5. Data Security</Text>
      <Text style={styles.paragraph}>
        We use industry-standard encryption and security measures to protect your data. Access to your information is restricted to authorized personnel only.
      </Text>
      <Text style={styles.sectionTitle}>6. Data Retention</Text>
      <Text style={styles.paragraph}>
        We retain your information only as long as necessary to provide our services or as required by law. You may request deletion of your data at any time.
      </Text>
      <Text style={styles.sectionTitle}>7. Your Rights</Text>
      <Text style={styles.paragraph}>
        You have the right to access, update, or delete your personal information. Contact us at support@aptamer-therapeutic.com for any privacy-related requests.
      </Text>
      <Text style={styles.sectionTitle}>8. Children's Privacy</Text>
      <Text style={styles.paragraph}>
        Our app is not intended for children under 13. We do not knowingly collect information from children under 13.
      </Text>
      <Text style={styles.sectionTitle}>9. Changes to This Policy</Text>
      <Text style={styles.paragraph}>
        We may update this Privacy Policy from time to time. We will notify you of any significant changes.
      </Text>
      <Text style={styles.sectionTitle}>10. Contact Us</Text>
      <Text style={styles.paragraph}>
        If you have questions about this Privacy Policy, contact us at support@aptamer-therapeutic.com
      </Text>
      <View style={styles.spacer} />
    </ScrollView>
  </SafeAreaView>
);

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
});
