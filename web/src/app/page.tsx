"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft } from 'lucide-react'
import { type FormData, calculateDosage, type DosageResult } from "@/lib/types"

export default function MedicalFormsApp() {
  const [currentScreen, setCurrentScreen] = useState(0)
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    biologicalSex: "",
    birthYear: "",
    weight: "",
    height: "",
    medicalConditions: "",
  })
  const [dosageResult, setDosageResult] = useState<DosageResult | null>(null)

  const nextScreen = () => setCurrentScreen(currentScreen + 1)
  const previousScreen = () => setCurrentScreen(currentScreen - 1)

  const updateFormData = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const calculateAndShowDosage = () => {
    const result = calculateDosage(formData)
    setDosageResult(result)
    setCurrentScreen(7) // Results screen
  }

  // Screen 0: Welcome
  if (currentScreen === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-100 to-white flex items-center justify-center p-4">
        <Card className="w-full max-w-sm bg-white shadow-xl">
          <CardContent className="p-8 text-center">
            <div className="mb-8">
              <h1 className="text-2xl font-bold text-gray-800 mb-2">APTAMER</h1>
              <div className="w-16 h-1 bg-teal-500 mx-auto"></div>
            </div>

            <h2 className="text-xl font-semibold text-gray-800 mb-3">Your personalized dosage starts here.</h2>
            <p className="text-gray-600 text-sm mb-6">We'll ask a few questions to get you the right dosage.</p>
            <p className="text-gray-500 text-xs mb-8">It will take less than a minute!</p>

            <Button onClick={nextScreen} className="w-full bg-teal-500 hover:bg-teal-600 text-white py-3 rounded-lg">
              Let's get started
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Screen 1: Name
  if (currentScreen === 1) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white p-4 flex items-center shadow-sm">
          <Button variant="ghost" onClick={previousScreen} className="p-2">
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h2 className="flex-1 text-center font-semibold text-gray-800">Personal Info</h2>
          <div className="w-9"></div>
        </div>

        <div className="p-6 flex justify-center">
          <Card className="w-full max-w-sm bg-white shadow-lg">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold mb-6 text-gray-800">What is your name?</h3>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="firstName" className="text-sm text-gray-600">
                    First name
                  </Label>
                  <Input
                    id="firstName"
                    placeholder="Enter your first name"
                    value={formData.firstName}
                    onChange={(e) => updateFormData("firstName", e.target.value)}
                    className="mt-1 h-12"
                  />
                </div>

                <div>
                  <Label htmlFor="lastName" className="text-sm text-gray-600">
                    Last name
                  </Label>
                  <Input
                    id="lastName"
                    placeholder="Enter your last name"
                    value={formData.lastName}
                    onChange={(e) => updateFormData("lastName", e.target.value)}
                    className="mt-1 h-12"
                  />
                </div>
              </div>

              <Button
                onClick={nextScreen}
                disabled={!formData.firstName || !formData.lastName}
                className="w-full mt-6 bg-teal-500 hover:bg-teal-600 h-12"
              >
                Next
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  // Screen 2: Biological Sex
  if (currentScreen === 2) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white p-4 flex items-center shadow-sm">
          <Button variant="ghost" onClick={previousScreen} className="p-2">
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h2 className="flex-1 text-center font-semibold text-gray-800">Personal Info</h2>
          <div className="w-9"></div>
        </div>

        <div className="p-6 flex justify-center">
          <Card className="w-full max-w-sm bg-white shadow-lg">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold mb-6 text-gray-800">What is your biological sex?</h3>

              <RadioGroup
                value={formData.biologicalSex}
                onValueChange={(value) => updateFormData("biologicalSex", value)}
                className="space-y-3"
              >
                <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
                  <RadioGroupItem value="female" id="female" />
                  <Label htmlFor="female" className="flex-1 cursor-pointer text-gray-700">
                    Female
                  </Label>
                </div>

                <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
                  <RadioGroupItem value="male" id="male" />
                  <Label htmlFor="male" className="flex-1 cursor-pointer text-gray-700">
                    Male
                  </Label>
                </div>

                <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
                  <RadioGroupItem value="other" id="other" />
                  <Label htmlFor="other" className="flex-1 cursor-pointer text-gray-700">
                    Other
                  </Label>
                </div>
              </RadioGroup>

              <Button
                onClick={nextScreen}
                disabled={!formData.biologicalSex}
                className="w-full mt-6 bg-teal-500 hover:bg-teal-600 h-12"
              >
                Next
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  // Screen 3: Birth Year
  if (currentScreen === 3) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white p-4 flex items-center shadow-sm">
          <Button variant="ghost" onClick={previousScreen} className="p-2">
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h2 className="flex-1 text-center font-semibold text-gray-800">Personal Info</h2>
          <div className="w-9"></div>
        </div>

        <div className="p-6 flex justify-center">
          <Card className="w-full max-w-sm bg-white shadow-lg">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold mb-6 text-gray-800">What year were you born?</h3>

              <div>
                <Label htmlFor="birthYear" className="text-sm text-gray-600">
                  Birth year
                </Label>
                <Input
                  id="birthYear"
                  type="number"
                  placeholder="1990"
                  min="1900"
                  max={new Date().getFullYear()}
                  value={formData.birthYear}
                  onChange={(e) => updateFormData("birthYear", e.target.value)}
                  className="mt-1 h-12 text-lg"
                />
              </div>

              <Button
                onClick={nextScreen}
                disabled={!formData.birthYear}
                className="w-full mt-6 bg-teal-500 hover:bg-teal-600 h-12"
              >
                Next
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  // Screen 4: Weight
  if (currentScreen === 4) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white p-4 flex items-center shadow-sm">
          <Button variant="ghost" onClick={previousScreen} className="p-2">
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h2 className="flex-1 text-center font-semibold text-gray-800">Physical Info</h2>
          <div className="w-9"></div>
        </div>

        <div className="p-6 flex justify-center">
          <Card className="w-full max-w-sm bg-white shadow-lg">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold mb-6 text-gray-800">What is your weight?</h3>

              <div>
                <Label htmlFor="weight" className="text-sm text-gray-600">
                  Weight (kg)
                </Label>
                <Input
                  id="weight"
                  type="number"
                  placeholder="70"
                  min="20"
                  max="300"
                  value={formData.weight}
                  onChange={(e) => updateFormData("weight", e.target.value)}
                  className="mt-1 h-12 text-lg"
                />
                <p className="text-xs text-gray-500 mt-1">Enter your weight in kilograms</p>
              </div>

              <Button
                onClick={nextScreen}
                disabled={!formData.weight}
                className="w-full mt-6 bg-teal-500 hover:bg-teal-600 h-12"
              >
                Next
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  // Screen 5: Height
  if (currentScreen === 5) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white p-4 flex items-center shadow-sm">
          <Button variant="ghost" onClick={previousScreen} className="p-2">
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h2 className="flex-1 text-center font-semibold text-gray-800">Physical Info</h2>
          <div className="w-9"></div>
        </div>

        <div className="p-6 flex justify-center">
          <Card className="w-full max-w-sm bg-white shadow-lg">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold mb-6 text-gray-800">What is your height?</h3>

              <div>
                <Label htmlFor="height" className="text-sm text-gray-600">
                  Height (cm)
                </Label>
                <Input
                  id="height"
                  type="number"
                  placeholder="170"
                  min="100"
                  max="250"
                  value={formData.height}
                  onChange={(e) => updateFormData("height", e.target.value)}
                  className="mt-1 h-12 text-lg"
                />
                <p className="text-xs text-gray-500 mt-1">Enter your height in centimeters</p>
              </div>

              <Button
                onClick={nextScreen}
                disabled={!formData.height}
                className="w-full mt-6 bg-teal-500 hover:bg-teal-600 h-12"
              >
                Next
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  // Screen 6: Medical Conditions
  if (currentScreen === 6) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white p-4 flex items-center shadow-sm">
          <Button variant="ghost" onClick={previousScreen} className="p-2">
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h2 className="flex-1 text-center font-semibold text-gray-800">Medical History</h2>
          <div className="w-9"></div>
        </div>

        <div className="p-6 flex justify-center">
          <Card className="w-full max-w-sm bg-white shadow-lg">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold mb-6 text-gray-800">Do you have any medical conditions?</h3>

              <div className="space-y-4">
                <div>
                  <Label className="text-sm text-gray-600">Select conditions (optional)</Label>
                  <Select onValueChange={(value) => updateFormData("medicalConditions", value)}>
                    <SelectTrigger className="mt-1 h-12">
                      <SelectValue placeholder="Choose from list..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">None</SelectItem>
                      <SelectItem value="diabetes">Diabetes</SelectItem>
                      <SelectItem value="hypertension">High Blood Pressure</SelectItem>
                      <SelectItem value="heart-disease">Heart Disease</SelectItem>
                      <SelectItem value="kidney-disease">Kidney Disease</SelectItem>
                      <SelectItem value="liver-disease">Liver Disease</SelectItem>
                      <SelectItem value="asthma">Asthma</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="text-xs text-gray-500 bg-blue-50 p-3 rounded-lg">
                  <p className="font-medium text-blue-800 mb-1">Why we ask:</p>
                  <p>Medical conditions help us provide safer dosage recommendations.</p>
                </div>
              </div>

              <Button onClick={calculateAndShowDosage} className="w-full mt-6 bg-teal-500 hover:bg-teal-600 h-12">
                Get My Dosage
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  // Screen 7: Results
  if (currentScreen === 7 && dosageResult) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white p-4 flex items-center shadow-sm">
          <div className="w-9"></div>
          <h2 className="flex-1 text-center font-semibold text-gray-800">Your Results</h2>
          <div className="w-9"></div>
        </div>

        <div className="p-6 flex justify-center">
          <Card className="w-full max-w-sm bg-white shadow-lg">
            <CardContent className="p-6">
              <div className="text-center mb-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Your primary medicine</h3>
                <div className="text-3xl font-bold text-teal-600 mb-2">
                  {dosageResult.minDosage} - {dosageResult.maxDosage}mg
                </div>
                <p className="text-gray-600 text-sm">Recommended daily dosage</p>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg mb-6">
                <h4 className="font-semibold text-gray-800 mb-3">Your Information:</h4>
                <div className="space-y-2 text-sm text-gray-600">
                  <p>
                    <span className="font-medium">Name:</span> {formData.firstName} {formData.lastName}
                  </p>
                  <p>
                    <span className="font-medium">Age:</span> {dosageResult.age} years old
                  </p>
                  <p>
                    <span className="font-medium">Sex:</span> {formData.biologicalSex}
                  </p>
                  <p>
                    <span className="font-medium">Weight:</span> {formData.weight} kg
                  </p>
                  <p>
                    <span className="font-medium">Height:</span> {formData.height} cm
                  </p>
                  <p>
                    <span className="font-medium">BMI:</span> {dosageResult.bmi}
                  </p>
                  <p>
                    <span className="font-medium">Confidence:</span> {dosageResult.confidence}%
                  </p>
                  <p>
                    <span className="font-medium">Safety Score:</span> {dosageResult.safetyScore}%
                  </p>
                  {formData.medicalConditions && (
                    <p>
                      <span className="font-medium">Conditions:</span> {formData.medicalConditions}
                    </p>
                  )}
                </div>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
                <p className="text-sm text-yellow-800">
                  <span className="font-semibold">Important:</span> This is a recommendation only. Always consult with
                  your healthcare provider before starting any medication.
                </p>
              </div>

              <div className="space-y-3">
                <Button
                  onClick={() => {
                    const results = {
                      name: `${formData.firstName} ${formData.lastName}`,
                      dosage: `${dosageResult.minDosage} - ${dosageResult.maxDosage}mg`,
                      age: dosageResult.age,
                      bmi: dosageResult.bmi,
                      confidence: dosageResult.confidence,
                      safetyScore: dosageResult.safetyScore,
                      timestamp: new Date().toISOString(),
                      ...formData,
                    }
                    console.log("Results:", results)

                    // Create downloadable JSON file
                    const dataStr = JSON.stringify(results, null, 2)
                    const dataUri = "data:application/json;charset=utf-8," + encodeURIComponent(dataStr)
                    const exportFileDefaultName = `aptamer-results-${new Date().toISOString().split("T")[0]}.json`

                    const linkElement = document.createElement("a")
                    linkElement.setAttribute("href", dataUri)
                    linkElement.setAttribute("download", exportFileDefaultName)
                    linkElement.click()
                  }}
                  variant="outline"
                  className="w-full h-12"
                >
                  📤 Save Results
                </Button>

                <Button
                  onClick={() => {
                    setCurrentScreen(0)
                    setFormData({
                      firstName: "",
                      lastName: "",
                      biologicalSex: "",
                      birthYear: "",
                      weight: "",
                      height: "",
                      medicalConditions: "",
                    })
                    setDosageResult(null)
                  }}
                  className="w-full h-12 bg-teal-500 hover:bg-teal-600"
                >
                  Start New Assessment
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return null
}
