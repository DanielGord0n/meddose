const fetch = require('node-fetch');

const testDetailedCalculations = async () => {
  try {
    console.log('Testing detailed mathematical calculations...');
    
    const response = await fetch('http://localhost:3001/api/calculate-dosage', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        assessmentData: {
          selectedMedication: "ibuprofen",
          hasValidPrescription: "otc",
          prescribedDosage: "",
          previouslyTakenMedication: "yes",
          previousMedicationName: "advil",
          sideEffectsExperienced: "no",
          mood: "good",
          recentMedication: "none",
          lastEating: "2 hours ago",
          activityLevel: "moderate",
          sleepQuality: "good",
          symptoms: ["pain"]
        },
        userProfile: {
          firstName: "John",
          lastName: "Doe",
          birthYear: "1990",
          biologicalSex: "Male",
          weight: "215",
          weightUnit: "lbs",
          height: "6'0\"",
          heightUnit: "ft",
          medicalConditions: [],
          medications: [],
          email: "test@example.com"
        }
      })
    });

    if (!response.ok) {
      throw new Error(`API request failed: ${response.status}`);
    }

    const result = await response.json();
    
    console.log('\n=== DETAILED CALCULATIONS TEST RESULTS ===');
    console.log('Medication:', result.isValidMedication ? 'Valid' : 'Invalid');
    console.log('Recommended Dose:', result.recommendedDose);
    console.log('Range:', result.lowRange, '-', result.highRange, 'mg');
    console.log('Frequency:', result.frequency);
    console.log('Max Daily:', result.maxDaily);
    
    console.log('\n=== DETAILED MATHEMATICAL WORK ===');
    console.log(result.calculations || 'No calculations provided');
    
    console.log('\n=== REASONING ===');
    console.log(result.reasoning || 'No reasoning provided');
    
    // Verify the calculations contain the required detail
    if (result.calculations) {
      const hasSteps = result.calculations.includes('Step 1:') && result.calculations.includes('Step 2:');
      const hasWeightConversion = result.calculations.includes('kg') && result.calculations.includes('lbs');
      const hasMath = /\d+\.?\d*\s*[×÷]\s*\d+\.?\d*\s*=\s*\d+\.?\d*/.test(result.calculations);
      
      console.log('\n=== CALCULATION QUALITY CHECK ===');
      console.log('Contains numbered steps:', hasSteps ? '✅ YES' : '❌ NO');
      console.log('Shows weight conversion:', hasWeightConversion ? '✅ YES' : '❌ NO');  
      console.log('Shows mathematical operations:', hasMath ? '✅ YES' : '❌ NO');
    }
    
  } catch (error) {
    console.error('Test failed:', error.message);
  }
};

// Run the test
testDetailedCalculations();
