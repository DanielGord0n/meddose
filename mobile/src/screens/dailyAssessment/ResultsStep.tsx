import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Image,
  Linking,
  TextInput,
  Alert,
} from 'react-native';
import { theme } from '../../styles/theme';

interface ResultsStepProps {
  dosageResult: {
    isValidMedication?: boolean;
    recommendedDose: string;
    lowRange: string;
    highRange: string;
    reasoning: string;
    calculations?: string;
    sources: string[];
    considerations: string[];
    date: string;
    frequency?: string;
    maxDaily?: string;
    instructions?: string;
    duration?: string;
    warnings?: string[];
    medication?: string;
    userProfile?: any;
    assessmentData?: any;
  } | null;
  onStartOver: () => void;
  onUpdateDosage?: (additionalInfo: string) => void;
  onHome: () => void;
  isHistorical?: boolean;
}

function humanize(val: string | undefined): string | undefined {
  if (!val) return val;
  return val
    .replace(/_/g, ' ')
    .replace(/(\d) (\d)/g, '$1-$2') // e.g., 1 3 -> 1-3
    .replace(/\b\w/g, c => c.toUpperCase())
    .replace(/\b(I|Ii|Iii|Iv|V|Vi|Vii|Viii|Ix|X)\b/g, s => s.toUpperCase());
}

