import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  Image,
Modal,
} from 'react-native';

interface SymptomsScreenProps {
  value: string[];
  onNext: (symptoms: string[]) => void;
  onBack: () => void;
}

const commonSymptoms = [
  // General
  'Fatigue',
  'Weakness',
  'Fever',
  'Chills',
  'Sweating',
  'Weight Loss',
  'Weight Gain',
  'Loss of Appetite',
  
  // Pain
  'Headache',
  'Back Pain',
  'Joint Pain',
  'Muscle Pain',
  'Chest Pain',
  'Abdominal Pain',
  'Chronic Pain',
  
  // Digestive
  'Nausea',
  'Vomiting',
  'Diarrhea',
  'Constipation',
  'Heartburn',
  'Bloating',
  'Stomach Pain',
  
  // Respiratory
  'Cough',
  'Shortness of Breath',
  'Wheezing',
  'Congestion',
  'Runny Nose',
  'Sore Throat',
  
  // Neurological
  'Dizziness',
  'Memory Problems',
  'Confusion',
  'Numbness',
  'Tingling',
  'Balance Problems',
  
  // Mental Health
  'Anxiety',
  'Depression',
  'Mood Swings',
  'Irritability',
  'Sleep Problems',
  'Stress',
  
  // Skin
  'Rash',
  'Itching',
  'Dry Skin',
  'Bruising',
  
  // Other
  'Frequent Urination',
  'Swelling',
  'Vision Problems',
  'Hearing Problems',
  'Hair Loss'
];

const symptomsByCategory = {
  'General': [
    'Fatigue',
    'Weakness', 
    'Fever',
    'Chills',
    'Weight Loss',
    'Weight Gain'
  ],
  'Pain': [
    'Headache',
    'Back Pain',
    'Joint Pain',
    'Muscle Pain',
    'Chest Pain',
    'Chronic Pain'
  ],
  'Digestive': [
    'Nausea',
    'Vomiting',
    'Diarrhea',
    'Constipation',
    'Heartburn',
    'Abdominal Pain'
  ],
  'Respiratory': [
    'Cough',
    'Shortness of Breath',
    'Wheezing',
    'Congestion',
    'Sore Throat'
  ],
  'Mental Health': [
    'Anxiety',
    'Depression',
    'Sleep Problems',
    'Mood Swings',
    'Stress'
  ],
  'Other': [
    'Dizziness',
    'Rash',
    'Swelling',
    'Vision Problems'
  ]
};

export const SymptomsScreen: React.FC<SymptomsScreenProps> = ({
  value,
  onNext,
  onBack,
}) => {
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>(value || []);
  const [showInfoModal, setShowInfoModal] = useState(false);
  // Always show categories for better organization
  const showCategories = true;

  const toggleSymptom = (symptom: string) => {
    setSelectedSymptoms(prev => {
      if (prev.includes(symptom)) {
        return prev.filter(s => s !== symptom);
      } else {
        return [...prev, symptom];
      }
    });
  };

  const handleNext = () => {
    onNext(selectedSymptoms);
  };

  const renderSymptomsList = () => {
    if (showCategories) {
      return Object.entries(symptomsByCategory).map(([category, symptoms]) => (
        <View key={category} style={styles.categoryContainer}>
          <Text style={styles.categoryTitle}>{category}</Text>
          {symptoms.map((symptom) => (
            <TouchableOpacity
              key={symptom}
              style={[
                styles.symptomButton,
                selectedSymptoms.includes(symptom) && styles.symptomButtonSelected,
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
      ));
    } else {
      return commonSymptoms.map((symptom) => (
        <TouchableOpacity
          key={symptom}
          style={[
            styles.symptomButton,
            selectedSymptoms.includes(symptom) && styles.symptomButtonSelected,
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
      ));
    }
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
        <Text style={styles.title}>Current Symptoms</Text>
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
          Please select any symptoms you're currently experiencing or have experienced recently.
        </Text>

        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          {renderSymptomsList()}
          
          <TouchableOpacity
            style={styles.noneButton}
            onPress={() => setSelectedSymptoms([])}
          >
            <Text style={styles.noneText}>No symptoms / Clear All</Text>
          </TouchableOpacity>
        </ScrollView>

        {selectedSymptoms.length > 0 && (
          <View style={styles.selectedContainer}>
            <Text style={styles.selectedTitle}>
              Selected ({selectedSymptoms.length}):
            </Text>
            <Text style={styles.selectedText}>
              {selectedSymptoms.join(', ')}
            </Text>
          </View>
        )}

        <TouchableOpacity
          style={styles.nextButton}
          onPress={handleNext}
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
            <Text style={styles.modalTitle}>Symptoms Info</Text>
            <Text style={styles.modalText}>
              Symptoms may signal a reaction or change in your condition. Reporting them helps us adjust dosage and flag anything concerning.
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
    marginBottom: 20,
    lineHeight: 24,
  },
  toggleButton: {
    backgroundColor: '#e2e8f0',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignSelf: 'center',
    marginBottom: 20,
  },
  toggleText: {
    fontSize: 14,
    color: '#4a5568',
    fontWeight: '600',
  },
  scrollView: {
    flex: 1,
    marginBottom: 20,
  },
  categoryContainer: {
    marginBottom: 20,
  },
  categoryTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2d3748',
    marginBottom: 10,
    paddingHorizontal: 10,
  },
  symptomButton: {
    backgroundColor: '#ffffff',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  symptomButtonSelected: {
    backgroundColor: '#3ba99c',
    borderColor: '#3ba99c',
  },
  symptomText: {
    fontSize: 15,
    color: '#4a5568',
    fontWeight: '500',
  },
  symptomTextSelected: {
    color: '#ffffff',
    fontWeight: '600',
  },
  noneButton: {
    backgroundColor: '#f7fafc',
    paddingVertical: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    marginTop: 20,
  },
  noneText: {
    fontSize: 16,
    color: '#4a5568',
    textAlign: 'center',
    fontWeight: '600',
  },
  selectedContainer: {
    backgroundColor: '#e6fffa',
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#3ba99c',
  },
  selectedTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2d3748',
    marginBottom: 5,
  },
  selectedText: {
    fontSize: 14,
    color: '#4a5568',
    lineHeight: 20,
  },
  nextButton: {
    backgroundColor: '#3ba99c',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  nextButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#ffffff',
  },
});
