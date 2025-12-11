#!/usr/bin/env node

/**
 * n8n Workflow Automation Platform - Setup Verification Script
 * 
 * This script verifies that all components of the platform are properly set up
 * and provides guidance on next steps.
 */

const fs = require('fs');
const path = require('path');

console.log('\n╔═══════════════════════════════════════════════════════════════╗');
console.log('║   n8n Workflow Automation Platform - Setup Verification     ║');
console.log('╚═══════════════════════════════════════════════════════════════╝\n');

// Check project structure
const requiredDirs = [
  'backend',
  'frontend',
  'docs',
  'backend/src/models',
  'backend/src/routes',
  'backend/src/middleware',
  'frontend/src/pages',
  'frontend/src/components',
  'frontend/src/store'
];

const requiredFiles = [
  'backend/server.js',
  'backend/package.json',
  'backend/.env',
  'frontend/src/App.js',
  'frontend/package.json',
  'frontend/.env',
  'docs/API.md',
  'docs/SETUP.md',
  'QUICKSTART.md',
  'README.md'
];

console.log('📁 Checking Directory Structure...\n');
let dirChecksPassed = 0;
requiredDirs.forEach(dir => {
  if (fs.existsSync(path.join(process.cwd(), dir))) {
    console.log(`  ✓ ${dir}`);
    dirChecksPassed++;
  } else {
    console.log(`  ✗ ${dir} - MISSING`);
  }
});

console.log(`\n${dirChecksPassed}/${requiredDirs.length} directories found\n`);

console.log('📄 Checking Required Files...\n');
let fileChecksPassed = 0;
requiredFiles.forEach(file => {
  if (fs.existsSync(path.join(process.cwd(), file))) {
    console.log(`  ✓ ${file}`);
    fileChecksPassed++;
  } else {
    console.log(`  ✗ ${file} - MISSING`);
  }
});

console.log(`\n${fileChecksPassed}/${requiredFiles.length} files found\n`);

console.log('📦 Checking Dependencies...\n');

// Check backend node_modules
if (fs.existsSync(path.join(process.cwd(), 'backend/node_modules'))) {
  console.log('  ✓ Backend dependencies installed');
} else {
  console.log('  ✗ Backend dependencies NOT installed - Run: cd backend && npm install');
}

// Check frontend node_modules
if (fs.existsSync(path.join(process.cwd(), 'frontend/node_modules'))) {
  console.log('  ✓ Frontend dependencies installed');
} else {
  console.log('  ✗ Frontend dependencies NOT installed - Run: cd frontend && npm install');
}

console.log('\n🚀 Quick Start Commands:\n');
console.log('  npm run install-all      - Install all dependencies');
console.log('  npm run dev              - Start both backend and frontend');
console.log('  npm run dev:backend      - Start backend only');
console.log('  npm run dev:frontend     - Start frontend only');
console.log('  npm run build            - Build for production\n');

console.log('🌐 Access Points:\n');
console.log('  Frontend:     http://localhost:3000');
console.log('  Backend API:  http://localhost:5000');
console.log('  Health Check: http://localhost:5000/health\n');

console.log('📚 Documentation:\n');
console.log('  QUICKSTART.md              - 5 minute setup guide');
console.log('  README.md                  - Project overview');
console.log('  PROJECT_SUMMARY.md         - Complete feature list');
console.log('  FEATURES.md                - Feature checklist');
console.log('  docs/SETUP.md              - Detailed installation');
console.log('  docs/API.md                - API reference');
console.log('  docs/INTEGRATION_GUIDE.md  - Integration setup');
console.log('  docs/DEPLOYMENT.md         - Production deployment\n');

console.log('✅ Setup Status:\n');
if (fileChecksPassed === requiredFiles.length && dirChecksPassed === requiredDirs.length) {
  console.log('  ✓ All components ready!');
  console.log('  ✓ Ready to start development\n');
  console.log('👉 Next Step: npm run dev\n');
} else {
  console.log('  ⚠ Some components are missing or incomplete');
  console.log('  Please run: npm run install-all\n');
}

console.log('═══════════════════════════════════════════════════════════════\n');
