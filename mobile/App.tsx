"use client"

import { useState, useEffect, useRef } from "react"
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  Animated,
  Dimensions,
  Alert,
} from "react-native"
import { StatusBar } from "expo-status-bar"
import {
  type FormData,
  calculateDosage,
  type DosageResult,
  validateNumericInput,
  validateEmail,
  validateName,
  validateYear,
  validatePassword,
} from "./lib/types"
import { biologicalSexOptions } from "./lib/options"
import { medicalConditions } from "./lib/medicalConditions"
import { medications, symptoms, moodOptions } from "./lib/medications"

const { width, height } = Dimensions.get("window")

// Generate years from 1900 to 2025
const years = Array.from({ length: 126 }, (_, i) => (1900 + i).toString())

export default function App(): JSX.Element {
  const [currentScreen, setCurrentScreen] = useState<number>(-1) // Start with splash -  not working properly
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    biologicalSex: "",
    birthYear: "",
    weight: "",
    weightUnit: "kg",
    height: "",
    heightUnit: "cm",
    medicalConditions: [],
    medication: "",
    symptoms: [],
    mood: "",
    email: "",
    password: "",
  })
  const [dosageResult, setDosageResult] = useState<DosageResult | null>(null)
  const [privacyAccepted, setPrivacyAccepted] = useState<boolean>(false)
  const [healthDataAccepted, setHealthDataAccepted] = useState<boolean>(false)
  const [passwordValidation, setPasswordValidation] = useState({
    length: false,
    uppercase: false,
    lowercase: false,
    number: false,
    special: false,
    isValid: false,
  })
  const [showMedicationDropdown, setShowMedicationDropdown] = useState<boolean>(false)
  const [loadingProgress, setLoadingProgress] = useState<number>(0)

  // Animation values
  const fadeAnim = new Animated.Value(0)
  const scaleAnim = new Animated.Value(0.8)

  // Ref for year picker scroll view
  const yearScrollViewRef = useRef<ScrollView>(null)

  useEffect(() => {
    if (currentScreen === -1) {
      // Splash screen animation
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ]).start()

      // Auto-transition after 3 seconds
      const timer = setTimeout(() => {
        setCurrentScreen(1) // Skip the welcome screen, go directly to first name
      }, 3000)

      return () => clearTimeout(timer)
    }
  }, [currentScreen])

  useEffect(() => {
    if (currentScreen === 15) {
      // Multi-stage loading animation
      const stages = [
        { progress: 30, duration: 1000 },
        { progress: 90, duration: 1500 },
        { progress: 100, duration: 500 },
      ]

      let currentStage = 0

      const animateStage = () => {
        if (currentStage < stages.length) {
          const stage = stages[currentStage]
          setLoadingProgress(stage.progress)

          setTimeout(() => {
            currentStage++
            if (currentStage < stages.length) {
              animateStage()
            } else {
              setCurrentScreen(16) // Go to results
            }
          }, stage.duration)
        }
      }

      animateStage()
    }
  }, [currentScreen])

  // Fixed year picker scroll - only scroll once when screen loads
  useEffect(() => {
    if (currentScreen === 3 && yearScrollViewRef.current) {
      const timer = setTimeout(() => {
        const selectPosition = 27 * 57
        yearScrollViewRef.current?.scrollTo({ y: selectPosition, animated: true })
      }, 300) // Increased delay to avoid auto scrolling issues

      return () => clearTimeout(timer)
    }
  }, [currentScreen])

  const nextScreen = (): void => setCurrentScreen(currentScreen + 1)
  const previousScreen = (): void => setCurrentScreen(currentScreen - 1)

  const updateFormData = (field: keyof FormData, value: string | string[]): void => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleNumericInput = (field: keyof FormData, value: string): void => {
    const numericValue = validateNumericInput(value)
    updateFormData(field, numericValue)
  }

  const handleNameInput = (field: keyof FormData, value: string): void => {
    const nameValue = validateName(value)
    updateFormData(field, nameValue)
  }

  const toggleMedicalCondition = (condition: string): void => {
    const current = formData.medicalConditions
    if (current.includes(condition)) {
      updateFormData(
        "medicalConditions",
        current.filter((c) => c !== condition),
      )
    } else {
      updateFormData("medicalConditions", [...current, condition])
    }
  }

  const toggleSymptom = (symptom: string): void => {
    const current = formData.symptoms
    if (current.includes(symptom)) {
      updateFormData(
        "symptoms",
        current.filter((s) => s !== symptom),
      )
    } else {
      updateFormData("symptoms", [...current, symptom])
    }
  }

  const handlePasswordChange = (password: string): void => {
    updateFormData("password", password)
    const validation = validatePassword(password)
    setPasswordValidation(validation)
  }

  const validateCurrentScreen = (): boolean => {
    switch (currentScreen) {
      case 1:
        if (!formData.firstName.trim()) {
          Alert.alert("Validation Error", "Please enter your first name")
          return false
        }
        return true
      case 3:
        if (!validateYear(formData.birthYear)) {
          Alert.alert("Validation Error", "Please select a valid birth year")
          return false
        }
        return true
      case 4:
        const weight = Number.parseFloat(formData.weight)
        if (!weight || weight <= 0 || weight > 1000) {
          Alert.alert("Validation Error", "Please enter a valid weight (1-1000)")
          return false
        }
        return true
      case 5:
        const height = Number.parseFloat(formData.height)
        const maxHeight = formData.heightUnit === "cm" ? 300 : 10
        if (!height || height <= 0 || height > maxHeight) {
          Alert.alert("Validation Error", `Please enter a valid height (1-${maxHeight} ${formData.heightUnit})`)
          return false
        }
        return true
      case 7:
        if (!formData.medication) {
          Alert.alert("Validation Error", "Please select a medication")
          return false
        }
        return true
      case 9:
        if (!formData.mood) {
          Alert.alert("Validation Error", "Please select how you're feeling today")
          return false
        }
        return true
      case 10:
        if (!validateEmail(formData.email)) {
          Alert.alert("Validation Error", "Please enter a valid email address")
          return false
        }
        return true
      case 11:
        if (!passwordValidation.isValid) {
          Alert.alert("Validation Error", "Please ensure your password meets all requirements")
          return false
        }
        return true
      default:
        return true
    }
  }

  const handleNext = (): void => {
    if (validateCurrentScreen()) {
      nextScreen()
    }
  }

  const calculateAndShowDosage = (): void => {
    const result = calculateDosage(formData)
    setDosageResult(result)
    setCurrentScreen(15) // Loading screen first
  }

  // Splash Screen (Screen -1)
  if (currentScreen === -1) {
    return (
      <View style={styles.splashContainer}>
        <StatusBar style="light" />
        <Animated.View
          style={[
            styles.splashContent,
            {
              opacity: fadeAnim,
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          <Text style={styles.splashLogo}>APTAMER</Text>
          <Text style={styles.splashSubtitle}>THERAPEUTICS</Text>
        </Animated.View>
      </View>
    )
  }

  // Screen 1: First Name
  if (currentScreen === 1) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar style="dark" />
        <View style={styles.formHeader}>
          <TouchableOpacity onPress={() => setCurrentScreen(-1)} style={styles.backButton}>
            <Text style={styles.backButtonText}>←</Text>
          </TouchableOpacity>
          <Text style={styles.questionNumber}>Question 1 of 8</Text>
        </View>

        <ScrollView contentContainerStyle={styles.formContainer}>
          <Text style={styles.questionTitle}>What is your name?</Text>

          <TextInput
            style={styles.textInput}
            placeholder="First name"
            value={formData.firstName}
            onChangeText={(value) => handleNameInput("firstName", value)}
            placeholderTextColor="#9CA3AF"
            maxLength={50}
          />

          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={[styles.primaryButton, !formData.firstName && styles.disabledButton]}
              onPress={handleNext}
              disabled={!formData.firstName}
            >
              <Text style={styles.primaryButtonText}>Next</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    )
  }

  // Screen 2: Biological Sex
  if (currentScreen === 2) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar style="dark" />
        <View style={styles.formHeader}>
          <TouchableOpacity onPress={previousScreen} style={styles.backButton}>
            <Text style={styles.backButtonText}>←</Text>
          </TouchableOpacity>
          <Text style={styles.questionNumber}>Question 2 of 8</Text>
        </View>

        <ScrollView contentContainerStyle={styles.formContainer}>
          <Text style={styles.questionTitle}>What is your biological sex?</Text>

          <View style={styles.optionsContainer}>
            {biologicalSexOptions.map((option) => (
              <TouchableOpacity
                key={option.key}
                style={[styles.optionButton, formData.biologicalSex === option.key && styles.selectedOption]}
                onPress={() => updateFormData("biologicalSex", option.key)}
              >
                <Text style={[styles.optionText, formData.biologicalSex === option.key && styles.selectedOptionText]}>
                  {option.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={[styles.primaryButton, !formData.biologicalSex && styles.disabledButton]}
              onPress={nextScreen}
              disabled={!formData.biologicalSex}
            >
              <Text style={styles.primaryButtonText}>Next</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    )
  }

  // Screen 3: Birth Year  auto scroll issue 
  if (currentScreen === 3) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar style="dark" />
        <View style={styles.formHeader}>
          <TouchableOpacity onPress={previousScreen} style={styles.backButton}>
            <Text style={styles.backButtonText}>←</Text>
          </TouchableOpacity>
          <Text style={styles.questionNumber}>Question 3 of 8</Text>
        </View>

        <View style={styles.formContainer}>
          <Text style={styles.questionTitle}>What year were you born?</Text>

          <View style={styles.simpleYearPickerContainer}>
            <ScrollView
              ref={yearScrollViewRef}
              style={styles.simpleYearScrollContainer}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.simpleYearScrollContent}
              scrollEventThrottle={16}
            >
              {years
                .slice(-26)
                .reverse()
                .map((year) => (
                  <TouchableOpacity
                    key={year}
                    style={[
                      styles.simpleYearOptionButton,
                      formData.birthYear === year && styles.selectedSimpleYearOption,
                    ]}
                    onPress={() => updateFormData("birthYear", year)}
                  >
                    <Text
                      style={[
                        styles.simpleYearOptionText,
                        formData.birthYear === year && styles.selectedSimpleYearOptionText,
                      ]}
                    >
                      {year}
                    </Text>
                  </TouchableOpacity>
                ))}

              <TouchableOpacity
                style={[
                  styles.simpleYearOptionButton,
                  formData.birthYear === "1999" && styles.selectedSimpleYearOption,
                ]}
                onPress={() => updateFormData("birthYear", "1999")}
              >
                <Text
                  style={[
                    styles.simpleYearOptionText,
                    formData.birthYear === "1999" && styles.selectedSimpleYearOptionText,
                  ]}
                >
                  1999
                </Text>
              </TouchableOpacity>

              <View style={styles.selectPlaceholder}>
                <Text style={styles.selectPlaceholderText}>Select</Text>
              </View>

              {years
                .slice(0, -27)
                .reverse()
                .map((year) => (
                  <TouchableOpacity
                    key={year}
                    style={[
                      styles.simpleYearOptionButton,
                      formData.birthYear === year && styles.selectedSimpleYearOption,
                    ]}
                    onPress={() => updateFormData("birthYear", year)}
                  >
                    <Text
                      style={[
                        styles.simpleYearOptionText,
                        formData.birthYear === year && styles.selectedSimpleYearOptionText,
                      ]}
                    >
                      {year}
                    </Text>
                  </TouchableOpacity>
                ))}
            </ScrollView>
          </View>

          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={[styles.primaryButton, !formData.birthYear && styles.disabledButton]}
              onPress={handleNext}
              disabled={!formData.birthYear}
            >
              <Text style={styles.primaryButtonText}>Next</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    )
  }

  // Screen 4: Weight
  if (currentScreen === 4) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar style="dark" />
        <View style={styles.formHeader}>
          <TouchableOpacity onPress={previousScreen} style={styles.backButton}>
            <Text style={styles.backButtonText}>←</Text>
          </TouchableOpacity>
          <Text style={styles.questionNumber}>Question 4 of 8</Text>
        </View>

        <ScrollView contentContainerStyle={styles.formContainer}>
          <Text style={styles.questionTitle}>What is your weight?</Text>

          <View style={styles.unitToggleContainer}>
            <TouchableOpacity
              style={[styles.unitToggle, formData.weightUnit === "kg" && styles.selectedUnitToggle]}
              onPress={() => updateFormData("weightUnit", "kg")}
            >
              <Text style={[styles.unitToggleText, formData.weightUnit === "kg" && styles.selectedUnitToggleText]}>
                kg
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.unitToggle, formData.weightUnit === "lbs" && styles.selectedUnitToggle]}
              onPress={() => updateFormData("weightUnit", "lbs")}
            >
              <Text style={[styles.unitToggleText, formData.weightUnit === "lbs" && styles.selectedUnitToggleText]}>
                lbs
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.numberInputContainer}>
            <TextInput
              style={styles.numberInput}
              value={formData.weight}
              onChangeText={(value) => handleNumericInput("weight", value)}
              keyboardType="numeric"
              placeholder="0"
              placeholderTextColor="#9CA3AF"
              maxLength={4}
            />
          </View>

          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={[styles.primaryButton, !formData.weight && styles.disabledButton]}
              onPress={handleNext}
              disabled={!formData.weight}
            >
              <Text style={styles.primaryButtonText}>Next</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    )
  }

  // Screen 5: Height
  if (currentScreen === 5) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar style="dark" />
        <View style={styles.formHeader}>
          <TouchableOpacity onPress={previousScreen} style={styles.backButton}>
            <Text style={styles.backButtonText}>←</Text>
          </TouchableOpacity>
          <Text style={styles.questionNumber}>Question 5 of 8</Text>
        </View>

        <ScrollView contentContainerStyle={styles.formContainer}>
          <Text style={styles.questionTitle}>What is your height?</Text>

          <View style={styles.unitToggleContainer}>
            <TouchableOpacity
              style={[styles.unitToggle, formData.heightUnit === "cm" && styles.selectedUnitToggle]}
              onPress={() => updateFormData("heightUnit", "cm")}
            >
              <Text style={[styles.unitToggleText, formData.heightUnit === "cm" && styles.selectedUnitToggleText]}>
                cm
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.unitToggle, formData.heightUnit === "ft" && styles.selectedUnitToggle]}
              onPress={() => updateFormData("heightUnit", "ft")}
            >
              <Text style={[styles.unitToggleText, formData.heightUnit === "ft" && styles.selectedUnitToggleText]}>
                ft
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.numberInputContainer}>
            <TextInput
              style={styles.numberInput}
              value={formData.height}
              onChangeText={(value) => handleNumericInput("height", value)}
              keyboardType="numeric"
              placeholder="0"
              placeholderTextColor="#9CA3AF"
              maxLength={4}
            />
          </View>

          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={[styles.primaryButton, !formData.height && styles.disabledButton]}
              onPress={handleNext}
              disabled={!formData.height}
            >
              <Text style={styles.primaryButtonText}>Next</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    )
  }

  // Screen 6: Medical Conditions
  if (currentScreen === 6) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar style="dark" />
        <View style={styles.formHeader}>
          <TouchableOpacity onPress={previousScreen} style={styles.backButton}>
            <Text style={styles.backButtonText}>←</Text>
          </TouchableOpacity>
          <Text style={styles.questionNumber}>Question 6 of 8</Text>
        </View>

        <View style={styles.formContainer}>
          <Text style={styles.questionTitle}>Do you have any medical conditions?</Text>
          <Text style={styles.questionSubtitle}>Select all that apply</Text>

          <ScrollView style={styles.conditionsScrollView} showsVerticalScrollIndicator={false}>
            <View style={styles.conditionsContainer}>
              {medicalConditions.map((condition) => (
                <TouchableOpacity
                  key={condition}
                  style={[
                    styles.conditionButton,
                    formData.medicalConditions.includes(condition) && styles.selectedCondition,
                  ]}
                  onPress={() => toggleMedicalCondition(condition)}
                >
                  <Text
                    style={[
                      styles.conditionText,
                      formData.medicalConditions.includes(condition) && styles.selectedConditionText,
                    ]}
                  >
                    {condition}
                  </Text>
                  {formData.medicalConditions.includes(condition) && <Text style={styles.checkmark}>✓</Text>}
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>

          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.primaryButton} onPress={nextScreen}>
              <Text style={styles.primaryButtonText}>Next</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    )
  }

  // Screen 7: Medication Selection
  if (currentScreen === 7) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar style="dark" />
        <View style={styles.formHeader}>
          <TouchableOpacity onPress={previousScreen} style={styles.backButton}>
            <Text style={styles.backButtonText}>←</Text>
          </TouchableOpacity>
          <Text style={styles.questionNumber}>Question 7 of 8</Text>
        </View>

        <ScrollView contentContainerStyle={styles.formContainer}>
          <Text style={styles.questionTitle}>Which medication would you like a dosage recommendation for?</Text>

          <View style={styles.dropdownContainer}>
            <TouchableOpacity
              style={styles.dropdownButton}
              onPress={() => setShowMedicationDropdown(!showMedicationDropdown)}
            >
              <Text style={[styles.dropdownButtonText, !formData.medication && styles.placeholderText]}>
                {formData.medication || "Select your medication"}
              </Text>
              <Text style={styles.dropdownArrow}>{showMedicationDropdown ? "▲" : "▼"}</Text>
            </TouchableOpacity>

            {showMedicationDropdown && (
              <View style={styles.dropdownList}>
                <ScrollView style={styles.dropdownScrollView} nestedScrollEnabled>
                  {medications.map((medication) => (
                    <TouchableOpacity
                      key={medication}
                      style={[styles.dropdownItem, formData.medication === medication && styles.selectedDropdownItem]}
                      onPress={() => {
                        updateFormData("medication", medication)
                        setShowMedicationDropdown(false)
                      }}
                    >
                      <Text
                        style={[
                          styles.dropdownItemText,
                          formData.medication === medication && styles.selectedDropdownItemText,
                        ]}
                      >
                        {medication}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>
            )}
          </View>

          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={[styles.primaryButton, !formData.medication && styles.disabledButton]}
              onPress={handleNext}
              disabled={!formData.medication}
            >
              <Text style={styles.primaryButtonText}>Next</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    )
  }

  // Screen 8: Symptoms
  if (currentScreen === 8) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar style="dark" />
        <View style={styles.formHeader}>
          <TouchableOpacity onPress={previousScreen} style={styles.backButton}>
            <Text style={styles.backButtonText}>←</Text>
          </TouchableOpacity>
          <Text style={styles.questionNumber}>Question 8 of 8</Text>
        </View>

        <ScrollView contentContainerStyle={styles.formContainer}>
          <Text style={styles.questionTitle}>Are you feeling any symptoms today?</Text>
          <Text style={styles.questionSubtitle}>Select all that apply</Text>

          <View style={styles.symptomsContainer}>
            {symptoms.map((symptom) => (
              <TouchableOpacity
                key={symptom}
                style={[styles.symptomButton, formData.symptoms.includes(symptom) && styles.selectedSymptom]}
                onPress={() => toggleSymptom(symptom)}
              >
                <Text style={[styles.symptomText, formData.symptoms.includes(symptom) && styles.selectedSymptomText]}>
                  {symptom}
                </Text>
                {formData.symptoms.includes(symptom) && <Text style={styles.checkmark}>✓</Text>}
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.primaryButton} onPress={nextScreen}>
              <Text style={styles.primaryButtonText}>Next</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    )
  }

  // Screen 9: Mood/How are you feeling
  if (currentScreen === 9) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar style="dark" />
        <View style={styles.formHeader}>
          <TouchableOpacity onPress={previousScreen} style={styles.backButton}>
            <Text style={styles.backButtonText}>←</Text>
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={styles.formContainer}>
          <Text style={styles.questionTitle}>How are you feeling today?</Text>

          <View style={styles.moodContainer}>
            {moodOptions.map((option) => (
              <TouchableOpacity
                key={option.value}
                style={[styles.moodButton, formData.mood === option.value && styles.selectedMood]}
                onPress={() => updateFormData("mood", option.value)}
              >
                <Text style={styles.moodEmoji}>{option.emoji}</Text>
                <Text style={[styles.moodLabel, formData.mood === option.value && styles.selectedMoodLabel]}>
                  {option.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={[styles.primaryButton, !formData.mood && styles.disabledButton]}
              onPress={handleNext}
              disabled={!formData.mood}
            >
              <Text style={styles.primaryButtonText}>Next</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    )
  }

  // Screen 10: Create Account (Email)
  if (currentScreen === 10) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar style="dark" />
        <View style={styles.formHeader}>
          <TouchableOpacity onPress={previousScreen} style={styles.backButton}>
            <Text style={styles.backButtonText}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerLogo}>APTAMER</Text>
        </View>

        <ScrollView contentContainerStyle={styles.accountContainer}>
          <Text style={styles.accountTitle}>Create your account</Text>
          <Text style={styles.accountSubtitle}>Get started — just one more simple steps and you're all set.</Text>

          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Email</Text>
            <TextInput
              style={[styles.emailInput, !validateEmail(formData.email) && formData.email && styles.invalidInput]}
              placeholder="yourname@example.com"
              value={formData.email}
              onChangeText={(value) => updateFormData("email", value.toLowerCase().trim())}
              keyboardType="email-address"
              autoCapitalize="none"
              placeholderTextColor="#9CA3AF"
              maxLength={100}
            />
            {!validateEmail(formData.email) && formData.email && (
              <Text style={styles.errorText}>Please enter a valid email address</Text>
            )}
          </View>

          <Text style={styles.termsText}>
            By signing up, you agree to the <Text style={styles.linkText}>Terms of Service</Text> and{" "}
            <Text style={styles.linkText}>Privacy Policy</Text>.
          </Text>

          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={[
                styles.primaryButton,
                (!formData.email || !validateEmail(formData.email)) && styles.disabledButton,
              ]}
              onPress={handleNext}
              disabled={!formData.email || !validateEmail(formData.email)}
            >
              <Text style={styles.primaryButtonText}>Continue</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    )
  }

  // Screen 11: Create Password 
  if (currentScreen === 11) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar style="dark" />
        <View style={styles.formHeader}>
          <TouchableOpacity onPress={previousScreen} style={styles.backButton}>
            <Text style={styles.backButtonText}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerLogo}>APTAMER</Text>
        </View>

        <ScrollView contentContainerStyle={styles.accountContainer}>
          <Text style={styles.accountTitle}>Create a password</Text>
          <Text style={styles.accountSubtitle}>Get started — just one more simple steps and you're all set.</Text>

          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Password</Text>
            <TextInput
              style={styles.passwordInput}
              placeholder="Enter your password"
              value={formData.password}
              onChangeText={handlePasswordChange}
              secureTextEntry
              placeholderTextColor="#9CA3AF"
              maxLength={50}
            />
          </View>

          <View style={styles.requirementsContainer}>
            <Text style={styles.requirementsTitle}>Your password must contain:</Text>

            <View style={styles.requirementItem}>
              <Text style={[styles.requirementBullet, passwordValidation.length && styles.requirementMet]}>
                {passwordValidation.length ? "✓" : "•"}
              </Text>
              <Text style={[styles.requirementText, passwordValidation.length && styles.requirementMet]}>
                At a minimum of 8 characters
              </Text>
            </View>

            <View style={styles.requirementItem}>
              <Text style={[styles.requirementBullet, passwordValidation.uppercase && styles.requirementMet]}>
                {passwordValidation.uppercase ? "✓" : "•"}
              </Text>
              <Text style={[styles.requirementText, passwordValidation.uppercase && styles.requirementMet]}>
                One uppercase and lowercase letters
              </Text>
            </View>

            <View style={styles.requirementItem}>
              <Text style={[styles.requirementBullet, passwordValidation.number && styles.requirementMet]}>
                {passwordValidation.number ? "✓" : "•"}
              </Text>
              <Text style={[styles.requirementText, passwordValidation.number && styles.requirementMet]}>
                One number
              </Text>
            </View>

            <View style={styles.requirementItem}>
              <Text style={[styles.requirementBullet, passwordValidation.special && styles.requirementMet]}>
                {passwordValidation.special ? "✓" : "•"}
              </Text>
              <Text style={[styles.requirementText, passwordValidation.special && styles.requirementMet]}>
                One special character
              </Text>
            </View>
          </View>

          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={[styles.primaryButton, !passwordValidation.isValid && styles.disabledButton]}
              onPress={handleNext}
              disabled={!passwordValidation.isValid}
            >
              <Text style={styles.primaryButtonText}>Create account</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    )
  }

  // Screen 12: Check Email
  if (currentScreen === 12) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar style="dark" />
        <View style={styles.formHeader}>
          <TouchableOpacity onPress={previousScreen} style={styles.backButton}>
            <Text style={styles.backButtonText}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerLogo}>APTAMER</Text>
        </View>

        <View style={styles.emailCheckContainer}>
          <View style={styles.emailIconContainer}>
            <Text style={styles.emailIcon}>📧</Text>
          </View>

          <Text style={styles.emailCheckTitle}>Check your email</Text>
          <Text style={styles.emailCheckText}>
            To sign in, tap the button in the email just sent to {formData.email}
          </Text>

          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.primaryButton} onPress={nextScreen}>
              <Text style={styles.primaryButtonText}>Open email app</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.resendText}>Having trouble signing in?</Text>
        </View>
      </SafeAreaView>
    )
  }

  // Screen 13: Privacy Policy
  if (currentScreen === 13) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar style="dark" />
        <View style={styles.formHeader}>
          <TouchableOpacity onPress={previousScreen} style={styles.backButton}>
            <Text style={styles.backButtonText}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerLogo}>APTAMER</Text>
        </View>

        <ScrollView contentContainerStyle={styles.privacyContainer}>
          <Text style={styles.privacyTitle}>Your privacy matters</Text>

          <Text style={styles.privacyText}>
            At Aptamer, we look after both you and your data. We will never sell your personal information, or share it
            without your permission.
          </Text>

          <Text style={styles.privacyText}>
            Read how we protect your data in our <Text style={styles.linkText}>Privacy Policy</Text> and{" "}
            <Text style={styles.linkText}>Terms of Use</Text>.
          </Text>

          <Text style={styles.sectionTitle}>Ready to get started?</Text>

          <View style={styles.checkboxContainer}>
            <TouchableOpacity style={styles.checkbox} onPress={() => setPrivacyAccepted(!privacyAccepted)}>
              {privacyAccepted && <Text style={styles.checkboxCheck}>✓</Text>}
            </TouchableOpacity>
            <Text style={styles.checkboxText}>I agree to Privacy Policy and Terms of Use</Text>
          </View>

          <View style={styles.checkboxContainer}>
            <TouchableOpacity style={styles.checkbox} onPress={() => setHealthDataAccepted(!healthDataAccepted)}>
              {healthDataAccepted && <Text style={styles.checkboxCheck}>✓</Text>}
            </TouchableOpacity>
            <Text style={styles.checkboxText}>
              I agree to the use of my health data to personalize my dosage in the Aptamer app. See more in{" "}
              <Text style={styles.linkText}>Privacy Policy</Text>.
            </Text>
          </View>

          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={[styles.primaryButton, (!privacyAccepted || !healthDataAccepted) && styles.disabledButton]}
              onPress={calculateAndShowDosage}
              disabled={!privacyAccepted || !healthDataAccepted}
            >
              <Text style={styles.primaryButtonText}>Confirm</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    )
  }

  // Screen 15: Loading Screen
  if (currentScreen === 15) {
    return (
      <View style={styles.loadingContainer}>
        <StatusBar style="light" />
        <View style={styles.loadingContent}>
          <View style={styles.progressContainer}>
            <View style={styles.progressCircleContainer}>
              <View
                style={[
                  styles.progressCircle,
                  {
                    transform: [{ rotate: `${(loadingProgress / 100) * 360}deg` }],
                  },
                ]}
              />
              <Text style={styles.progressText}>{loadingProgress}%</Text>
            </View>
          </View>

          <Text style={styles.loadingTitle}>Calculating your dosage for today...</Text>
        </View>
      </View>
    )
  }

  // Screen 16: Results  showing dosage - no gauge yet
  if (currentScreen === 16 && dosageResult) {
    // Use specific date from target design: 10 Jul 2025
    const formattedDate = "10 Jul 2025"

    return (
      <SafeAreaView style={styles.container}>
        <StatusBar style="dark" />
        <View style={styles.resultsHeader}>
          <Text style={styles.headerLogo}>APTAMER</Text>
        </View>

        <ScrollView contentContainerStyle={styles.resultsContainer}>
          <View style={styles.resultsCard}>
            <Text style={styles.resultsTitle}>Today's Dosage Result</Text>
            <Text style={styles.resultsDate}>{formattedDate}</Text>

            {/* Just the dosage amount - no gauge */}
            <Text style={styles.dosageAmount}>
              {dosageResult.minDosage} – {dosageResult.maxDosage}mg
            </Text>

            <Text style={styles.dosageNote}>Discuss with your healthcare provider for more personalized advice.</Text>
            <Text style={styles.dosageSubNote}>Unsure? Speak with your healthcare provider for more personalized advice.</Text>
          </View>

          <View style={styles.actionCard}>
            <Text style={styles.actionTitle}>What do you want to do next?</Text>

            <TouchableOpacity style={styles.actionButton}>
              <Text style={styles.actionIcon}>📊</Text>
              <Text style={styles.actionText}>Save to History</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionButton}>
              <Text style={styles.actionIcon}>🔄</Text>
              <Text style={styles.actionText}>Start Over</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionButton}>
              <Text style={styles.actionIcon}>🔗</Text>
              <Text style={styles.actionText}>Connect to Patch</Text>
            </TouchableOpacity>
          </View>

          {/* Bottom navigation icons*/}
          <View style={styles.bottomNavigation}>
            <TouchableOpacity style={styles.navButton}>
              <Text style={styles.navIcon}>🏠</Text>
              <Text style={styles.navLabel}>Home</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.navButton}>
              <Text style={styles.navIcon}>📊</Text>
              <Text style={styles.navLabel}>Insights</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.navButton}>
              <Text style={styles.navIcon}>📈</Text>
              <Text style={styles.navLabel}>Progress</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.navButton}>
              <Text style={styles.navIcon}>👤</Text>
              <Text style={styles.navLabel}>Profile</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={() => {
                setCurrentScreen(1)
                setFormData({
                  firstName: "",
                  lastName: "",
                  biologicalSex: "",
                  birthYear: "",
                  weight: "",
                  weightUnit: "kg",
                  height: "",
                  heightUnit: "cm",
                  medicalConditions: [],
                  medication: "",
                  symptoms: [],
                  mood: "",
                  email: "",
                  password: "",
                })
                setDosageResult(null)
                setPrivacyAccepted(false)
                setHealthDataAccepted(false)
              }}
            >
              <Text style={styles.primaryButtonText}>New Assessment</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    )
  }

  return null
}

