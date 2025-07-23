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
import { medicalConditions, getConditionsByCategory } from '../../lib/medicalConditions';

interface MedicalConditionsScreenProps {
  value: string[];
  onNext: (conditions: string[]) => void;
  onBack: () => void;
}

export const MedicalConditionsScreen: React.FC<MedicalConditionsScreenProps> = ({
  value,
  onNext,
  onBack,
}) => {
  const [selectedConditions, setSelectedConditions] = useState<string[]>(value || []);
  const [customCondition, setCustomCondition] = useState<string>('');
  const [showCategories, setShowCategories] = useState(true);
  const conditionsByCategory = getConditionsByCategory();

  const toggleCondition = (condition: string) => {
    setSelectedConditions(prev => {
      if (prev.includes(condition)) {
        return prev.filter(c => c !== condition);
      } else {
        return [...prev, condition];
      }
    });
  };

  const handleNext = () => {
    onNext(selectedConditions);
  };

  const renderConditionsList = () => {
    if (showCategories) {
      return Object.entries(conditionsByCategory).map(([category, conditions]) => (
        <View key={category} style={styles.categoryContainer}>
          <Text style={styles.categoryTitle}>{category}</Text>
          {conditions.map((condition) => (
            <TouchableOpacity
              key={condition}
              style={[
                styles.conditionButton,
                selectedConditions.includes(condition) && styles.conditionButtonSelected,
              ]}
              onPress={() => toggleCondition(condition)}
            >
              <Text
                style={[
                  styles.conditionText,
                  selectedConditions.includes(condition) && styles.conditionTextSelected,
                ]}
              >
                {condition}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      ));
    } else {
      return medicalConditions.map((condition) => (
        <TouchableOpacity
          key={condition}
          style={[
            styles.conditionButton,
            selectedConditions.includes(condition) && styles.conditionButtonSelected,
          ]}
          onPress={() => toggleCondition(condition)}
        >
          <Text
            style={[
              styles.conditionText,
              selectedConditions.includes(condition) && styles.conditionTextSelected,
            ]}
          >
            {condition}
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
        <Text style={styles.title}>Medical Conditions</Text>
        <View style={styles.placeholder} />
      </View>

      <View style={styles.content}>
        <Text style={styles.subtitle}>
          Please select any medical conditions you currently have or have had in the past.
        </Text>
        
        <View style={styles.customInputContainer}>
          <Text style={styles.customInputLabel}>Custom Medical Condition:</Text>
          <View style={styles.inputRow}>
            <TextInput
              style={styles.customInput}
              value={customCondition}
              onChangeText={setCustomCondition}
              placeholder="Enter condition name..."
              placeholderTextColor="#a0aec0"
            />
            <TouchableOpacity
              style={[
                styles.addButton,
                !customCondition.trim() && styles.addButtonDisabled,
              ]}
              onPress={() => {
                if (customCondition.trim()) {
                  setSelectedConditions(prev => [...prev, customCondition.trim()]);
                  setCustomCondition('');
                }
              }}
              disabled={!customCondition.trim()}
            >
              <Text style={[
                styles.addButtonText,
                !customCondition.trim() && styles.addButtonTextDisabled,
              ]}>
                Add
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          {renderConditionsList()}
          
          <TouchableOpacity
            style={styles.noneButton}
            onPress={() => setSelectedConditions([])}
          >
            <Text style={styles.noneText}>None / Clear All</Text>
          </TouchableOpacity>
        </ScrollView>

        {selectedConditions.length > 0 && (
          <View style={styles.selectedContainer}>
            <Text style={styles.selectedTitle}>
              Selected ({selectedConditions.length}):
            </Text>
            {selectedConditions.map((condition, index) => (
              <View key={index} style={styles.selectedItemContainer}>
                <Text style={styles.selectedText}>{condition}</Text>
                <TouchableOpacity
                  style={styles.removeButton}
                  onPress={() => {
                    setSelectedConditions(prev => prev.filter((_, i) => i !== index));
                  }}
                >
                  <Text style={styles.removeButtonText}>×</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}

        <TouchableOpacity
          style={styles.nextButton}
          onPress={handleNext}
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
  conditionButton: {
    backgroundColor: '#ffffff',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  conditionButtonSelected: {
    backgroundColor: '#3ba99c',
    borderColor: '#3ba99c',
  },
  conditionText: {
    fontSize: 15,
    color: '#4a5568',
    fontWeight: '500',
  },
  conditionTextSelected: {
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
