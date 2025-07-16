import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  TextInput,
} from 'react-native';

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
    onComplete({
      symptoms: selectedSymptoms,
      mood: selectedMood,
      notes: notes.trim(),
    });
  };

  const isCompleteEnabled = () => {
    return selectedMood !== '';
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Daily Assessment</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Welcome Section */}
        <View style={styles.welcomeSection}>
          <Text style={styles.welcomeText}>Welcome back, {userName}!</Text>
          <Text style={styles.welcomeSubtext}>
            How are you feeling today? This quick assessment helps us provide your personalized dosage recommendation.
          </Text>
        </View>

        {/* Mood Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>How's your mood today?</Text>
          <View style={styles.moodGrid}>
            {moodOptions.map((mood) => (
              <TouchableOpacity
                key={mood.value}
                style={[
                  styles.moodButton,
                  selectedMood === mood.value && styles.moodButtonSelected,
                  { borderColor: mood.color }
                ]}
                onPress={() => setSelectedMood(mood.value)}
              >
                <Text style={styles.moodEmoji}>{mood.emoji}</Text>
                <Text
                  style={[
                    styles.moodLabel,
                    selectedMood === mood.value && styles.moodLabelSelected,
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
          <Text style={styles.sectionSubtext}>Select any symptoms you're experiencing</Text>
          <View style={styles.symptomsGrid}>
            {todaySymptoms.map((symptom) => (
              <TouchableOpacity
                key={symptom}
                style={[
                  styles.symptomChip,
                  selectedSymptoms.includes(symptom) && styles.symptomChipSelected,
                ]}
                onPress={() => toggleSymptom(symptom)}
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
          <TextInput
            style={styles.notesInput}
            value={notes}
            onChangeText={setNotes}
            placeholder="Enter any additional details here..."
            placeholderTextColor="#a0aec0"
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </View>

        {/* Summary */}
        {(selectedMood || selectedSymptoms.length > 0) && (
          <View style={styles.summarySection}>
            <Text style={styles.summaryTitle}>Assessment Summary:</Text>
            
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
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={[
            styles.completeButton,
            !isCompleteEnabled() && styles.completeButtonDisabled,
          ]}
          onPress={handleComplete}
          disabled={!isCompleteEnabled()}
        >
          <Text style={styles.completeButtonText}>
            Get My Dosage Recommendation
          </Text>
        </TouchableOpacity>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  backButton: {
    padding: 10,
  },
  backText: {
    fontSize: 16,
    color: '#3ba99c',
    fontWeight: '600',
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2d3748',
  },
  placeholder: {
    width: 50,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  welcomeSection: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#3ba99c',
  },
  welcomeText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#2d3748',
    marginBottom: 8,
  },
  welcomeSubtext: {
    fontSize: 14,
    color: '#4a5568',
    lineHeight: 20,
  },
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2d3748',
    marginBottom: 8,
  },
  sectionSubtext: {
    fontSize: 14,
    color: '#4a5568',
    marginBottom: 15,
  },
  moodGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  moodButton: {
    width: '18%',
    backgroundColor: '#ffffff',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 10,
    borderWidth: 2,
    borderColor: '#e2e8f0',
  },
  moodButtonSelected: {
    backgroundColor: '#e6fffa',
  },
  moodEmoji: {
    fontSize: 24,
    marginBottom: 5,
  },
  moodLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#4a5568',
    textAlign: 'center',
  },
  moodLabelSelected: {
    color: '#2d3748',
  },
  symptomsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 15,
  },
  symptomChip: {
    backgroundColor: '#ffffff',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  symptomChipSelected: {
    backgroundColor: '#3ba99c',
    borderColor: '#3ba99c',
  },
  symptomText: {
    fontSize: 14,
    color: '#4a5568',
    fontWeight: '500',
  },
  symptomTextSelected: {
    color: '#ffffff',
    fontWeight: '600',
  },
  clearSymptomsButton: {
    backgroundColor: '#f7fafc',
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  clearSymptomsText: {
    fontSize: 14,
    color: '#4a5568',
    textAlign: 'center',
    fontWeight: '600',
  },
  notesInput: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    color: '#2d3748',
    minHeight: 100,
  },
  summarySection: {
    backgroundColor: '#e6fffa',
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#3ba99c',
  },
  summaryTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2d3748',
    marginBottom: 15,
  },
  summaryItem: {
    marginBottom: 10,
  },
  summaryLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2d3748',
    marginBottom: 2,
  },
  summaryValue: {
    fontSize: 14,
    color: '#4a5568',
    lineHeight: 18,
  },
  footer: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#e9ecef',
  },
  completeButton: {
    backgroundColor: '#3ba99c',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  completeButtonDisabled: {
    backgroundColor: '#a0aec0',
  },
  completeButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#ffffff',
  },
});