export const ResultsStep: React.FC<ResultsStepProps> = ({
  dosageResult,
  onStartOver,
  onUpdateDosage,
  onHome,
  isHistorical = false,
}) => {
  const [showChatInterface, setShowChatInterface] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [isUpdating, setIsUpdating] = useState(false);
  
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      day: 'numeric', 
      month: 'long', 
      year: 'numeric' 
    });
  };

  // Helper function to clean underscores from display text
  const cleanDisplayText = (text: string | undefined | null): string => {
    if (!text) return '';
    return text.replace(/_/g, ' ');
  };

  const openLink = (url: string) => {
    Linking.openURL(url).catch(err => console.error('Error opening link:', err));
  };

  const handleUpdateDosage = async () => {
    if (!chatInput.trim() || !onUpdateDosage) return;
    
    setIsUpdating(true);
    try {
      await onUpdateDosage(chatInput.trim());
      setChatInput('');
      setShowChatInterface(false);
      Alert.alert('Success', 'Your dosage recommendation has been updated based on the additional information provided.');
    } catch (error) {
      Alert.alert('Error', 'Failed to update dosage recommendation. Please try again.');
    } finally {
      setIsUpdating(false);
    }
  };

  if (!dosageResult) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorTitle}>No Recommendation Available</Text>
          <Text style={styles.errorText}>
            We're unable to provide a dosage recommendation at this time.
          </Text>
          <Text style={styles.errorExplanation}>
            This may be due to:
            {'\n'}• Insufficient information provided
            {'\n'}• Complex medication interactions requiring professional assessment
            {'\n'}• Safety concerns that require healthcare provider consultation
            {'\n\n'}Please consult with your healthcare provider for personalized medication guidance.
          </Text>
          <TouchableOpacity style={styles.retryButton} onPress={onStartOver}>
            <Text style={styles.retryButtonText}>Try Again</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.homeButton} onPress={onHome}>
            <Text style={styles.homeButtonText}>✕</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  // Check if the recommendation is a fallback/error recommendation
  const isInvalidMedication = dosageResult.isValidMedication === false || 
                              dosageResult.recommendedDose === 'Invalid Medication';
  
  const isErrorRecommendation = !dosageResult.recommendedDose || 
                                dosageResult.recommendedDose === 'N/A' ||
                                dosageResult.recommendedDose.toLowerCase().includes('consult') || 
                                dosageResult.recommendedDose.toLowerCase().includes('healthcare') ||
                                isInvalidMedication ||
                                dosageResult.lowRange === 'N/A' ||
                                dosageResult.highRange === 'N/A' ||
                                (dosageResult.lowRange && dosageResult.highRange && 
                                 dosageResult.lowRange === dosageResult.highRange && 
                                 dosageResult.lowRange === 'N/A');

  if (isErrorRecommendation) {
    return (
      <SafeAreaView style={styles.container}>
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.headerContent}>
              <View style={styles.headerTextContainer}>
                <Text style={styles.title}>Assessment Complete</Text>
                <Text style={styles.date}>{formatDate(dosageResult.date)}</Text>
              </View>
              <TouchableOpacity style={styles.homeButton} onPress={onHome}>
                <Text style={styles.homeButtonText}>✕</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* N/A Recommendation Display */}
          <View style={styles.naContainer}>
            <View style={styles.naIcon}>
              <Text style={styles.naIconText}>⚠️</Text>
            </View>
            <Text style={styles.naTitle}>Professional Consultation Required</Text>
            <Text style={styles.naSubtitle}>N/A - Recommendation Not Available</Text>
            <Text style={styles.naExplanation}>
              Based on your provided information, we recommend consulting with a healthcare provider for personalized medication guidance. This ensures your safety and optimal treatment outcomes.
            </Text>
          </View>

          {/* Reasoning Section */}
          <View style={styles.analysisContainer}>
            <Text style={styles.analysisTitle}>Why We Recommend Professional Consultation</Text>
            <View style={styles.analysisSection}>
              <Text style={styles.reasoningText}>{dosageResult.reasoning}</Text>
            </View>
          </View>

          {/* Action Buttons */}
          <View style={styles.actionButtonsContainer}>
            {!isHistorical && (
              <TouchableOpacity style={styles.primaryButton} onPress={onStartOver}>
                <Text style={styles.primaryButtonText}>Try Again</Text>
              </TouchableOpacity>
            )}
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <View style={styles.headerTextContainer}>
              <Text style={styles.title}>Today's Dosage Result</Text>
              <Text style={styles.date}>{formatDate(dosageResult.date)}</Text>
            </View>
            <TouchableOpacity style={styles.homeButton} onPress={onHome}>
              <Text style={styles.homeButtonText}>✕</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Dosage Display */}
        <View style={styles.dosageContainer}>
          <View style={styles.dosageCircle}>
            <View style={styles.dosageArc} />
            <View style={styles.dosageContent}>
              {/* Only show actual dosage if we have valid ranges */}
              {!isErrorRecommendation && dosageResult.lowRange !== 'N/A' && dosageResult.highRange !== 'N/A' ? (
                <Text style={styles.dosageRange}>{dosageResult.recommendedDose}</Text>
              ) : (
                <Text style={styles.dosageRange}>N/A</Text>
              )}
              <View style={styles.rangeLegend}>
                <Text style={styles.rangeLabelLow}>Low</Text>
                <Text style={styles.rangeLabelHigh}>High</Text>
              </View>
              <View style={styles.rangeValues}>
                <Text style={styles.rangeValueLow}>{dosageResult.lowRange}</Text>
                <Text style={styles.rangeValueHigh}>{dosageResult.highRange}</Text>
              </View>
            </View>
          </View>
          <Text style={styles.disclaimer}>
            Unsure? Speak with your healthcare provider for more personalized advice.
          </Text>
          <TouchableOpacity style={styles.faqLink} onPress={() => openLink('https://aptamer.com/faq')}>
            <Text style={styles.faqText}>To learn more visit our FAQ</Text>
          </TouchableOpacity>
        </View>

        {/* Instructions Section */}
        {dosageResult.instructions && !isErrorRecommendation && (
          <View style={styles.instructionsContainer}>
            <Text style={styles.instructionsTitle}>Instructions</Text>
            <Text style={styles.instructionsText}>{cleanDisplayText(dosageResult.instructions)}</Text>
            {dosageResult.frequency && (
              <Text style={styles.frequencyText}>
                <Text style={styles.frequencyLabel}>Frequency: </Text>
                {cleanDisplayText(dosageResult.frequency)}
              </Text>
            )}
            {dosageResult.maxDaily && (
              <Text style={styles.maxDailyText}>
                <Text style={styles.maxDailyLabel}>Maximum: </Text>
                {cleanDisplayText(dosageResult.maxDaily)}
              </Text>
            )}
          </View>
        )}

        {/* AI Analysis Section */}
        <View style={styles.analysisContainer}>
          <Text style={styles.analysisTitle}>How We Calculated This Dosage</Text>
          
          {/* Profile Information */}
          {dosageResult.userProfile && (
            <View style={styles.analysisSection}>
              <View style={styles.sectionHeader}>
                <Image source={require('../../../assets/images/user-round-pen-2-2.png')} style={styles.sectionIcon} />
                <Text style={styles.sectionTitle}>Profile Information</Text>
              </View>
              <View style={styles.profileGrid}>
                <View style={styles.profileItem}>
                  <Text style={styles.profileLabel}>Age</Text>
                  <Text style={styles.profileValue}>
                    {new Date().getFullYear() - parseInt(dosageResult.userProfile.birthYear || '1990')} years
                  </Text>
                </View>
                <View style={styles.profileItem}>
                  <Text style={styles.profileLabel}>Sex</Text>
                  <Text style={styles.profileValue}>{cleanDisplayText(dosageResult.userProfile.biologicalSex) || 'Not specified'}</Text>
                </View>
                <View style={styles.profileItem}>
                  <Text style={styles.profileLabel}>Weight</Text>
                  <Text style={styles.profileValue}>
                    {cleanDisplayText(dosageResult.userProfile.weight)} {cleanDisplayText(dosageResult.userProfile.weightUnit)}
                  </Text>
                </View>
                <View style={styles.profileItem}>
                  <Text style={styles.profileLabel}>Height</Text>
                  <Text style={styles.profileValue}>
                    {cleanDisplayText(dosageResult.userProfile.height)} {cleanDisplayText(dosageResult.userProfile.heightUnit)}
                  </Text>
                </View>
              </View>
              {dosageResult.userProfile.medicalConditions && dosageResult.userProfile.medicalConditions.length > 0 && (
                <View style={styles.conditionsContainer}>
                  <Text style={styles.conditionsLabel}>Medical Conditions:</Text>
                  <Text style={styles.conditionsText}>
                    {dosageResult.userProfile.medicalConditions.map(cleanDisplayText).join(', ')}
                  </Text>
                </View>
              )}
            </View>
          )}

          {/* Assessment Data */}
          {dosageResult.assessmentData && (
            <View style={styles.analysisSection}>
              <View style={styles.sectionHeader}>
                <Image source={require('../../../assets/images/stethoscope-7-1.png')} style={styles.sectionIcon} />
                <Text style={styles.sectionTitle}>Today's Assessment</Text>
              </View>
              <View style={styles.assessmentGrid}>
                <View style={styles.assessmentItem}>
                  <Text style={styles.assessmentLabel}>Medication Requested</Text>
                  <Text style={styles.assessmentValue}>{humanize(dosageResult.assessmentData.selectedMedication) || 'Not specified'}</Text>
                </View>
                <View style={styles.assessmentItem}>
                  <Text style={styles.assessmentLabel}>Current Mood</Text>
                  <Text style={styles.assessmentValue}>{humanize(dosageResult.assessmentData.mood) || 'Not specified'}</Text>
                </View>
                <View style={styles.assessmentItem}>
                  <Text style={styles.assessmentLabel}>Recent Medications</Text>
                  <Text style={styles.assessmentValue}>{humanize(dosageResult.assessmentData.recentMedication) || 'Not specified'}</Text>
                </View>
                <View style={styles.assessmentItem}>
                  <Text style={styles.assessmentLabel}>Last Meal</Text>
                  <Text style={styles.assessmentValue}>{humanize(dosageResult.assessmentData.lastEating) || 'Not specified'}</Text>
                </View>
                <View style={styles.assessmentItem}>
                  <Text style={styles.assessmentLabel}>Activity Level</Text>
                  <Text style={styles.assessmentValue}>{humanize(dosageResult.assessmentData.activityLevel) || 'Not specified'}</Text>
                </View>
                <View style={styles.assessmentItem}>
                  <Text style={styles.assessmentLabel}>Sleep Quality</Text>
                  <Text style={styles.assessmentValue}>{humanize(dosageResult.assessmentData.sleepQuality) || 'Not specified'}</Text>
                </View>
              </View>
            </View>
          )}

          {/* Average Dosage Reference */}
          <View style={styles.analysisSection}>
            <View style={styles.sectionHeader}>
              <Image source={require('../../../assets/images/info-1-2.png')} style={styles.sectionIcon} />
              <Text style={styles.sectionTitle}>Average Dosage Reference</Text>
            </View>
            <Text style={styles.averageDosageText}>
              Standard dosage ranges for {dosageResult.assessmentData?.selectedMedication || 'this medication'} typically fall between the recommended therapeutic ranges established by medical guidelines. Individual factors such as age, weight, medical conditions, and drug interactions are considered in the calculation.
            </Text>
          </View>

          {/* AI Analysis & Reasoning */}
          <View style={styles.analysisSection}>
            <View style={styles.sectionHeader}>
              <Text style={styles.brainIcon}>🧠</Text>
              <Text style={styles.sectionTitle}>AI Analysis</Text>
            </View>
            <Text style={styles.reasoningText}>{dosageResult.reasoning}</Text>
          </View>

          {/* Dosage Calculations */}
          {dosageResult.calculations && (
            <View style={styles.analysisSection}>
              <View style={styles.sectionHeader}>
                <Text style={styles.calculationIcon}>📊</Text>
                <Text style={styles.sectionTitle}>Dosage Calculation</Text>
              </View>
              <View style={styles.calculationContainer}>
                <Text style={styles.calculationText}>{dosageResult.calculations}</Text>
              </View>
            </View>
          )}

          {/* Key Factors */}
          {dosageResult.considerations && dosageResult.considerations.length > 0 && (
            <View style={styles.analysisSection}>
              <View style={styles.sectionHeader}>
                <Text style={styles.factorsIcon}>⚡</Text>
                <Text style={styles.sectionTitle}>Key Factors Considered</Text>
              </View>
              {dosageResult.considerations.map((consideration, index) => (
                <View key={index} style={styles.factorItem}>
                  <Text style={styles.bullet}>•</Text>
                  <Text style={styles.factorText}>{consideration}</Text>
                </View>
              ))}
            </View>
          )}

          {/* Sources and References */}

          {/* Mathematical Calculation */}
          <View style={styles.analysisSection}>
            <View style={styles.sectionHeader}>
              <Text style={styles.mathIcon}>📊</Text>
              <Text style={styles.sectionTitle}>Dosage Calculation</Text>
            </View>
            <Text style={styles.mathText}>
              The dosage recommendation is calculated using evidence-based algorithms that consider:
              {'\n\n'}• Body weight and BMI calculations
              {'\n'}• Age-adjusted dosing factors  
              {'\n'}• Drug interaction assessments
              {'\n'}• Contraindication screening
              {'\n'}• Safety margin applications
              {'\n\n'}Final range: {dosageResult.lowRange} mg - {dosageResult.highRange} mg
            </Text>
          </View>

          {/* Sources */}
          {dosageResult.sources && dosageResult.sources.length > 0 && (
            <View style={styles.analysisSection}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sourcesIcon}>📚</Text>
                <Text style={styles.sectionTitle}>Medical Sources</Text>
              </View>
              {dosageResult.sources.map((source, index) => (
                <TouchableOpacity 
                  key={index} 
                  style={styles.sourceItem}
                  onPress={() => {
                    // Handle source links - you can make these actual URLs
                    if (source.includes('http')) {
                      openLink(source);
                    } else {
                      // For demo purposes, create search URLs
                      const searchUrl = `https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(source)}`;
                      openLink(searchUrl);
                    }
                  }}
                >
                  <Text style={styles.sourceText}>{source}</Text>
                  <Text style={styles.linkIcon}>🔗</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        {/* Chat Interface for Additional Information */}
        {onUpdateDosage && (
          <View style={styles.chatContainer}>
            <TouchableOpacity
              style={styles.chatToggleButton}
              onPress={() => setShowChatInterface(!showChatInterface)}
            >
              <Text style={styles.chatToggleIcon}>💬</Text>
              <Text style={styles.chatToggleText}>
                {showChatInterface ? 'Hide Chat' : 'Need to update your dosage?'}
              </Text>
            </TouchableOpacity>

            {showChatInterface && (
              <View style={styles.chatInterface}>
                <Text style={styles.chatTitle}>Additional Information</Text>
                <Text style={styles.chatSubtitle}>
                  If you think the AI might have missed something or you have additional information that could affect your dosage, let us know:
                </Text>
                
                <TextInput
                  style={styles.chatInput}
                  value={chatInput}
                  onChangeText={setChatInput}
                  placeholder="e.g., I'm pregnant, I have kidney disease, I'm taking blood thinners..."
                  placeholderTextColor={theme.colors.text.tertiary}
                  multiline
                  numberOfLines={4}
                  textAlignVertical="top"
                />

                <View style={styles.chatButtonsContainer}>
                  <TouchableOpacity
                    style={[
                      styles.updateButton,
                      (!chatInput.trim() || isUpdating) && styles.disabledButton,
                    ]}
                    onPress={handleUpdateDosage}
                    disabled={!chatInput.trim() || isUpdating}
                  >
                    <Text
                      style={[
                        styles.updateButtonText,
                        (!chatInput.trim() || isUpdating) && styles.disabledButtonText,
                      ]}
                    >
                      {isUpdating ? 'Updating...' : 'Update Dosage'}
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.cancelButton}
                    onPress={() => {
                      setShowChatInterface(false);
                      setChatInput('');
                    }}
                  >
                    <Text style={styles.cancelButtonText}>Cancel</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          </View>
        )}

        {/* Action Buttons */}
        <View style={styles.actionButtonsContainer}>
          {!isHistorical && (
            <TouchableOpacity style={styles.startOverButton} onPress={onStartOver}>
              <Text style={styles.startOverText}>Start Over</Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity style={styles.homeActionButton} onPress={onHome}>
            <Text style={styles.homeActionButtonText}>Home</Text>
          </TouchableOpacity>
        </View>

        {/* Bottom spacing */}
        <View style={styles.bottomSpacing} />
      </ScrollView>
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    paddingTop: theme.spacing[6],
    paddingHorizontal: theme.spacing[6],
    marginBottom: theme.spacing[8],
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTextContainer: {
    alignItems: 'center',
    flex: 1,
  },
  homeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  homeButtonText: {
    fontSize: theme.typography.fontSize.lg,
    color: theme.colors.text.inverse,
  },
  title: {
    fontSize: theme.typography.fontSize['2xl'],
    fontWeight: '700',
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[2],
  },
  date: {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.secondary,
  },
  dosageContainer: {
    alignItems: 'center',
    paddingHorizontal: theme.spacing[6],
    marginBottom: theme.spacing[10],
  },
  dosageCircle: {
    width: 280,
    height: 280,
    position: 'relative',
    marginBottom: theme.spacing[6],
  },
  dosageArc: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 140,
    borderWidth: 12,
    borderColor: theme.colors.gray[200],
    borderTopColor: theme.colors.primary,
    borderRightColor: theme.colors.primary,
    borderBottomColor: theme.colors.gray[200],
    borderLeftColor: theme.colors.gray[200],
  },
  dosageContent: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dosageRange: {
    fontSize: theme.typography.fontSize['3xl'],
    fontWeight: '700',
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[4],
    flexWrap: 'wrap',
    textAlign: 'center',
  },
  rangeLegend: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: 120,
    marginBottom: theme.spacing[1],
  },
  rangeLabelLow: {
    fontSize: theme.typography.fontSize.xs,
    color: theme.colors.text.secondary,
    fontWeight: '600',
  },
  rangeLabelHigh: {
    fontSize: theme.typography.fontSize.xs,
    color: theme.colors.text.secondary,
    fontWeight: '600',
  },
  rangeValues: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: 120,
  },
  rangeValueLow: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text.primary,
    fontWeight: '600',
  },
  rangeValueHigh: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text.primary,
    fontWeight: '600',
  },
  disclaimer: {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.secondary,
    textAlign: 'center',
    lineHeight: theme.typography.fontSize.base * 1.4,
    marginBottom: theme.spacing[4],
    paddingHorizontal: theme.spacing[4],
  },
  faqLink: {
    paddingVertical: theme.spacing[2],
  },
  faqText: {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.primary,
    textAlign: 'center',
    textDecorationLine: 'underline',
  },
  instructionsContainer: {
    paddingHorizontal: theme.spacing[6],
    marginBottom: theme.spacing[6],
    padding: theme.spacing[4],
    backgroundColor: theme.colors.backgroundLight,
    borderRadius: theme.borderRadius.lg,
    marginHorizontal: theme.spacing[4],
  },
  instructionsTitle: {
    fontSize: theme.typography.fontSize.xl,
    fontWeight: '700',
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[4],
  },
  instructionsText: {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.secondary,
    lineHeight: theme.typography.fontSize.base * 1.5,
    marginBottom: theme.spacing[3],
  },
  frequencyText: {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.secondary,
    lineHeight: theme.typography.fontSize.base * 1.5,
    marginBottom: theme.spacing[2],
  },
  frequencyLabel: {
    fontWeight: '600',
    color: theme.colors.text.primary,
  },
  maxDailyText: {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.secondary,
    lineHeight: theme.typography.fontSize.base * 1.5,
  },
  maxDailyLabel: {
    fontWeight: '600',
    color: theme.colors.text.primary,
  },
  analysisContainer: {
    paddingHorizontal: theme.spacing[6],
    marginBottom: theme.spacing[8],
  },
  analysisTitle: {
    fontSize: theme.typography.fontSize.xl,
    fontWeight: '700',
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[6],
  },
  analysisSection: {
    marginBottom: theme.spacing[6],
    padding: theme.spacing[4],
    backgroundColor: theme.colors.backgroundLight,
    borderRadius: theme.borderRadius.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing[4],
  },
  sectionIcon: {
    width: 20,
    height: 20,
    marginRight: theme.spacing[2],
    tintColor: theme.colors.primary,
  },
  sectionTitle: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: '600',
    color: theme.colors.text.primary,
  },
  brainIcon: {
    fontSize: 20,
    marginRight: theme.spacing[2],
  },
  factorsIcon: {
    fontSize: 20,
    marginRight: theme.spacing[2],
  },
  calculationIcon: {
    fontSize: 20,
    marginRight: theme.spacing[2],
  },
  calculationContainer: {
    backgroundColor: theme.colors.gray[50],
    padding: theme.spacing[4],
    borderRadius: theme.borderRadius.base,
    borderLeftWidth: 4,
    borderLeftColor: theme.colors.primary,
  },
  calculationText: {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.primary,
    fontFamily: 'monospace',
    lineHeight: theme.typography.fontSize.base * 1.5,
  },
  mathIcon: {
    fontSize: 20,
    marginRight: theme.spacing[2],
  },
  sourcesIcon: {
    fontSize: 20,
    marginRight: theme.spacing[2],
  },
  profileGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -theme.spacing[2],
  },
  profileItem: {
    width: '50%',
    paddingHorizontal: theme.spacing[2],
    marginBottom: theme.spacing[3],
  },
  profileLabel: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text.secondary,
    marginBottom: theme.spacing[1],
  },
  profileValue: {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.primary,
    fontWeight: '500',
  },
  conditionsContainer: {
    marginTop: theme.spacing[4],
    paddingTop: theme.spacing[4],
    borderTopWidth: 1,
    borderTopColor: theme.colors.border.light,
  },
  conditionsLabel: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text.secondary,
    marginBottom: theme.spacing[2],
  },
  conditionsText: {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.primary,
    fontWeight: '500',
  },
  assessmentGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -theme.spacing[2],
  },
  assessmentItem: {
    width: '50%',
    paddingHorizontal: theme.spacing[2],
    marginBottom: theme.spacing[3],
  },
  assessmentLabel: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text.secondary,
    marginBottom: theme.spacing[1],
  },
  assessmentValue: {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.primary,
    fontWeight: '500',
  },
  averageDosageText: {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.secondary,
    lineHeight: theme.typography.fontSize.base * 1.5,
  },
  factorItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: theme.spacing[2],
  },
  bullet: {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.primary,
    marginRight: theme.spacing[2],
    lineHeight: theme.typography.fontSize.base * 1.5,
  },
  factorText: {
    flex: 1,
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.primary,
    lineHeight: theme.typography.fontSize.base * 1.5,
  },
  mathText: {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.primary,
    lineHeight: theme.typography.fontSize.base * 1.5,
  },
  sourceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: theme.spacing[3],
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border.light,
  },
  sourceText: {
    flex: 1,
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.primary,
    textDecorationLine: 'underline',
  },
  linkIcon: {
    fontSize: 16,
    marginLeft: theme.spacing[2],
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.backgroundLight,
    paddingVertical: theme.spacing[4],
    paddingHorizontal: theme.spacing[6],
    borderRadius: theme.borderRadius.lg,
    marginBottom: theme.spacing[3],
  },
  actionIcon: {
    width: 20,
    height: 20,
    marginRight: theme.spacing[3],
    tintColor: theme.colors.primary,
  },
  actionText: {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.primary,
    fontWeight: '600',
  },
  startOverButton: {
    alignItems: 'center',
    paddingVertical: theme.spacing[4],
    paddingHorizontal: theme.spacing[6],
    borderRadius: theme.borderRadius.lg,
    borderWidth: 2,
    borderColor: theme.colors.gray[300],
  },
  startOverText: {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.secondary,
    fontWeight: '600',
  },
  homeActionButton: {
    alignItems: 'center',
    paddingVertical: theme.spacing[4],
    paddingHorizontal: theme.spacing[6],
    borderRadius: theme.borderRadius.lg,
    backgroundColor: theme.colors.primary,
    marginTop: theme.spacing[3],
  },
  homeActionButtonText: {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.inverse,
    fontWeight: '600',
  },
  bottomSpacing: {
    height: theme.spacing[20],
  },
  rangeLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: 120,
  },
  chatContainer: {
    paddingHorizontal: theme.spacing[6],
    marginBottom: theme.spacing[6],
  },
  chatToggleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.backgroundLight,
    paddingVertical: theme.spacing[4],
    paddingHorizontal: theme.spacing[6],
    borderRadius: theme.borderRadius.lg,
    borderWidth: 2,
    borderColor: theme.colors.primary,
  },
  chatToggleIcon: {
    fontSize: 20,
    marginRight: theme.spacing[2],
  },
  chatToggleText: {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.primary,
    fontWeight: '600',
  },
  chatInterface: {
    backgroundColor: theme.colors.backgroundLight,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing[4],
    marginTop: theme.spacing[4],
    borderWidth: 1,
    borderColor: theme.colors.border.light,
  },
  chatTitle: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: '700',
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[2],
  },
  chatSubtitle: {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.secondary,
    marginBottom: theme.spacing[4],
    lineHeight: theme.typography.fontSize.base * 1.4,
  },
  chatInput: {
    backgroundColor: theme.colors.background,
    borderRadius: theme.borderRadius.lg,
    paddingVertical: theme.spacing[3],
    paddingHorizontal: theme.spacing[4],
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.primary,
    borderWidth: 1,
    borderColor: theme.colors.border.light,
    minHeight: 100,
    marginBottom: theme.spacing[4],
  },
  chatButtonsContainer: {
    flexDirection: 'row',
    gap: theme.spacing[3],
  },
  updateButton: {
    flex: 1,
    backgroundColor: theme.colors.primary,
    paddingVertical: theme.spacing[3],
    paddingHorizontal: theme.spacing[4],
    borderRadius: theme.borderRadius.lg,
    alignItems: 'center',
  },
  updateButtonText: {
    fontSize: theme.typography.fontSize.base,
    fontWeight: '600',
    color: '#ffffff',
  },
  cancelButton: {
    flex: 1,
    backgroundColor: 'transparent',
    paddingVertical: theme.spacing[3],
    paddingHorizontal: theme.spacing[4],
    borderRadius: theme.borderRadius.lg,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.border.light,
  },
  cancelButtonText: {
    fontSize: theme.typography.fontSize.base,
    fontWeight: '600',
    color: theme.colors.text.secondary,
  },
  disabledButton: {
    backgroundColor: theme.colors.gray[300],
  },
  disabledButtonText: {
    color: theme.colors.text.tertiary,
  },
  // Error and N/A styles
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.spacing[6],
  },
  errorTitle: {
    fontSize: theme.typography.fontSize['2xl'],
    fontWeight: '700',
    color: theme.colors.text.primary,
    textAlign: 'center',
    marginBottom: theme.spacing[4],
  },
  errorText: {
    fontSize: theme.typography.fontSize.lg,
    color: theme.colors.text.secondary,
    textAlign: 'center',
    marginBottom: theme.spacing[4],
  },
  errorExplanation: {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.secondary,
    textAlign: 'center',
    lineHeight: theme.typography.fontSize.base * 1.4,
    marginBottom: theme.spacing[6],
  },
  retryButton: {
    backgroundColor: theme.colors.primary,
    paddingVertical: theme.spacing[4],
    paddingHorizontal: theme.spacing[8],
    borderRadius: theme.borderRadius.lg,
    marginBottom: theme.spacing[4],
  },
  retryButtonText: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: '600',
    color: '#ffffff',
  },
  naContainer: {
    backgroundColor: theme.colors.backgroundLight,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing[6],
    margin: theme.spacing[6],
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#f59e0b',
  },
  naIcon: {
    marginBottom: theme.spacing[4],
  },
  naIconText: {
    fontSize: 48,
  },
  naTitle: {
    fontSize: theme.typography.fontSize['2xl'],
    fontWeight: '700',
    color: theme.colors.text.primary,
    textAlign: 'center',
    marginBottom: theme.spacing[2],
  },
  naSubtitle: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: '600',
    color: '#f59e0b',
    textAlign: 'center',
    marginBottom: theme.spacing[4],
  },
  naExplanation: {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.secondary,
    textAlign: 'center',
    lineHeight: theme.typography.fontSize.base * 1.4,
  },
  reasoningText: {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.secondary,
    lineHeight: theme.typography.fontSize.base * 1.4,
  },
  actionButtonsContainer: {
    padding: theme.spacing[6],
  },
  primaryButton: {
    backgroundColor: theme.colors.primary,
    paddingVertical: theme.spacing[4],
    paddingHorizontal: theme.spacing[8],
    borderRadius: theme.borderRadius.lg,
    alignItems: 'center',
  },
  primaryButtonText: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: '600',
    color: '#ffffff',
  },
});

export default ResultsStep;
