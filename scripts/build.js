#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('🚀 Building LS FR Helper Extension...');

try {
  // Clean dist directory
  if (fs.existsSync('dist')) {
    fs.rmSync('dist', { recursive: true });
    console.log('✅ Cleaned dist directory');
  }

  // Run webpack build
  console.log('📦 Running webpack build...');
  execSync('npx webpack --mode=production', { stdio: 'inherit' });

  // Verify build output
  const requiredFiles = [
    'dist/manifest.json',
    'dist/background.js',
    'dist/sidebar-content.js',
    'dist/sidebar.js',
    'dist/sidebar.html',
    'dist/sidebar.css',
    'dist/icons/icon16.png',
    'dist/icons/icon48.png',
    'dist/icons/icon128.png'
  ];

  console.log('🔍 Verifying build output...');
  for (const file of requiredFiles) {
    if (!fs.existsSync(file)) {
      throw new Error(`Missing required file: ${file}`);
    }
  }

  console.log('✅ Build completed successfully!');
  console.log('📁 Output directory: dist/');
  console.log('🎯 Ready for Chrome extension loading');

} catch (error) {
  console.error('❌ Build failed:', error.message);
  process.exit(1);
}

