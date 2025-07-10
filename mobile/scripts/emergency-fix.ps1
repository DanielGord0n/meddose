Write-Host "EMERGENCY FIX - Creating all missing files..." -ForegroundColor Red

# Navigate to mobile directory
Set-Location mobile

# Create lib directory if it doesn't exist
if (-not (Test-Path "lib")) {
    New-Item -ItemType Directory -Path "lib"
}

# Create options.ts
@"
export const biologicalSexOptions = [
  { key: "male", label: "Male" },
  { key: "female", label: "Female" },
  { key: "prefer-not-to-say", label: "Prefer not to say" },
]

export const medicalConditionsOptions = [
  { value: "none", label: "None" },
  { value: "diabetes", label: "Diabetes" },
  { value: "hypertension", label: "Hypertension" },
  { value: "heart_disease", label: "Heart Disease" },
  { value: "kidney_disease", label: "Kidney Disease" },
  { value: "liver_disease", label: "Liver Disease" },
  { value: "other", label: "Other" },
]
"@ | Out-File -FilePath "lib/options.ts" -Encoding UTF8

# Create medicalConditions.ts
@"
export const medicalConditions = [
  "Diabetes",
  "Hypertension", 
  "Cancer",
  "Kidney disease",
  "Heart condition",
  "Liver disease",
  "Respiratory disease",
  "Neurological disorder",
  "Autoimmune disease",
  "Mental health condition",
  "Prefer not to say",
  "Other",
]
"@ | Out-File -FilePath "lib/medicalConditions.ts" -Encoding UTF8

# Create types.ts
@"
export interface FormData {
  firstName: string
  lastName: string
  biologicalSex: string
  birthYear: string
  weight: string
  weightUnit: "kg" | "lbs"
  height: string
  heightUnit: "cm" | "ft"
  medicalConditions: string[]
  email: string
}

export interface DosageResult {
  minDosage: number
  maxDosage: number
  age: number
  bmi: number
  notes: string
}

export function calculateDosage(formData: FormData): DosageResult {
  const currentYear = new Date().getFullYear()
  const age = currentYear - Number.parseInt(formData.birthYear)

  let weightInKg = Number.parseFloat(formData.weight)
  if (formData.weightUnit === "lbs") {
    weightInKg = weightInKg * 0.453592
  }

  let heightInCm = Number.parseFloat(formData.height)
  if (formData.heightUnit === "ft") {
    heightInCm = heightInCm * 30.48
  }

  const heightInM = heightInCm / 100
  const bmi = Math.round((weightInKg / (heightInM * heightInM)) * 10) / 10

  let baseDosage = weightInKg * 0.5

  if (age > 65) {
    baseDosage *= 0.8
  } else if (age < 18) {
    baseDosage *= 0.6
  }

  if (formData.biologicalSex === "female") {
    baseDosage *= 0.9
  }

  if (formData.medicalConditions.includes("Kidney disease")) {
    baseDosage *= 0.7
  }
  if (formData.medicalConditions.includes("Liver disease")) {
    baseDosage *= 0.6
  }
  if (formData.medicalConditions.includes("Heart condition")) {
    baseDosage *= 0.8
  }

  const minDosage = Math.round(baseDosage * 0.8)
  const maxDosage = Math.round(baseDosage * 1.2)

  return {
    minDosage,
    maxDosage,
    age,
    bmi,
    notes: "Dosage calculated based on patient weight, age, sex, and medical conditions. Always consult your healthcare provider.",
  }
}
"@ | Out-File -FilePath "lib/types.ts" -Encoding UTF8

Write-Host "All files created!" -ForegroundColor Green
Write-Host "Files created:" -ForegroundColor Yellow
Write-Host "   - lib/options.ts" -ForegroundColor White
Write-Host "   - lib/medicalConditions.ts" -ForegroundColor White
Write-Host "   - lib/types.ts" -ForegroundColor White

# List the files to confirm
Write-Host "Confirming files exist:" -ForegroundColor Yellow
Get-ChildItem -Path "lib" -Name

# Restart the app
Write-Host "Restarting app..." -ForegroundColor Green
npx expo start --clear

Write-Host "EMERGENCY FIX COMPLETE!" -ForegroundColor Green
