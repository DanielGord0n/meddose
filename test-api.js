// Test script to verify the authentication API
const testAPI = async () => {
  const baseURL = 'http://192.168.1.130:3001/api';
  
  console.log('Testing Aptamer Authentication API...\n');
  
  // Test 1: Health check
  try {
    console.log('1. Testing health endpoint...');
    const healthResponse = await fetch(`${baseURL}/health`);
    const healthData = await healthResponse.json();
    console.log('✅ Health check:', healthData);
  } catch (error) {
    console.log('❌ Health check failed:', error.message);
  }
  
  // Test 2: Sign up
  try {
    console.log('\n2. Testing signup...');
    const signupData = {
      email: 'test@example.com',
      password: 'TestPassword123!',
      firstName: 'Test',
      lastName: 'User',
      biologicalSex: 'Male',
      birthYear: '1995',
      weight: '70',
      weightUnit: 'kg',
      height: '175',
      heightUnit: 'cm',
      medicalConditions: ['None'],
      medication: 'None',
      symptoms: ['None'],
      mood: 'Good'
    };
    
    const signupResponse = await fetch(`${baseURL}/auth/signup`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(signupData),
    });
    
    const signupResult = await signupResponse.json();
    
    if (signupResponse.ok) {
      console.log('✅ Signup successful:', signupResult.message);
      console.log('Token received:', signupResult.token ? 'Yes' : 'No');
      
      // Test 3: Login with the same credentials
      console.log('\n3. Testing login...');
      const loginResponse = await fetch(`${baseURL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: signupData.email,
          password: signupData.password,
        }),
      });
      
      const loginResult = await loginResponse.json();
      
      if (loginResponse.ok) {
        console.log('✅ Login successful:', loginResult.message);
        console.log('User data received:', loginResult.user ? 'Yes' : 'No');
        
        // Test 4: Verify token
        console.log('\n4. Testing token verification...');
        const verifyResponse = await fetch(`${baseURL}/auth/verify`, {
          headers: {
            'Authorization': `Bearer ${loginResult.token}`,
          },
        });
        
        const verifyResult = await verifyResponse.json();
        
        if (verifyResponse.ok) {
          console.log('✅ Token verification successful');
          console.log('User:', verifyResult.user.firstName, verifyResult.user.email);
        } else {
          console.log('❌ Token verification failed:', verifyResult.message);
        }
      } else {
        console.log('❌ Login failed:', loginResult.message);
      }
    } else {
      console.log('❌ Signup failed:', signupResult.message);
    }
  } catch (error) {
    console.log('❌ API test failed:', error.message);
  }
  
  console.log('\n🏁 API testing complete!');
};

// Run the test if this file is executed directly
if (typeof window === 'undefined') {
  // Node.js environment
  const fetch = require('node-fetch');
  testAPI();
} else {
  // Browser environment
  console.log('Run testAPI() in the browser console to test the API');
}
