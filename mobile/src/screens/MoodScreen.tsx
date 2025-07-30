import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Image,
  Modal,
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
  const [showInfoModal, setShowInfoModal] = useState(false);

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
          <Image
            source={require('../../assets/images/chevron-left-5-1-4.png')}
            style={styles.backIcon}
          />
        </TouchableOpacity>
        <Text style={styles.title}>How are you feeling?</Text>
        <TouchableOpacity 
          style={styles.infoButton}
          onPress={() => setShowInfoModal(true)}
          activeOpacity={0.7}
        >
          <Image
            source={require('../../assets/images/info-1-2.png')}
            style={styles.infoIcon}
          />
        </TouchableOpacity>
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
    {/* Info Modal */}
      <Modal
        visible={showInfoModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowInfoModal(false)}
      >
        <TouchableOpacity 
          style={styles.modalOverlay}
          onPress={() => setShowInfoModal(false)}
          activeOpacity={1}
        >
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Mood Info</Text>
            <Text style={styles.modalText}>
              Your overall well-being can affect how your body responds to medication. Feeling unwell might mean a dosage adjustment is needed.
            </Text>
          </View>
        </TouchableOpacity>
      </Modal>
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
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: '#f8f9fa',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  backIcon: {
    width: 20,
    height: 20,
    tintColor: '#2d3748',
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2d3748',
  },
  infoButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f8f9fa',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },
  infoIcon: {
    width: 20,
    height: 20,
    tintColor: '#4a5568',
  },
  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  modalContent: {
    backgroundColor: '#6b6b6b',
    borderRadius: 12,
    padding: 20,
    maxWidth: '90%',
    minWidth: '80%',
  },
  modalTitle: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 15,
  },
  modalText: {
    color: '#ffffff',
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'left',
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
    justifyContent: 'flex-start',
    paddingVertical: 20,
    paddingHorizontal: 20,
  },
  moodButton: {
    backgroundColor: '#ffffff',
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderRadius: 12,
    marginBottom: 8,
    borderWidth: 2,
    borderColor: '#e2e8f0',
    alignItems: 'center',
  },
  moodButtonSelected: {
    borderColor: '#3ba99c',
    backgroundColor: '#e6fffa',
  },
  moodEmoji: {
    fontSize: 24,
    marginBottom: 4,
  },
  moodLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2d3748',
    marginBottom: 2,
  },
  moodLabelSelected: {
    color: '#3ba99c',
  },
  moodDescription: {
    fontSize: 12,
    color: '#4a5568',
    textAlign: 'center',
    lineHeight: 16,
  },
  moodDescriptionSelected: {
    color: '#2d3748',
    fontWeight: '500',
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
