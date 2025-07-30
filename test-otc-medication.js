// Test with common OTC medication for specific dosing

const testOTCMedication = {
  assessmentData: {
    selectedMedication: "Ibuprofen",
    hasValidPrescription: "otc",
    mood: "good",
    recentMedication: "no",
    lastEating: "2 hours ago",
    activityLevel: "moderate",
    sleepQuality: "good",
    symptoms: ["headache", "muscle pain"],
    additionalInformation: "Mild headache after exercise"
  },
  userProfile: {
    firstName: "Test",
    lastName: "User",
    birthYear: "1985",
    biologicalSex: "female",
    weight: "65",
    weightUnit: "kg",
    height: "165",
    heightUnit: "cm",
    medicalConditions: [],
    medications: [],
    email: "test@example.com"
  }
};

async function testOTCMedicationAPI() {
  try {
    console.log('Testing with OTC medication (Ibuprofen) for specific dosing...');
    
    const response = await fetch('http://localhost:3001/api/calculate-dosage', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(testOTCMedication)
    });
    
    const result = await response.json();
    console.log('✅ Result:', JSON.stringify(result, null, 2));
    
    if (result.recommendedDose && !result.recommendedDose.includes('-') && !result.recommendedDose.includes('Consult')) {
      console.log('✅ Got specific dosage recommendation!');
    } else if (result.recommendedDose && result.recommendedDose.includes('-')) {
      console.log('⚠️  Still getting range instead of specific dose');
    }
    
  } catch (error) {
    console.error('❌ Network error:', error.message);
  }
}

testOTCMedicationAPI();
