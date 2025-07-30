// Test script for the dosage calculation API

const testData = {
  assessmentData: {
    selectedMedication: "Lisinopril", // Real medication
    hasValidPrescription: "yes",
    prescribedDosage: "10",
    previouslyTakenMedication: "yes",
    previousMedicationName: "Lisinopril",
    sideEffectsExperienced: "no",
    sideEffectsDetails: "",
    mood: "good",
    recentMedication: "no",
    lastEating: "2-4 hours ago",
    activityLevel: "moderate",
    sleepQuality: "good",
    symptoms: ["high blood pressure"],
    additionalInformation: "Patient has been stable on this medication"
  },
  userProfile: {
    firstName: "Test",
    lastName: "User",
    birthYear: "1980",
    biologicalSex: "male",
    weight: "80",
    weightUnit: "kg",
    height: "175",
    heightUnit: "cm",
    medicalConditions: ["Hypertension"],
    medications: [],
    email: "test@example.com"
  }
};

async function testDosageAPI() {
  try {
    console.log('Testing dosage calculation API...');
    console.log('Backend URL: http://localhost:3001/api/calculate-dosage');
    
    const response = await fetch('http://localhost:3001/api/calculate-dosage', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(testData)
    });
    
    console.log('Response status:', response.status);
    console.log('Response headers:', Object.fromEntries(response.headers.entries()));
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error('❌ API call failed:', response.status, errorText);
      return;
    }
    
    const result = await response.json();
    console.log('✅ API call successful!');
    console.log('Result:', JSON.stringify(result, null, 2));
    
  } catch (error) {
    console.error('❌ Network error:', error.message);
    console.error('Make sure the backend server is running on localhost:3001');
  }
}

testDosageAPI();
