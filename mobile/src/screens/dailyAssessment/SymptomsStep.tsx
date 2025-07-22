import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, Animated, Image, ScrollView } from 'react-native';
import { theme } from '../../styles/theme';

interface SymptomsStepProps {
  value: string[];
  onNext: (symptoms: string[]) => void;
  onBack: () => void;
  stepNumber: number;
  totalSteps: number;
}

const symptoms = [
  'Nausea',
  'Headache', 
  'Dizziness',
  'Fatigue',
  'Other',
  'None',
];

export const SymptomsStep: React.FC<SymptomsStepProps> = ({ value, onNext, onBack, stepNumber, totalSteps }) => {
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>(value || []);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }).start();
  }, []);

  const toggleSymptom = (symptom: string) => {
    if (symptom === 'None') {
      setSelectedSymptoms(['None']);
    } else {
      setSelectedSymptoms(prev => {
        const filtered = prev.filter(s => s !== 'None');
        if (filtered.includes(symptom)) {
          return filtered.filter(s => s !== symptom);
        } else {
          return [...filtered, symptom];
        }
      });
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={onBack}>
            <Image source={require('../../../assets/images/chevron-left-5-1-4.png')} style={styles.backIcon} />
          </TouchableOpacity>
          <View style={styles.progressContainer}>
            <Text style={styles.questionCounter}>Question {stepNumber} of {totalSteps}</Text>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${(stepNumber / totalSteps) * 100}%` }]} />
            </View>
          </View>
          <View style={styles.infoButton} />
        </View>

        <View style={styles.questionSection}>
          <Text style={styles.questionTitle}>Are you feeling any symptoms today?</Text>
          <Text style={styles.questionSubtitle}>Select all that apply.</Text>
        </View>

        <ScrollView style={styles.symptomsContainer} showsVerticalScrollIndicator={false}>
          <View style={styles.symptomsGrid}>
            {symptoms.map((symptom) => (
              <TouchableOpacity
                key={symptom}
                style={[styles.symptomButton, selectedSymptoms.includes(symptom) && styles.symptomButtonSelected]}
                onPress={() => toggleSymptom(symptom)}
              >
                <Text style={[styles.symptomText, selectedSymptoms.includes(symptom) && styles.symptomTextSelected]}>
                  {symptom}
                </Text>
                {selectedSymptoms.includes(symptom) && (
                  <View style={styles.checkmark}>
                    <Text style={styles.checkmarkText}>✓</Text>
                  </View>
                )}
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>

        <TouchableOpacity
          style={styles.continueButton}
          onPress={() => onNext(selectedSymptoms)}
        >
          <Text style={styles.continueButtonText}>Save & Continue</Text>
        </TouchableOpacity>
      </Animated.View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  content: { flex: 1, paddingHorizontal: theme.spacing[6] },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: theme.spacing[4], marginBottom: theme.spacing[8] },
  backButton: { width: 40, height: 40, borderRadius: theme.borderRadius.base, backgroundColor: theme.colors.backgroundLight, justifyContent: 'center', alignItems: 'center' },
  backIcon: { width: 20, height: 20, tintColor: theme.colors.text.primary },
  progressContainer: { flex: 1, alignItems: 'center', paddingHorizontal: theme.spacing[4] },
  questionCounter: { fontSize: theme.typography.fontSize.sm, fontWeight: '600', color: theme.colors.text.secondary, marginBottom: theme.spacing[2] },
  progressBar: { width: '100%', height: 4, backgroundColor: theme.colors.gray[200], borderRadius: theme.borderRadius.full },
  progressFill: { height: '100%', backgroundColor: theme.colors.primary, borderRadius: theme.borderRadius.full },
  infoButton: { width: 40, height: 40 },
  questionSection: { alignItems: 'center', marginBottom: theme.spacing[8] },
  questionTitle: { fontSize: theme.typography.fontSize['2xl'], fontWeight: '700', color: theme.colors.text.primary, textAlign: 'center', marginBottom: theme.spacing[2] },
  questionSubtitle: { fontSize: theme.typography.fontSize.base, color: theme.colors.text.secondary, textAlign: 'center' },
  symptomsContainer: { flex: 1, marginBottom: theme.spacing[6] },
  symptomsGrid: { gap: theme.spacing[3] },
  symptomButton: { backgroundColor: theme.colors.backgroundLight, borderRadius: theme.borderRadius.lg, borderWidth: 2, borderColor: theme.colors.border.light, paddingVertical: theme.spacing[4], paddingHorizontal: theme.spacing[5], flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  symptomButtonSelected: { backgroundColor: theme.colors.primary, borderColor: theme.colors.primary },
  symptomText: { fontSize: theme.typography.fontSize.base, fontWeight: '600', color: theme.colors.text.primary },
  symptomTextSelected: { color: theme.colors.text.inverse },
  checkmark: { width: 24, height: 24, borderRadius: theme.borderRadius.full, backgroundColor: 'rgba(255, 255, 255, 0.2)', justifyContent: 'center', alignItems: 'center' },
  checkmarkText: { fontSize: theme.typography.fontSize.sm, color: theme.colors.text.inverse, fontWeight: '700' },
  continueButton: { backgroundColor: theme.colors.primary, borderRadius: theme.borderRadius.lg, paddingVertical: theme.spacing[5], alignItems: 'center', marginBottom: theme.spacing[8] },
  continueButtonText: { fontSize: theme.typography.fontSize.lg, fontWeight: '700', color: theme.colors.text.inverse },
});
