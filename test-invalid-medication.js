// Test script for invalid medication

const testInvalidMedication = {
  assessmentData: {
    selectedMedication: "SuperFakeMedX", // Fake medication
    hasValidPrescription: "yes",
    prescribedDosage: "10",
    mood: "good",
    recentMedication: "no",
    lastEating: "2-4 hours ago",
    activityLevel: "moderate",
    sleepQuality: "good",
    symptoms: ["headache"],
    additionalInformation: "Test with fake medication"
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
    medicalConditions: [],
    medications: [],
    email: "test@example.com"
  }
};

async function testInvalidMedicationAPI() {
  try {
    console.log('Testing invalid medication validation...');
    console.log('Backend URL: http://localhost:3001/api/calculate-dosage');
    
    const response = await fetch('http://localhost:3001/api/calculate-dosage', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(testInvalidMedication)
    });
    
    console.log('Response status:', response.status);
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error('❌ API call failed:', response.status, errorText);
      return;
    }
    
    const result = await response.json();
    console.log('✅ API call successful!');
    console.log('Result:', JSON.stringify(result, null, 2));
    
    if (result.isValidMedication === false) {
      console.log('✅ Medication validation working correctly - detected fake medication');
    } else {
      console.log('⚠️  Medication validation may need improvement');
    }
    
  } catch (error) {
    console.error('❌ Network error:', error.message);
  }
}

testInvalidMedicationAPI();
