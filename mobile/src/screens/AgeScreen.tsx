import React, { useRef, useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, ScrollView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { theme, globalStyles } from '../styles/theme';

interface AgeScreenProps {
  value: string;
  onNext: (value: string) => void;
  onBack: () => void;
}

// Generate years from 1940 to 2010
const years = Array.from({ length: 71 }, (_, i) => (1940 + i).toString());

export const AgeScreen: React.FC<AgeScreenProps> = ({ 
  value, 
  onNext, 
  onBack
}) => {
  const [selectedYear, setSelectedYear] = useState(value);
  const scrollViewRef = useRef<ScrollView>(null);
  const isValid = selectedYear.length > 0;

  const handleNext = () => {
    if (isValid) {
      onNext(selectedYear);
    }
  };

  useEffect(() => {
    if (selectedYear && scrollViewRef.current) {
      const selectedIndex = years.indexOf(selectedYear);
      if (selectedIndex >= 0) {
        // Scroll to position the selected year in the middle
        const itemHeight = 40;
        const scrollPosition = selectedIndex * itemHeight - 100;
        scrollViewRef.current.scrollTo({ y: Math.max(0, scrollPosition), animated: true });
      }
    }
  }, [selectedYear]);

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
        
        {/* Year picker container */}
        <View style={styles.pickerContainer}>
          <ScrollView
            ref={scrollViewRef}
            style={styles.scrollView}
            showsVerticalScrollIndicator={false}
            snapToInterval={40}
            decelerationRate="fast"
          >
            {years.map((year, index) => {
            const isSelected = year === selectedYear;
            const isNearSelected = Math.abs(years.indexOf(selectedYear) - index) <= 1;
              
              return (
                <TouchableOpacity
                  key={year}
                  style={[
                    styles.yearItem,
                    isSelected && styles.yearItemSelected
                  ]}
                  onPress={() => setSelectedYear(year)}
                >
                  <Text style={[
                    styles.yearText,
                    isSelected && styles.yearTextSelected,
                    !isNearSelected && !isSelected && styles.yearTextFaded
                  ]}>
                    {year}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
          
          {/* Selection indicator */}
          <View style={styles.selectionIndicator} />
          
          {/* Select button */}
          <TouchableOpacity style={styles.selectButton}>
            <Text style={styles.selectButtonText}>Select</Text>
          </TouchableOpacity>
          
          {/* Reset button */}
          {selectedYear && (
            <TouchableOpacity style={styles.resetButton} onPress={() => setSelectedYear('')}>
              <Text style={styles.resetButtonText}>Reset</Text>
            </TouchableOpacity>
          )}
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
  pickerContainer: {
    position: 'absolute',
    top: 258,
    left: 25,
    width: 341,
    height: 321,
    backgroundColor: theme.colors.background,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: 15,
    overflow: 'hidden',
  },
  scrollView: {
    flex: 1,
    paddingTop: 140,
    paddingBottom: 140,
  },
  yearItem: {
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  yearItemSelected: {
    backgroundColor: 'rgba(217, 217, 217, 0.42)',
  },
  yearText: {
    fontSize: 22.5,
    color: theme.colors.black,
  },
  yearTextSelected: {
    color: theme.colors.black,
    fontWeight: '500',
  },
  yearTextFaded: {
    opacity: 0.3,
  },
  selectionIndicator: {
    position: 'absolute',
    top: 140,
    left: 0,
    right: 0,
    height: 40,
    backgroundColor: 'rgba(217, 217, 217, 0.42)',
    borderRadius: 10,
    marginHorizontal: 14,
  },
  selectButton: {
    position: 'absolute',
    bottom: 60,
    left: 122,
    width: 66,
    backgroundColor: 'rgba(217, 217, 217, 0.42)',
    borderRadius: 10,
    paddingVertical: 6,
    alignItems: 'center',
  },
  selectButtonText: {
    fontSize: 22.5,
    color: theme.colors.black,
  },
  resetButton: {
    position: 'absolute',
    bottom: 16,
    left: 149,
    width: 79,
    backgroundColor: theme.colors.primary,
    borderRadius: 15,
    paddingVertical: 8,
    alignItems: 'center',
  },
  resetButtonText: {
    fontSize: 15,
    color: theme.colors.white,
    fontWeight: '500',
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
