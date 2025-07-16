import React, { useRef, useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
  SafeAreaView,
  Animated,
  Dimensions,
} from 'react-native';
import { theme } from '../styles/theme';
import { generateBirthYears, getDefaultBirthYear, getAgeFromBirthYear } from '../../lib/smartDefaults';

interface AgeScreenProps {
  value: string;
  onNext: (value: string) => void;
  onBack: () => void;
}

const { width } = Dimensions.get('window');
const ITEM_HEIGHT = 60;
const PICKER_HEIGHT = 240;
const CENTER_OFFSET = PICKER_HEIGHT / 2; // True center of the picker (120px)

export const AgeScreen: React.FC<AgeScreenProps> = ({
  value,
  onNext,
  onBack,
}) => {
  const years = generateBirthYears();
  const [selectedYear, setSelectedYear] = useState(value || getDefaultBirthYear());
  const scrollViewRef = useRef<ScrollView>(null);
  const scrollTimeout = useRef<NodeJS.Timeout | null>(null);
  const isAutoScrolling = useRef(false);
  const userInteracted = useRef(false);
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const buttonScaleAnim = useRef(new Animated.Value(0.9)).current;

  const isValid = selectedYear.length > 0;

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

  useEffect(() => {
    if (selectedYear && scrollViewRef.current && !userInteracted.current) {
      const selectedIndex = years.indexOf(selectedYear);
      if (selectedIndex >= 0) {
        // Position the selected item so its center aligns with the picker center
        // Account for the paddingVertical in pickerContent
        const scrollPosition = selectedIndex * ITEM_HEIGHT;
        
        isAutoScrolling.current = true;
        setTimeout(() => {
          scrollViewRef.current?.scrollTo({
            y: Math.max(0, scrollPosition),
            animated: true,
          });
          
          // Reset auto-scrolling flag after animation completes
          setTimeout(() => {
            isAutoScrolling.current = false;
          }, 500);
        }, 150);
      }
    }
  }, [selectedYear, years]);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (scrollTimeout.current) {
        clearTimeout(scrollTimeout.current);
      }
    };
  }, []);

  const handleScroll = (event: any) => {
    // Only respond to user-initiated scrolls, not programmatic ones
    if (isAutoScrolling.current) {
      return;
    }

    userInteracted.current = true;
    const { contentOffset } = event.nativeEvent;
    // Calculate which item's center is closest to the picker center
    // Account for the paddingVertical in pickerContent
    const centerIndex = Math.round(contentOffset.y / ITEM_HEIGHT);
    const clampedIndex = Math.max(0, Math.min(years.length - 1, centerIndex));
    
    // Clear existing timeout
    if (scrollTimeout.current) {
      clearTimeout(scrollTimeout.current);
    }
    
    // Set a small delay to avoid rapid updates during scrolling
    scrollTimeout.current = setTimeout(() => {
      const newYear = years[clampedIndex];
      if (newYear && newYear !== selectedYear) {
        setSelectedYear(newYear);
      }
    }, 150); // Increased timeout for smoother experience
  };

  const handleScrollBeginDrag = () => {
    userInteracted.current = true;
  };

  const handleYearTap = (year: string) => {
    userInteracted.current = true;
    setSelectedYear(year);
  };

  const handleMomentumScrollEnd = (event: any) => {
    // Ensure final selection is accurate when scrolling stops
    if (!isAutoScrolling.current) {
      const { contentOffset } = event.nativeEvent;
      // Calculate which item's center is closest to the picker center
      // Account for the paddingVertical in pickerContent
      const centerIndex = Math.round(contentOffset.y / ITEM_HEIGHT);
      const clampedIndex = Math.max(0, Math.min(years.length - 1, centerIndex));
      const finalYear = years[clampedIndex];
      
      if (finalYear && finalYear !== selectedYear) {
        setSelectedYear(finalYear);
      }
    }
  };

  const handleNext = () => {
    if (isValid) {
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
        onNext(selectedYear);
      });
    }
  };

  const getDisplayAge = () => {
    const age = getAgeFromBirthYear(selectedYear);
    return age > 0 ? ` (${age} years old)` : '';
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

          <View style={styles.progressContainer}>
            <Text style={styles.questionCounter}>Question 3 of 6</Text>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: '50%' }]} />
            </View>
          </View>

          <TouchableOpacity style={styles.infoButton}>
            <Image
              source={require('../../assets/images/info-1-2.png')}
              style={styles.infoIcon}
            />
          </TouchableOpacity>
        </View>

        {/* Question Section */}
        <View style={styles.questionSection}>
          <Text style={styles.questionTitle}>What year were you born?</Text>
          <Text style={styles.questionSubtitle}>
            This helps us provide age-appropriate dosage recommendations
          </Text>
          
          {selectedYear && (
            <View style={styles.selectedInfo}>
              <Text style={styles.selectedYearText}>
                {selectedYear}{getDisplayAge()}
              </Text>
            </View>
          )}
        </View>

        {/* Year Picker */}
        <View style={styles.pickerContainer}>
          <View style={styles.pickerOverlay} />
          <ScrollView
            ref={scrollViewRef}
            style={styles.yearPicker}
            showsVerticalScrollIndicator={false}
            snapToInterval={ITEM_HEIGHT}
            decelerationRate="fast"
            contentContainerStyle={styles.pickerContent}
            onScroll={handleScroll}
            onScrollBeginDrag={handleScrollBeginDrag}
            onMomentumScrollEnd={handleMomentumScrollEnd}
            scrollEventThrottle={16}
          >
            {years.map((year, index) => {
              const isSelected = year === selectedYear;
              const distance = Math.abs(years.indexOf(selectedYear) - index);
              const opacity = Math.max(0.3, 1 - distance * 0.15);
              const scale = isSelected ? 1 : Math.max(0.8, 1 - distance * 0.05);

              return (
                <TouchableOpacity
                  key={year}
                  style={[
                    styles.yearItem,
                    isSelected && styles.yearItemSelected,
                  ]}
                  onPress={() => handleYearTap(year)}
                  activeOpacity={0.7}
                >
                  <Animated.Text
                    style={[
                      styles.yearText,
                      isSelected && styles.yearTextSelected,
                      {
                        opacity,
                        transform: [{ scale }],
                      },
                    ]}
                  >
                    {year}
                  </Animated.Text>
                  {isSelected && (
                    <Text style={styles.ageHint}>
                      {getAgeFromBirthYear(year)} years old
                    </Text>
                  )}
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* Continue Button */}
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
              !isValid && styles.continueButtonDisabled,
            ]}
            onPress={handleNext}
            disabled={!isValid}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.continueButtonText,
                !isValid && styles.continueButtonTextDisabled,
              ]}
            >
              Continue
            </Text>
            <View style={styles.buttonArrow}>
              <Text style={styles.buttonArrowText}>→</Text>
            </View>
          </TouchableOpacity>
        </Animated.View>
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
    paddingHorizontal: theme.spacing[6],
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: theme.spacing[4],
    marginBottom: theme.spacing[8],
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
  progressContainer: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: theme.spacing[4],
  },
  questionCounter: {
    fontSize: theme.typography.fontSize.sm,
    fontWeight: '600',
    color: theme.colors.text.secondary,
    marginBottom: theme.spacing[2],
  },
  progressBar: {
    width: '100%',
    height: 4,
    backgroundColor: theme.colors.gray[200],
    borderRadius: theme.borderRadius.full,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: theme.colors.primary,
    borderRadius: theme.borderRadius.full,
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
  questionSection: {
    alignItems: 'center',
    marginBottom: theme.spacing[8],
  },
  questionTitle: {
    fontSize: theme.typography.fontSize['3xl'],
    fontWeight: '700',
    color: theme.colors.text.primary,
    textAlign: 'center',
    marginBottom: theme.spacing[3],
  },
  questionSubtitle: {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.secondary,
    textAlign: 'center',
    lineHeight: theme.typography.fontSize.base * theme.typography.lineHeight.relaxed,
    paddingHorizontal: theme.spacing[4],
  },
  selectedInfo: {
    marginTop: theme.spacing[4],
    paddingVertical: theme.spacing[3],
    paddingHorizontal: theme.spacing[6],
    backgroundColor: theme.colors.primaryLight,
    borderRadius: theme.borderRadius.lg,
    ...theme.shadows.sm,
  },
  selectedYearText: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: '600',
    color: theme.colors.primary,
    textAlign: 'center',
  },
  pickerContainer: {
    flex: 1,
    justifyContent: 'center',
    position: 'relative',
    marginVertical: theme.spacing[6],
  },
  pickerOverlay: {
    position: 'absolute',
    top: CENTER_OFFSET - (ITEM_HEIGHT / 2) + 30, // Move overlay down to align with the actual selected year position
    left: theme.spacing[6],
    right: theme.spacing[6],
    height: ITEM_HEIGHT,
    backgroundColor: theme.colors.primaryLight,
    borderRadius: theme.borderRadius.xl,
    opacity: 0.5,
    zIndex: 1,
    borderWidth: 1,
    borderColor: theme.colors.primary,
    ...theme.shadows.sm,
  },
  yearPicker: {
    height: PICKER_HEIGHT,
  },
  pickerContent: {
    paddingVertical: CENTER_OFFSET, // Ensure first/last items can be centered
  },
  yearItem: {
    height: ITEM_HEIGHT,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: theme.spacing[4],
    position: 'relative',
  },
  yearItemSelected: {
    zIndex: 2,
  },
  yearText: {
    fontSize: theme.typography.fontSize['2xl'],
    fontWeight: '600',
    color: theme.colors.text.tertiary,
    textAlign: 'center',
  },
  yearTextSelected: {
    color: theme.colors.text.primary,
    fontWeight: '700',
    fontSize: theme.typography.fontSize['3xl'],
  },
  ageHint: {
    position: 'absolute',
    bottom: 4,
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text.secondary,
    textAlign: 'center',
    width: '100%',
  },
  buttonContainer: {
    paddingBottom: theme.spacing[8],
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
