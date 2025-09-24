#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('📦 Packaging LS FR Helper Extension...');

try {
  // Read package.json for version
  const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
  const version = packageJson.version;
  
  // Create package name
  const packageName = `lsfr-helper-extension-v${version}.zip`;
  
  // Ensure dist directory exists
  if (!fs.existsSync('dist')) {
    console.log('⚠️  dist directory not found. Running build first...');
    execSync('node scripts/build.js', { stdio: 'inherit' });
  }

  // Create ZIP package
  console.log('🗜️  Creating ZIP package...');
  execSync(`cd dist && zip -r ../${packageName} .`, { stdio: 'inherit' });

  // Get file size
  const stats = fs.statSync(packageName);
  const fileSizeInMB = (stats.size / (1024 * 1024)).toFixed(2);

  console.log('✅ Package created successfully!');
  console.log(`📁 Package: ${packageName}`);
  console.log(`📊 Size: ${fileSizeInMB} MB`);
  console.log('🎯 Ready for Chrome Web Store upload');

} catch (error) {
  console.error('❌ Packaging failed:', error.message);
  process.exit(1);
}

