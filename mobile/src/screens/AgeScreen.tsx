import React, { useRef, useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, ScrollView, Dimensions } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { theme, globalStyles } from '../styles/theme';
import { generateBirthYears, getDefaultBirthYear, getAgeFromBirthYear } from '../../lib/smartDefaults';

interface AgeScreenProps {
  value: string;
  onNext: (value: string) => void;
  onBack: () => void;
}

export const AgeScreen: React.FC<AgeScreenProps> = ({ 
  value, 
  onNext, 
  onBack
}) => {
  // Use smart defaults - current birth years and default selection
  const years = generateBirthYears();
  const [selectedYear, setSelectedYear] = useState(value || getDefaultBirthYear());
  const scrollViewRef = useRef<ScrollView>(null);
  const isValid = selectedYear.length > 0;

  const handleNext = () => {
    if (isValid) {
      onNext(selectedYear);
    }
  };

  // Auto-scroll to selected year on mount and when selection changes
  useEffect(() => {
    if (selectedYear && scrollViewRef.current) {
      const selectedIndex = years.indexOf(selectedYear);
      if (selectedIndex >= 0) {
        // Scroll to position the selected year in the center
        const itemHeight = 60;
        const visibleHeight = 240; // Height of visible picker area
        const scrollPosition = selectedIndex * itemHeight - (visibleHeight / 2) + (itemHeight / 2);
        
        setTimeout(() => {
          scrollViewRef.current?.scrollTo({ 
            y: Math.max(0, scrollPosition), 
            animated: true 
          });
        }, 150);
      }
    }
  }, [selectedYear, years]);

  const getDisplayAge = () => {
    const age = getAgeFromBirthYear(selectedYear);
    return age > 0 ? ` (${age} years old)` : '';
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      
      {/* Top section with question */}
      <View style={styles.topSection}>
        {/* Back button */}
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Image
            source={require('../../assets/images/chevron-left-5-1-4.png')}
            style={styles.backIcon}
          />
        </TouchableOpacity>
        
        {/* Question counter */}
        <Text style={styles.questionCounter}>Question 3 of 6</Text>
        
        {/* Info button */}
        <TouchableOpacity style={styles.infoButton}>
          <Image
            source={require('../../assets/images/info-1-2.png')}
            style={styles.infoIcon}
          />
        </TouchableOpacity>
        
        {/* Question title */}
        <Text style={styles.title}>What year were you born?</Text>
        
        {/* Age display */}
        {selectedYear && (
          <Text style={styles.ageDisplay}>
            Born in {selectedYear}{getDisplayAge()}
          </Text>
        )}
        
        {/* Year picker container */}
        <View style={styles.pickerContainer}>
          {/* Selection indicator overlay */}
          <View style={styles.selectionIndicator} />
          
          <ScrollView
            ref={scrollViewRef}
            style={styles.scrollView}
            showsVerticalScrollIndicator={false}
            snapToInterval={60}
            decelerationRate="fast"
            contentContainerStyle={styles.scrollContent}
          >
            {/* Top padding for centering */}
            <View style={{ height: 120 }} />
            
            {years.map((year, index) => {
              const isSelected = year === selectedYear;
              const selectedIndex = years.indexOf(selectedYear);
              const distance = Math.abs(selectedIndex - index);
              const isNearSelected = distance <= 2;
              
              return (
                <TouchableOpacity
                  key={year}
                  style={[
                    styles.yearItem,
                    isSelected && styles.yearItemSelected
                  ]}
                  onPress={() => setSelectedYear(year)}
                  activeOpacity={0.7}
                >
                  <Text style={[
                    styles.yearText,
                    isSelected && styles.yearTextSelected,
                    !isNearSelected && styles.yearTextFaded
                  ]}>
                    {year}
                  </Text>
                </TouchableOpacity>
              );
            })}
            
            {/* Bottom padding for centering */}
            <View style={{ height: 120 }} />
          </ScrollView>
        </View>
      </View>

      {/* Bottom section with decorative elements and next button */}
      <View style={styles.bottomSection}>
        {/* Decorative background shapes */}
        <View style={[styles.decorativeShape, styles.shape1]} />
        <View style={[styles.decorativeShape, styles.shape2]} />
        
        <TouchableOpacity 
          style={[styles.nextButton, !isValid && styles.nextButtonDisabled]} 
          onPress={handleNext}
          disabled={!isValid}
        >
          <Text style={[styles.nextButtonText, !isValid && styles.nextButtonTextDisabled]}>
            Next
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  topSection: {
    height: 580,
    position: 'relative',
  },
  backButton: {
    position: 'absolute',
    top: 43,
    left: 12,
    padding: 8,
    zIndex: 2,
  },
  backIcon: {
    width: 31,
    height: 31,
  },
  questionCounter: {
    position: 'absolute',
    top: 49,
    left: 144,
    width: 103,
    ...globalStyles.questionCounter,
    zIndex: 2,
  },
  infoButton: {
    position: 'absolute',
    top: 47,
    right: 46,
    padding: 8,
    zIndex: 2,
  },
  infoIcon: {
    width: 21,
    height: 21,
  },
  title: {
    position: 'absolute',
    top: 169,
    left: 29,
    width: 335,
    fontSize: 25,
    fontWeight: 'bold',
    color: theme.colors.black,
    textAlign: 'center',
    zIndex: 2,
  },
  ageDisplay: {
    position: 'absolute',
    top: 210,
    left: 29,
    width: 335,
    fontSize: 16,
    color: theme.colors.gray,
    textAlign: 'center',
    zIndex: 2,
  },
  pickerContainer: {
    position: 'absolute',
    top: 258,
    left: 25,
    width: 341,
    height: 280,
    backgroundColor: theme.colors.background,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: 15,
    overflow: 'hidden',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
  },
  yearItem: {
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  yearItemSelected: {
    // Selected styling handled by overlay
  },
  yearText: {
    fontSize: 24,
    color: theme.colors.black,
    fontWeight: '400',
  },
  yearTextSelected: {
    color: theme.colors.black,
    fontWeight: '600',
  },
  yearTextFaded: {
    opacity: 0.4,
    fontSize: 20,
  },
  selectionIndicator: {
    position: 'absolute',
    top: 120,
    left: 20,
    right: 20,
    height: 60,
    backgroundColor: 'rgba(59, 169, 156, 0.06)',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: 'rgba(59, 169, 156, 0.15)',
    zIndex: 1,
    pointerEvents: 'none',
  },
  bottomSection: {
    flex: 1,
    position: 'relative',
    justifyContent: 'flex-end',
    paddingBottom: 60,
  },
  decorativeShape: {
    position: 'absolute',
    backgroundColor: '#e9f6f2',
  },
  shape1: {
    width: 290,
    height: 290,
    borderRadius: 70,
    top: 258,
    left: -113,
    transform: [{ rotate: '-65.32deg' }],
  },
  shape2: {
    width: 402,
    height: 430,
    borderRadius: 70,
    top: 38,
    left: 242,
    transform: [{ rotate: '-12.47deg' }],
  },
  nextButton: {
    backgroundColor: theme.colors.primary,
    width: 338,
    height: 63,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    zIndex: 1,
  },
  nextButtonDisabled: {
    backgroundColor: theme.colors.grayLight,
  },
  nextButtonText: {
    color: theme.colors.white,
    fontSize: 20,
    fontWeight: 'bold',
  },
  nextButtonTextDisabled: {
    color: theme.colors.white,
  },
});
