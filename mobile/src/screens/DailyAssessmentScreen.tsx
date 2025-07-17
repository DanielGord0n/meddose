import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  TextInput,
  Animated,
  Image,
} from 'react-native';
import { theme } from '../styles/theme';

interface DailyAssessmentScreenProps {
  userName: string;
  onComplete: (assessment: {
    symptoms: string[];
    mood: string;
    notes: string;
  }) => void;
  onBack: () => void;
}

const todaySymptoms = [
  'Fatigue',
  'Headache',
  'Nausea',
  'Pain',
  'Dizziness',
  'Anxiety',
  'Sleep Issues',
  'Appetite Loss',
  'Muscle Aches',
  'Congestion'
];

const moodOptions = [
  { value: 'excellent', label: 'Excellent', emoji: '😊', color: '#10B981' },
  { value: 'very_good', label: 'Very Good', emoji: '🙂', color: '#3B82F6' },
  { value: 'good', label: 'Good', emoji: '😐', color: '#8B5CF6' },
  { value: 'fair', label: 'Fair', emoji: '😕', color: '#F59E0B' },
  { value: 'poor', label: 'Poor', emoji: '😞', color: '#EF4444' }
];

export const DailyAssessmentScreen: React.FC<DailyAssessmentScreenProps> = ({
  userName,
  onComplete,
  onBack,
}) => {
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [selectedMood, setSelectedMood] = useState<string>('');
  const [notes, setNotes] = useState<string>('');

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const buttonScaleAnim = useRef(new Animated.Value(0.9)).current;

  useEffect(() => {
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
      Animated.timing(buttonScaleAnim, {
        toValue: 1,
        duration: 400,
        delay: 200,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const toggleSymptom = (symptom: string) => {
    setSelectedSymptoms(prev => {
      if (prev.includes(symptom)) {
        return prev.filter(s => s !== symptom);
      } else {
        return [...prev, symptom];
      }
    });
  };

  const handleComplete = () => {
    if (isCompleteEnabled()) {
      Animated.sequence([
        Animated.timing(buttonScaleAnim, {
          toValue: 0.95,
          duration: 100,
          useNativeDriver: true,
        }),
        Animated.timing(buttonScaleAnim, {
          toValue: 1,
          duration: 100,
          useNativeDriver: true,
        }),
      ]).start(() => {
        onComplete({
          symptoms: selectedSymptoms,
          mood: selectedMood,
          notes: notes.trim(),
        });
      });
    }
  };

  const isCompleteEnabled = () => {
    return selectedMood !== '';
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
          <TouchableOpacity style={styles.backButton} onPress={onBack}>
            <Image
              source={require('../../assets/images/chevron-left-5-1-4.png')}
              style={styles.backIcon}
            />
          </TouchableOpacity>

          <View style={styles.headerCenter}>
            <Text style={styles.title}>Daily Assessment</Text>
          </View>

          <TouchableOpacity style={styles.infoButton}>
            <Image
              source={require('../../assets/images/info-1-2.png')}
              style={styles.infoIcon}
            />
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          {/* Welcome Section */}
          <View style={styles.welcomeSection}>
            <Text style={styles.welcomeText}>Welcome back, {userName}!</Text>
            <Text style={styles.welcomeSubtext}>
              How are you feeling today? This quick assessment helps us provide your personalized dosage recommendation.
            </Text>
          </View>

          {/* Mood Selection */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>How's your mood today? *</Text>
            <Text style={styles.sectionSubtext}>This helps us understand your overall wellbeing</Text>
            <View style={styles.moodGrid}>
              {moodOptions.map((mood) => (
                <TouchableOpacity
                  key={mood.value}
                  style={[
                    styles.moodCard,
                    selectedMood === mood.value && styles.moodCardSelected,
                    { borderColor: mood.color },
                  ]}
                  onPress={() => setSelectedMood(mood.value)}
                  activeOpacity={0.7}
                >
                  <Text style={styles.moodEmoji}>{mood.emoji}</Text>
                  <Text
                    style={[
                      styles.moodText,
                      selectedMood === mood.value && styles.moodTextSelected,
                    ]}
                  >
                    {mood.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Symptoms Selection */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Any symptoms today?</Text>
            <Text style={styles.sectionSubtext}>
              Select all that apply (optional)
            </Text>
            <View style={styles.symptomsGrid}>
              {todaySymptoms.map((symptom) => (
                <TouchableOpacity
                  key={symptom}
                  style={[
                    styles.symptomCard,
                    selectedSymptoms.includes(symptom) && styles.symptomCardSelected,
                  ]}
                  onPress={() => toggleSymptom(symptom)}
                  activeOpacity={0.7}
                >
                  <Text
                    style={[
                      styles.symptomText,
                      selectedSymptoms.includes(symptom) && styles.symptomTextSelected,
                    ]}
                  >
                    {symptom}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <TouchableOpacity
              style={styles.clearSymptomsButton}
              onPress={() => setSelectedSymptoms([])}
            >
              <Text style={styles.clearSymptomsText}>No symptoms today</Text>
            </TouchableOpacity>
          </View>

          {/* Additional Notes */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Additional Notes (Optional)</Text>
            <Text style={styles.sectionSubtext}>
              Anything else you'd like us to know about how you're feeling?
            </Text>
            <View style={styles.notesContainer}>
              <TextInput
                style={styles.notesInput}
                value={notes}
                onChangeText={setNotes}
                placeholder="Enter any additional details here..."
                placeholderTextColor={theme.colors.text.tertiary}
                multiline
                numberOfLines={4}
                textAlignVertical="top"
              />
            </View>
          </View>

          {/* Summary */}
          {(selectedMood || selectedSymptoms.length > 0 || notes.trim()) && (
            <View style={styles.summarySection}>
              <Text style={styles.summaryTitle}>Assessment Summary</Text>
              
              {selectedMood && (
                <View style={styles.summaryItem}>
                  <Text style={styles.summaryLabel}>Mood:</Text>
                  <Text style={styles.summaryValue}>
                    {moodOptions.find(m => m.value === selectedMood)?.emoji} {' '}
                    {moodOptions.find(m => m.value === selectedMood)?.label}
                  </Text>
                </View>
              )}
              
              {selectedSymptoms.length > 0 && (
                <View style={styles.summaryItem}>
                  <Text style={styles.summaryLabel}>Symptoms:</Text>
                  <Text style={styles.summaryValue}>
                    {selectedSymptoms.join(', ')}
                  </Text>
                </View>
              )}
              
              {notes.trim() && (
                <View style={styles.summaryItem}>
                  <Text style={styles.summaryLabel}>Notes:</Text>
                  <Text style={styles.summaryValue}>{notes.trim()}</Text>
                </View>
              )}
            </View>
          )}

          <View style={styles.spacer} />
        </ScrollView>

        {/* Footer with Continue Button */}
        <View style={styles.footer}>
          <Animated.View
            style={[
              styles.buttonContainer,
              {
                transform: [{ scale: buttonScaleAnim }],
              },
            ]}
          >
            <TouchableOpacity
              style={[
                styles.continueButton,
                !isCompleteEnabled() && styles.continueButtonDisabled,
              ]}
              onPress={handleComplete}
              disabled={!isCompleteEnabled()}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.continueButtonText,
                  !isCompleteEnabled() && styles.continueButtonTextDisabled,
                ]}
              >
                Get My Dosage Recommendation
              </Text>
              <View style={styles.buttonArrow}>
                <Text style={styles.buttonArrowText}>→</Text>
              </View>
            </TouchableOpacity>
          </Animated.View>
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
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing[6],
    paddingTop: theme.spacing[4],
    paddingBottom: theme.spacing[4],
    backgroundColor: theme.colors.backgroundLight,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border.light,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: theme.borderRadius.base,
    backgroundColor: theme.colors.backgroundLight,
    justifyContent: 'center',
    alignItems: 'center',
    ...theme.shadows.sm,
  },
  backIcon: {
    width: 20,
    height: 20,
    tintColor: theme.colors.text.primary,
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },
  title: {
    fontSize: theme.typography.fontSize.xl,
    fontWeight: '700',
    color: theme.colors.text.primary,
  },
  infoButton: {
    width: 40,
    height: 40,
    borderRadius: theme.borderRadius.base,
    backgroundColor: theme.colors.backgroundLight,
    justifyContent: 'center',
    alignItems: 'center',
    ...theme.shadows.sm,
  },
  infoIcon: {
    width: 20,
    height: 20,
    tintColor: theme.colors.text.secondary,
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: theme.spacing[6],
  },
  welcomeSection: {
    paddingTop: theme.spacing[6],
    paddingBottom: theme.spacing[8],
    alignItems: 'center',
  },
  welcomeText: {
    fontSize: theme.typography.fontSize['2xl'],
    fontWeight: '700',
    color: theme.colors.text.primary,
    textAlign: 'center',
    marginBottom: theme.spacing[3],
  },
  welcomeSubtext: {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.secondary,
    textAlign: 'center',
    lineHeight: 24,
  },
  section: {
    marginBottom: theme.spacing[8],
  },
  sectionTitle: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: '700',
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[2],
  },
  sectionSubtext: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text.secondary,
    marginBottom: theme.spacing[4],
  },
  moodGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing[3],
  },
  moodCard: {
    backgroundColor: theme.colors.backgroundLight,
    borderRadius: theme.borderRadius.lg,
    borderWidth: 2,
    borderColor: theme.colors.border.light,
    padding: theme.spacing[4],
    alignItems: 'center',
    flex: 1,
    minWidth: '45%',
    ...theme.shadows.sm,
  },
  moodCardSelected: {
    backgroundColor: theme.colors.primaryLight,
    borderColor: theme.colors.primary,
  },
  moodEmoji: {
    fontSize: 32,
    marginBottom: theme.spacing[2],
  },
  moodText: {
    fontSize: theme.typography.fontSize.sm,
    fontWeight: '600',
    color: theme.colors.text.secondary,
    textAlign: 'center',
  },
  moodTextSelected: {
    color: theme.colors.primary,
  },
  symptomsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing[2],
  },
  symptomCard: {
    backgroundColor: theme.colors.backgroundLight,
    borderRadius: theme.borderRadius.base,
    borderWidth: 1,
    borderColor: theme.colors.border.light,
    paddingVertical: theme.spacing[3],
    paddingHorizontal: theme.spacing[4],
    margin: theme.spacing[1],
  },
  symptomCardSelected: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  symptomText: {
    fontSize: theme.typography.fontSize.sm,
    fontWeight: '500',
    color: theme.colors.text.secondary,
  },
  symptomTextSelected: {
    color: theme.colors.text.inverse,
  },
  clearSymptomsButton: {
    backgroundColor: theme.colors.backgroundLight,
    paddingVertical: theme.spacing[3],
    borderRadius: theme.borderRadius.base,
    borderWidth: 1,
    borderColor: theme.colors.border.light,
    marginTop: theme.spacing[4],
  },
  clearSymptomsText: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text.secondary,
    textAlign: 'center',
    fontWeight: '600',
  },
  notesContainer: {
    backgroundColor: theme.colors.backgroundLight,
    borderRadius: theme.borderRadius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border.light,
    ...theme.shadows.sm,
  },
  notesInput: {
    padding: theme.spacing[4],
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.primary,
    minHeight: 100,
    textAlignVertical: 'top',
  },
  summarySection: {
    backgroundColor: theme.colors.primaryLight,
    padding: theme.spacing[5],
    borderRadius: theme.borderRadius.xl,
    marginBottom: theme.spacing[6],
    borderWidth: 1,
    borderColor: theme.colors.primary,
    ...theme.shadows.lg,
  },
  summaryTitle: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: '700',
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[4],
  },
  summaryItem: {
    marginBottom: theme.spacing[3],
  },
  summaryLabel: {
    fontSize: theme.typography.fontSize.sm,
    fontWeight: '600',
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[1],
  },
  summaryValue: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text.secondary,
    lineHeight: 20,
  },
  spacer: {
    height: theme.spacing[6],
  },
  footer: {
    backgroundColor: theme.colors.backgroundLight,
    padding: theme.spacing[6],
    borderTopWidth: 1,
    borderTopColor: theme.colors.border.light,
  },
  buttonContainer: {
    width: '100%',
  },
  continueButton: {
    backgroundColor: theme.colors.primary,
    borderRadius: theme.borderRadius.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: theme.spacing[5],
    paddingHorizontal: theme.spacing[6],
    ...theme.shadows.lg,
  },
  continueButtonDisabled: {
    backgroundColor: theme.colors.gray[300],
  },
  continueButtonText: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: '700',
    color: theme.colors.text.inverse,
    marginRight: theme.spacing[2],
  },
  continueButtonTextDisabled: {
    color: theme.colors.text.tertiary,
  },
  buttonArrow: {
    width: 24,
    height: 24,
    borderRadius: theme.borderRadius.full,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonArrowText: {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.inverse,
    fontWeight: '600',
  },
});
