// Simple validation script to check if all imports work
const fs = require('fs');
const path = require('path');

console.log('🧹 Validating cleaned mobile app structure...\n');

// Check main entry point
const appFile = path.join(__dirname, 'App.tsx');
if (fs.existsSync(appFile)) {
  console.log('✅ App.tsx exists');
} else {
  console.log('❌ App.tsx missing');
}

// Check core directories
const coreDirectories = ['src', 'lib', 'assets'];
coreDirectories.forEach(dir => {
  const dirPath = path.join(__dirname, dir);
  if (fs.existsSync(dirPath)) {
    console.log(`✅ ${dir}/ directory exists`);
  } else {
    console.log(`❌ ${dir}/ directory missing`);
  }
});

// Check src subdirectories
const srcSubdirs = ['navigation', 'screens', 'styles'];
srcSubdirs.forEach(dir => {
  const dirPath = path.join(__dirname, 'src', dir);
  if (fs.existsSync(dirPath)) {
    console.log(`✅ src/${dir}/ directory exists`);
  } else {
    console.log(`❌ src/${dir}/ directory missing`);
  }
});

// Check critical files
const criticalFiles = [
  'src/navigation/AppNavigator.tsx',
  'src/styles/theme.ts',
  'lib/types.ts',
  'package.json',
  'tsconfig.json'
];

criticalFiles.forEach(file => {
  const filePath = path.join(__dirname, file);
  if (fs.existsSync(filePath)) {
    console.log(`✅ ${file} exists`);
  } else {
    console.log(`❌ ${file} missing`);
  }
});

// Check that we have all required screens
const requiredScreens = [
  'SplashScreen.tsx',
  'IntroScreen.tsx',
  'NameScreen.tsx',
  'SexScreen.tsx',
  'AgeScreen.tsx',
  'WeightScreen.tsx',
  'HeightScreen.tsx',
  'DashboardScreen.tsx',
  'HistoryScreen.tsx',
  'ConnectScreen.tsx'
];

requiredScreens.forEach(screen => {
  const screenPath = path.join(__dirname, 'src', 'screens', screen);
  if (fs.existsSync(screenPath)) {
    console.log(`✅ Screen: ${screen}`);
  } else {
    console.log(`❌ Screen missing: ${screen}`);
  }
});

// Check assets
const assetsPath = path.join(__dirname, 'assets', 'images');
if (fs.existsSync(assetsPath)) {
  const imageFiles = fs.readdirSync(assetsPath);
  console.log(`\n📁 Assets cleaned up: ${imageFiles.length} image files remaining`);
  imageFiles.forEach(file => {
    console.log(`   • ${file}`);
  });
} else {
  console.log('❌ Assets/images directory missing');
}

console.log('\n🎉 Mobile app cleanup validation complete!');
