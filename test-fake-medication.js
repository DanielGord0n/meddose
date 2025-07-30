// Test with obviously fake medication

const testObviouslyFake = {
  assessmentData: {
    selectedMedication: "ZogWompitol9000XL", // Obviously fake
    hasValidPrescription: "yes",
    mood: "good",
    recentMedication: "no",
    lastEating: "2-4 hours ago",
    activityLevel: "moderate",
    sleepQuality: "good",
    symptoms: ["headache"],
    additionalInformation: "Test with obviously fake medication"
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
    email: "test@example.com"
  }
};

async function testObviouslyFakeAPI() {
  try {
    console.log('Testing with obviously fake medication (ZogWompitol9000XL)...');
    
    const response = await fetch('http://localhost:3001/api/calculate-dosage', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(testObviouslyFake)
    });
    
    const result = await response.json();
    console.log('Result:', JSON.stringify(result, null, 2));
    
  } catch (error) {
    console.error('❌ Network error:', error.message);
  }
}

testObviouslyFakeAPI();
