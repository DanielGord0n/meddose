import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { moodOptions } from '../../lib/options';

interface MoodScreenProps {
  value: string;
  onNext: (mood: string) => void;
  onBack: () => void;
}

const moodEmojis = {
  'excellent': '😊',
  'very_good': '🙂',
  'good': '😐',
  'fair': '😕',
  'poor': '😞'
};

const moodDescriptions = {
  'excellent': 'Feeling great, energetic, and positive',
  'very_good': 'Feeling good with minor concerns',
  'good': 'Feeling okay, stable mood',
  'fair': 'Some mood challenges, manageable',
  'poor': 'Struggling with mood, need support'
};

export const MoodScreen: React.FC<MoodScreenProps> = ({
  value,
  onNext,
  onBack,
}) => {
  const [selectedMood, setSelectedMood] = useState<string>(value || '');

  const handleNext = () => {
    if (selectedMood) {
      onNext(selectedMood);
    }
  };

  const isNextEnabled = () => {
    return selectedMood !== '';
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>How are you feeling?</Text>
        <View style={styles.placeholder} />
      </View>

      <View style={styles.content}>
        <Text style={styles.subtitle}>
          Please select how you're feeling today. This helps us provide better dosage recommendations.
        </Text>

        <View style={styles.moodContainer}>
          {moodOptions.map((mood) => (
            <TouchableOpacity
              key={mood.value}
              style={[
                styles.moodButton,
                selectedMood === mood.value && styles.moodButtonSelected,
              ]}
              onPress={() => setSelectedMood(mood.value)}
            >
              <Text style={styles.moodEmoji}>
                {moodEmojis[mood.value as keyof typeof moodEmojis]}
              </Text>
              <Text
                style={[
                  styles.moodLabel,
                  selectedMood === mood.value && styles.moodLabelSelected,
                ]}
              >
                {mood.label}
              </Text>
              <Text
                style={[
                  styles.moodDescription,
                  selectedMood === mood.value && styles.moodDescriptionSelected,
                ]}
              >
                {moodDescriptions[mood.value as keyof typeof moodDescriptions]}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {selectedMood && (
          <View style={styles.selectedContainer}>
            <Text style={styles.selectedTitle}>Selected mood:</Text>
            <Text style={styles.selectedText}>
              {moodEmojis[selectedMood as keyof typeof moodEmojis]} {' '}
              {moodOptions.find(m => m.value === selectedMood)?.label}
            </Text>
          </View>
        )}

        <TouchableOpacity
          style={[
            styles.nextButton,
            !isNextEnabled() && styles.nextButtonDisabled,
          ]}
          onPress={handleNext}
          disabled={!isNextEnabled()}
        >
          <Text style={styles.nextButtonText}>Continue</Text>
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
  subtitle: {
    fontSize: 16,
    color: '#4a5568',
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 24,
  },
  moodContainer: {
    flex: 1,
    justifyContent: 'space-around',
    paddingVertical: 20,
  },
  moodButton: {
    backgroundColor: '#ffffff',
    paddingVertical: 20,
    paddingHorizontal: 20,
    borderRadius: 12,
    marginBottom: 15,
    borderWidth: 2,
    borderColor: '#e2e8f0',
    alignItems: 'center',
  },
  moodButtonSelected: {
    borderColor: '#3ba99c',
    backgroundColor: '#e6fffa',
  },
  moodEmoji: {
    fontSize: 32,
    marginBottom: 8,
  },
  moodLabel: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2d3748',
    marginBottom: 4,
  },
  moodLabelSelected: {
    color: '#3ba99c',
  },
  moodDescription: {
    fontSize: 14,
    color: '#4a5568',
    textAlign: 'center',
    lineHeight: 18,
  },
  moodDescriptionSelected: {
    color: '#2d3748',
    fontWeight: '500',
  },
  selectedContainer: {
    backgroundColor: '#e6fffa',
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#3ba99c',
    alignItems: 'center',
  },
  selectedTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2d3748',
    marginBottom: 5,
  },
  selectedText: {
    fontSize: 16,
    color: '#4a5568',
    fontWeight: '600',
  },
  nextButton: {
    backgroundColor: '#3ba99c',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  nextButtonDisabled: {
    backgroundColor: '#a0aec0',
  },
  nextButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#ffffff',
  },
});
