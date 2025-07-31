import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TextInput,
  Image,
} from 'react-native';
import { commonMedications, getMedicationsByCategory } from '../../lib/medications';

interface MedicationsScreenProps {
  value: string[];
  onNext: (medications: string[]) => Promise<void> | void;
  onBack: () => void;
  stepNumber?: number;
  totalSteps?: number;
}

export const MedicationsScreen: React.FC<MedicationsScreenProps> = ({
  value,
  onNext,
  onBack,
  stepNumber,
  totalSteps,
}) => {
  const [selectedMedications, setSelectedMedications] = useState<string[]>(value || []);
  const [customMedication, setCustomMedication] = useState<string>('');
  const [showCategories, setShowCategories] = useState(true);
  const medicationsByCategory = getMedicationsByCategory();

  const selectMedication = (medication: string) => {
    if (medication === 'Other') {
      // Don't add "Other" to the list, just clear selection for custom input
      return;
    }
    
    setSelectedMedications(prev => {
      if (prev.includes(medication)) {
        // Remove if already selected
        return prev.filter(med => med !== medication);
      } else {
        // Add if not selected
        return [...prev, medication];
      }
    });
    setCustomMedication('');
  };

  const handleNext = async () => {
    console.log('MedicationsScreen: handleNext called');
    let finalMedications = [...selectedMedications];
    
    // If there's a custom medication typed but not added, add it
    if (customMedication.trim() && !finalMedications.includes(customMedication.trim())) {
      finalMedications.push(customMedication.trim());
    }
    
    console.log('MedicationsScreen: Final medications:', finalMedications);
    
    try {
      await onNext(finalMedications);
    } catch (error) {
      console.error('MedicationsScreen: Error in onNext:', error);
    }
  };

  const isNextEnabled = () => {
    return selectedMedications.length > 0 || customMedication.trim().length > 0;
  };

  const renderMedicationsList = () => {
    if (showCategories) {
      return Object.entries(medicationsByCategory).map(([category, medications]) => (
        <View key={category} style={styles.categoryContainer}>
          <Text style={styles.categoryTitle}>{category}</Text>
          {medications.map((medication) => (
            <TouchableOpacity
              key={medication}
              style={[
                styles.medicationButton,
                selectedMedications.includes(medication) && styles.medicationButtonSelected,
              ]}
              onPress={() => selectMedication(medication)}
            >
              <Text
                style={[
                  styles.medicationText,
                  selectedMedications.includes(medication) && styles.medicationTextSelected,
                ]}
              >
                {medication}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      ));
    } else {
      return commonMedications.map((medication) => (
        <TouchableOpacity
          key={medication}
          style={[
            styles.medicationButton,
            selectedMedications.includes(medication) && styles.medicationButtonSelected,
          ]}
          onPress={() => selectMedication(medication)}
        >
          <Text
            style={[
              styles.medicationText,
              selectedMedications.includes(medication) && styles.medicationTextSelected,
            ]}
          >
            {medication}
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
        <View style={styles.titleContainer}>
          <Text style={styles.stepCounter}>Question {stepNumber} of {totalSteps}</Text>
          <Text style={styles.title}>Current Medication</Text>
        </View>
        <View style={styles.placeholder} />
      </View>

      <View style={styles.content}>
        <Text style={styles.subtitle}>
          What medications are you currently taking? Select all that apply or add custom medications.
        </Text>
        
        <View style={styles.customInputContainer}>
          <Text style={styles.customInputLabel}>Custom Medication:</Text>
          <View style={styles.inputRow}>
            <TextInput
              style={styles.customInput}
              value={customMedication}
              onChangeText={setCustomMedication}
              placeholder="Enter medication name..."
              placeholderTextColor="#a0aec0"
            />
            <TouchableOpacity
              style={[
                styles.addButton,
                !customMedication.trim() && styles.addButtonDisabled,
              ]}
              onPress={() => {
                if (customMedication.trim()) {
                  setSelectedMedications(prev => [...prev, customMedication.trim()]);
                  setCustomMedication('');
                }
              }}
              disabled={!customMedication.trim()}
            >
              <Text style={[
                styles.addButtonText,
                !customMedication.trim() && styles.addButtonTextDisabled,
              ]}>
                Add
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          {renderMedicationsList()}
          
          <TouchableOpacity
            style={styles.noneButton}
            onPress={() => {
              setSelectedMedications(['No current medication']);
              setCustomMedication('');
            }}
          >
            <Text style={styles.noneText}>No current medication</Text>
          </TouchableOpacity>
        </ScrollView>

        {selectedMedications.length > 0 && (
          <View style={styles.selectedContainer}>
            <Text style={styles.selectedTitle}>Selected:</Text>
            {selectedMedications.map((med, index) => (
              <View key={index} style={styles.selectedItemContainer}>
                <Text style={styles.selectedText}>{med}</Text>
                <TouchableOpacity
                  style={styles.removeButton}
                  onPress={() => {
                    setSelectedMedications(prev => prev.filter((_, i) => i !== index));
                  }}
                >
                  <Text style={styles.removeButtonText}>×</Text>
                </TouchableOpacity>
              </View>
            ))}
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
          <Text style={styles.nextButtonText}>Next</Text>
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
  titleContainer: {
    alignItems: 'center',
  },
  stepCounter: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4a5568',
    marginBottom: 4,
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
  customInputContainer: {
    marginBottom: 20,
  },
  customInputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2d3748',
    marginBottom: 8,
  },
  customInput: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    color: '#2d3748',
    flex: 1,
    marginRight: 10,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  addButton: {
    backgroundColor: '#3ba99c',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  addButtonDisabled: {
    backgroundColor: '#a0aec0',
  },
  addButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  addButtonTextDisabled: {
    color: '#ffffff',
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
  medicationButton: {
    backgroundColor: '#ffffff',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  medicationButtonSelected: {
    backgroundColor: '#3ba99c',
    borderColor: '#3ba99c',
  },
  medicationText: {
    fontSize: 15,
    color: '#4a5568',
    fontWeight: '500',
  },
  medicationTextSelected: {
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
    flex: 1,
  },
  selectedItemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  removeButton: {
    backgroundColor: '#e53e3e',
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },
  removeButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  nextButton: {
    backgroundColor: '#3ba99c',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  nextButtonDisabled: {
    backgroundColor: '#cbd5e0',
    shadowOpacity: 0,
    elevation: 0,
  },
  nextButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#ffffff',
  },
});