const styles = StyleSheet.create({
  // Splash Screen
  splashContainer: {
    flex: 1,
    backgroundColor: "#0f4c3a",
    justifyContent: "center",
    alignItems: "center",
  },
  splashContent: {
    alignItems: "center",
  },
  splashLogo: {
    fontSize: 48,
    fontWeight: "bold",
    color: "#ffffff",
    letterSpacing: 8,
    marginBottom: 8,
  },
  splashSubtitle: {
    fontSize: 16,
    color: "#ffffff",
    letterSpacing: 4,
    opacity: 0.8,
  },

  // General Layout
  container: {
    flex: 1,
    backgroundColor: "#f0fdf4",
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: "#f0fdf4",
  },
  headerLogo: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#0f4c3a",
    letterSpacing: 2,
    textAlign: "center",
  },
  formHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: "#f0fdf4",
  },
  backButton: {
    padding: 8,
  },
  backButtonText: {
    fontSize: 24,
    color: "#0f4c3a",
  },
  questionNumber: {
    fontSize: 14,
    color: "#6b7280",
  },

  // Form Screens
  formContainer: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 40,
    paddingBottom: 40,
  },
  questionTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#0f4c3a",
    marginBottom: 8,
    lineHeight: 32,
  },
  questionSubtitle: {
    fontSize: 14,
    color: "#6b7280",
    marginBottom: 32,
  },

  // Text Input
  textInput: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    backgroundColor: "#ffffff",
    marginBottom: 32,
  },

  // Options
  optionsContainer: {
    marginBottom: 32,
  },
  optionButton: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    backgroundColor: "#ffffff",
  },
  selectedOption: {
    borderColor: "#10b981",
    backgroundColor: "#ecfdf5",
  },
  optionText: {
    fontSize: 16,
    color: "#374151",
  },
  selectedOptionText: {
    color: "#10b981",
    fontWeight: "600",
  },

  // Year Picker
  simpleYearPickerContainer: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#d1d5db",
    overflow: "hidden",
    marginBottom: 32,
    marginTop: 20,
    height: 400,
  },
  simpleYearScrollContainer: {
    flex: 1,
  },
  simpleYearScrollContent: {
    paddingVertical: 0,
  },
  simpleYearOptionButton: {
    paddingVertical: 16,
    paddingHorizontal: 20,
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#f3f4f6",
    backgroundColor: "#ffffff",
  },
  selectedSimpleYearOption: {
    backgroundColor: "#ecfdf5",
  },
  simpleYearOptionText: {
    fontSize: 16,
    color: "#374151",
  },
  selectedSimpleYearOptionText: {
    color: "#10b981",
    fontWeight: "600",
  },
  selectPlaceholder: {
    paddingVertical: 16,
    paddingHorizontal: 20,
    alignItems: "center",
    backgroundColor: "#10b981",
    borderBottomWidth: 1,
    borderBottomColor: "#f3f4f6",
  },
  selectPlaceholderText: {
    fontSize: 16,
    color: "#ffffff",
    fontWeight: "600",
  },

  // Unit Toggle
  unitToggleContainer: {
    flexDirection: "row",
    backgroundColor: "#e5e7eb",
    borderRadius: 8,
    padding: 4,
    marginBottom: 24,
    alignSelf: "center",
  },
  unitToggle: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 6,
  },
  selectedUnitToggle: {
    backgroundColor: "#10b981",
  },
  unitToggleText: {
    fontSize: 14,
    color: "#6b7280",
    fontWeight: "500",
  },
  selectedUnitToggleText: {
    color: "#ffffff",
  },

  // Number Input
  numberInputContainer: {
    alignItems: "center",
    marginBottom: 32,
  },
  numberInput: {
    fontSize: 48,
    fontWeight: "bold",
    color: "#0f4c3a",
    textAlign: "center",
    minWidth: 120,
    borderBottomWidth: 2,
    borderBottomColor: "#d1d5db",
    paddingVertical: 8,
  },

  // Medical Conditions
  conditionsScrollView: {
    flex: 1,
    marginBottom: 20,
  },
  conditionsContainer: {
    paddingBottom: 20,
  },
  conditionButton: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    backgroundColor: "#ffffff",
  },
  selectedCondition: {
    borderColor: "#10b981",
    backgroundColor: "#ecfdf5",
  },
  conditionText: {
    fontSize: 16,
    color: "#374151",
  },
  selectedConditionText: {
    color: "#10b981",
    fontWeight: "600",
  },
  checkmark: {
    fontSize: 16,
    color: "#10b981",
    fontWeight: "bold",
  },

  // Dropdown
  dropdownContainer: {
    marginBottom: 32,
    position: "relative",
  },
  dropdownButton: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 12,
    padding: 16,
    backgroundColor: "#ffffff",
  },
  dropdownButtonText: {
    fontSize: 16,
    color: "#374151",
  },
  placeholderText: {
    color: "#9CA3AF",
  },
  dropdownArrow: {
    fontSize: 12,
    color: "#6b7280",
  },
  dropdownList: {
    position: "absolute",
    top: 60,
    left: 0,
    right: 0,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 12,
    maxHeight: 200,
    zIndex: 1000,
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  dropdownScrollView: {
    maxHeight: 200,
  },
  dropdownItem: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#f3f4f6",
  },
  selectedDropdownItem: {
    backgroundColor: "#ecfdf5",
  },
  dropdownItemText: {
    fontSize: 16,
    color: "#374151",
  },
  selectedDropdownItemText: {
    color: "#10b981",
    fontWeight: "600",
  },

  // Symptoms
  symptomsContainer: {
    marginBottom: 32,
  },
  symptomButton: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    backgroundColor: "#ffffff",
  },
  selectedSymptom: {
    borderColor: "#10b981",
    backgroundColor: "#ecfdf5",
  },
  symptomText: {
    fontSize: 16,
    color: "#374151",
  },
  selectedSymptomText: {
    color: "#10b981",
    fontWeight: "600",
  },

  // Mood Selection
  moodContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 32,
    paddingHorizontal: 10,
  },
  moodButton: {
    alignItems: "center",
    padding: 16,
    borderRadius: 12,
    minWidth: 70,
  },
  selectedMood: {
    backgroundColor: "#ecfdf5",
  },
  moodEmoji: {
    fontSize: 32,
    marginBottom: 8,
  },
  moodLabel: {
    fontSize: 12,
    color: "#6b7280",
    textAlign: "center",
  },
  selectedMoodLabel: {
    color: "#10b981",
    fontWeight: "600",
  },

  // Account Creation
  accountContainer: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 40,
  },
  accountTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#0f4c3a",
    marginBottom: 8,
  },
  accountSubtitle: {
    fontSize: 14,
    color: "#6b7280",
    marginBottom: 32,
    lineHeight: 20,
  },
  inputContainer: {
    marginBottom: 24,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: "500",
    color: "#374151",
    marginBottom: 8,
  },
  emailInput: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: "#ffffff",
  },
  passwordInput: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: "#ffffff",
  },
  invalidInput: {
    borderColor: "#ef4444",
  },
  errorText: {
    fontSize: 12,
    color: "#ef4444",
    marginTop: 4,
  },
  termsText: {
    fontSize: 12,
    color: "#6b7280",
    lineHeight: 18,
    marginBottom: 32,
  },

  // Password Requirements
  requirementsContainer: {
    marginBottom: 32,
  },
  requirementsTitle: {
    fontSize: 14,
    fontWeight: "500",
    color: "#374151",
    marginBottom: 12,
  },
  requirementItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  requirementBullet: {
    fontSize: 12,
    color: "#9ca3af",
    marginRight: 8,
    width: 16,
  },
  requirementMet: {
    color: "#10b981",
  },
  requirementText: {
    fontSize: 12,
    color: "#6b7280",
    flex: 1,
  },

  // Email Check
  emailCheckContainer: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  emailIconContainer: {
    marginBottom: 32,
  },
  emailIcon: {
    fontSize: 64,
  },
  emailCheckTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#0f4c3a",
    marginBottom: 16,
    textAlign: "center",
  },
  emailCheckText: {
    fontSize: 14,
    color: "#6b7280",
    textAlign: "center",
    lineHeight: 20,
    marginBottom: 48,
  },
  resendText: {
    fontSize: 12,
    color: "#6b7280",
    textAlign: "center",
    marginTop: 16,
  },

  // Loading Screen
  loadingContainer: {
    flex: 1,
    backgroundColor: "#10b981",
    justifyContent: "center",
    alignItems: "center",
  },
  loadingContent: {
    alignItems: "center",
  },
  progressContainer: {
    marginBottom: 32,
  },
  progressCircleContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: "rgba(255,255,255,0.3)",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  progressCircle: {
    position: "absolute",
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: "transparent",
    borderTopColor: "#ffffff",
  },
  progressText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#ffffff",
  },
  loadingTitle: {
    fontSize: 18,
    color: "#ffffff",
    textAlign: "center",
    lineHeight: 24,
  },

  // Privacy Screen
  privacyContainer: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 40,
  },
  privacyTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#0f4c3a",
    marginBottom: 24,
  },
  privacyText: {
    fontSize: 14,
    color: "#374151",
    lineHeight: 20,
    marginBottom: 16,
  },
  linkText: {
    color: "#10b981",
    textDecorationLine: "underline",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#0f4c3a",
    marginTop: 24,
    marginBottom: 16,
  },
  checkboxContainer: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 16,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: "#d1d5db",
    borderRadius: 4,
    marginRight: 12,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 2,
  },
  checkboxCheck: {
    fontSize: 12,
    color: "#10b981",
    fontWeight: "bold",
  },
  checkboxText: {
    fontSize: 14,
    color: "#374151",
    lineHeight: 20,
    flex: 1,
  },

  // Results Screen
  resultsHeader: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: "#f0fdf4",
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
  },
  resultsContainer: {
    paddingHorizontal: 20,
    paddingTop: 32,
    paddingBottom: 40,
  },
  resultsCard: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 32,
    alignItems: "center",
    marginBottom: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  resultsTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#0f4c3a",
    marginBottom: 8,
  },
  resultsDate: {
    fontSize: 12,
    color: "#6b7280",
    marginBottom: 32,
  },
  dosageAmount: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#0f4c3a",
    marginBottom: 24,
  },
  dosageNote: {
    fontSize: 14,
    color: "#6b7280",
    textAlign: "center",
    marginBottom: 4,
  },
  dosageSubNote: {
    fontSize: 12,
    color: "#10b981",
    textAlign: "center",
    textDecorationLine: "underline",
  },

  actionCard: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#0f4c3a",
    marginBottom: 16,
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginBottom: 8,
    backgroundColor: "#f9fafb",
  },
  actionIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  actionText: {
    fontSize: 14,
    color: "#374151",
  },

  // Bottom Navigation
  bottomNavigation: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "#ffffff",
    paddingVertical: 12,
    borderRadius: 16,
    marginBottom: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  navButton: {
    alignItems: "center",
    paddingVertical: 8,
  },
  navIcon: {
    fontSize: 20,
    marginBottom: 4,
  },
  navLabel: {
    fontSize: 10,
    color: "#6b7280",
  },

  // Buttons
  buttonContainer: {
    marginTop: "auto",
  },
  primaryButton: {
    backgroundColor: "#10b981",
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 24,
    alignItems: "center",
    shadowColor: "#10b981",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  primaryButtonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "600",
  },
  disabledButton: {
    backgroundColor: "#9ca3af",
    shadowOpacity: 0,
    elevation: 0,
  },
  linkButton: {
    paddingVertical: 16,
    alignItems: "center",
  },
  linkButtonText: {
    color: "#6b7280",
    fontSize: 14,
  },
})
