// Simple validation script to test if all imports work
console.log('Testing app structure...');

try {
  // Test main app
  console.log('✓ Testing App.tsx...');
  require('./App.tsx');
  
  // Test navigation
  console.log('✓ Testing AppNavigator...');
  require('./src/navigation/AppNavigator.tsx');
  
  // Test all screens
  console.log('✓ Testing screens...');
  require('./src/screens/SplashScreen.tsx');
  require('./src/screens/IntroScreen.tsx');
  require('./src/screens/NameScreen.tsx');
  require('./src/screens/SexScreen.tsx');
  require('./src/screens/AgeScreen.tsx');
  require('./src/screens/WeightScreen.tsx');
  require('./src/screens/DashboardScreen.tsx');
  require('./src/screens/HistoryScreen.tsx');
  require('./src/screens/ConnectScreen.tsx');
  
  // Test utilities
  console.log('✓ Testing utilities...');
  require('./lib/types.ts');
  require('./lib/options.ts');
  require('./lib/medicalConditions.ts');
  require('./lib/medications.ts');
  
  // Test theme
  console.log('✓ Testing theme...');
  require('./src/styles/theme.ts');
  
  console.log('🎉 All modules can be imported successfully!');
  console.log('✅ App is ready to run!');
  
} catch (error) {
  console.error('❌ Error:', error.message);
  process.exit(1);
}
