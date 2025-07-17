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
  Modal,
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
  const [showInfoModal, setShowInfoModal] = useState(false);
  const scrollViewRef = useRef<ScrollView>(null);
  const scrollTimeout = useRef<NodeJS.Timeout | null>(null);
  const isAutoScrolling = useRef(false);
  const userInteracted = useRef(false);
  const scrollY = useRef(new Animated.Value(0)).current;
  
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
        // We need to account for the padding and center the item precisely
        const scrollPosition = selectedIndex * ITEM_HEIGHT;
        
        isAutoScrolling.current = true;
        setTimeout(() => {
          scrollViewRef.current?.scrollTo({
            y: Math.max(0, scrollPosition),
            animated: true,
          });
          
          // Update the scroll animated value to match
          scrollY.setValue(scrollPosition);
          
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
    // With our padding structure, the center item corresponds to scroll position / ITEM_HEIGHT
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
    }, 100);
  };

  const handleScrollBeginDrag = () => {
    userInteracted.current = true;
  };

  const handleYearTap = (year: string) => {
    userInteracted.current = true;
    setSelectedYear(year);
    
    // Scroll to center the tapped year
    const yearIndex = years.indexOf(year);
    if (yearIndex >= 0 && scrollViewRef.current) {
      const scrollPosition = yearIndex * ITEM_HEIGHT;
      scrollViewRef.current.scrollTo({
        y: scrollPosition,
        animated: true,
      });
      scrollY.setValue(scrollPosition);
    }
  };

  const handleMomentumScrollEnd = (event: any) => {
    // Ensure final selection is accurate when scrolling stops
    if (!isAutoScrolling.current) {
      const { contentOffset } = event.nativeEvent;
      // Calculate which item's center is closest to the picker center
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
          {/* Fixed center highlight */}
          <View style={styles.centerHighlight} />
          <Animated.ScrollView
            ref={scrollViewRef}
            style={styles.yearPicker}
            showsVerticalScrollIndicator={false}
            snapToInterval={ITEM_HEIGHT}
            decelerationRate="fast"
            contentContainerStyle={styles.pickerContent}
            onScroll={Animated.event(
              [{ nativeEvent: { contentOffset: { y: scrollY } } }],
              {
                useNativeDriver: false,
                listener: handleScroll,
              }
            )}
            onScrollBeginDrag={handleScrollBeginDrag}
            onMomentumScrollEnd={handleMomentumScrollEnd}
            scrollEventThrottle={16}
          >
            {years.map((year, index) => {
              return (
                <TouchableOpacity
                  key={year}
                  style={styles.yearItem}
                  onPress={() => handleYearTap(year)}
                  activeOpacity={0.7}
                >
                  <Animated.View
                    style={[
                      styles.yearContent,
                      {
                        opacity: scrollY.interpolate({
                          inputRange: [
                            (index - 2) * ITEM_HEIGHT,
                            (index - 1) * ITEM_HEIGHT,
                            index * ITEM_HEIGHT,
                            (index + 1) * ITEM_HEIGHT,
                            (index + 2) * ITEM_HEIGHT,
                          ],
                          outputRange: [0.3, 0.6, 1, 0.6, 0.3],
                          extrapolate: 'clamp',
                        }),
                        transform: [
                          {
                            scale: scrollY.interpolate({
                              inputRange: [
                                (index - 1) * ITEM_HEIGHT,
                                index * ITEM_HEIGHT,
                                (index + 1) * ITEM_HEIGHT,
                              ],
                              outputRange: [0.8, 1.1, 0.8],
                              extrapolate: 'clamp',
                            }),
                          },
                        ],
                      },
                    ]}
                  >
                    <Animated.Text
                      style={[
                        styles.yearText,
                        {
                          fontWeight: scrollY.interpolate({
                            inputRange: [
                              (index - 0.5) * ITEM_HEIGHT,
                              index * ITEM_HEIGHT,
                              (index + 0.5) * ITEM_HEIGHT,
                            ],
                            outputRange: ['600', '700', '600'],
                            extrapolate: 'clamp',
                          }) as any,
                          fontSize: scrollY.interpolate({
                            inputRange: [
                              (index - 0.5) * ITEM_HEIGHT,
                              index * ITEM_HEIGHT,
                              (index + 0.5) * ITEM_HEIGHT,
                            ],
                            outputRange: [24, 32, 24],
                            extrapolate: 'clamp',
                          }),
                          color: scrollY.interpolate({
                            inputRange: [
                              (index - 0.5) * ITEM_HEIGHT,
                              index * ITEM_HEIGHT,
                              (index + 0.5) * ITEM_HEIGHT,
                            ],
                            outputRange: [
                              theme.colors.text.tertiary,
                              theme.colors.text.primary,
                              theme.colors.text.tertiary,
                            ],
                            extrapolate: 'clamp',
                          }) as any,
                        },
                      ]}
                    >
                      {year}
                    </Animated.Text>
                    <Animated.Text
                      style={[
                        styles.ageHint,
                        {
                          opacity: scrollY.interpolate({
                            inputRange: [
                              (index - 0.5) * ITEM_HEIGHT,
                              index * ITEM_HEIGHT,
                              (index + 0.5) * ITEM_HEIGHT,
                            ],
                            outputRange: [0, 1, 0],
                            extrapolate: 'clamp',
                          }),
                        },
                      ]}
                    >
                      {getAgeFromBirthYear(year)} years old
                    </Animated.Text>
                  </Animated.View>
                </TouchableOpacity>
              );
            })}
          </Animated.ScrollView>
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
            <Text style={styles.modalTitle}>Question 2 of 6</Text>
            <Text style={styles.modalText}>
              Your age helps us calculate appropriate dosages and identify age-related factors 
              that might affect how medications work in your body. Different age groups may 
              require different dosing strategies for optimal safety and effectiveness.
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
  centerHighlight: {
    position: 'absolute',
    top: ITEM_HEIGHT * 2, // Position to align with the center item (accounting for padding)
    left: theme.spacing[6],
    right: theme.spacing[6],
    height: ITEM_HEIGHT,
    backgroundColor: 'rgba(79, 172, 151, 0.15)',
    borderRadius: theme.borderRadius.xl,
    borderWidth: 1,
    borderColor: 'rgba(79, 172, 151, 0.3)',
    zIndex: 1,
    pointerEvents: 'none',
  },
  yearPicker: {
    height: PICKER_HEIGHT,
  },
  pickerContent: {
    paddingTop: ITEM_HEIGHT * 2, // Exactly 2 items above center when first item is selected
    paddingBottom: ITEM_HEIGHT * 2, // Exactly 2 items below center when last item is selected
  },
  yearItem: {
    height: ITEM_HEIGHT,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: theme.spacing[4],
    position: 'relative',
  },
  yearContent: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  yearText: {
    textAlign: 'center',
  },
  ageHint: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text.secondary,
    textAlign: 'center',
    marginTop: 2,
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
});
