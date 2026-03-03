#!/usr/bin/env node

/**
 * Orv Portfolio Site Update Script
 * This script automatically updates the GitHub Pages site when changes are made
 */

import { execSync, spawn } from 'child_process';
import { readFileSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const projectRoot = join(__dirname, '..');

// Colors for console output
const colors = {
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
  white: '\x1b[37m',
  reset: '\x1b[0m',
  bold: '\x1b[1m'
};

// Utility functions for colored output
const log = {
  info: (msg) => console.log(`${colors.blue}[INFO]${colors.reset} ${msg}`),
  success: (msg) => console.log(`${colors.green}[SUCCESS]${colors.reset} ${msg}`),
  warning: (msg) => console.log(`${colors.yellow}[WARNING]${colors.reset} ${msg}`),
  error: (msg) => console.log(`${colors.red}[ERROR]${colors.reset} ${msg}`),
  status: (msg) => console.log(`${colors.cyan}[STATUS]${colors.reset} ${msg}`)
};

// Parse command line arguments
function parseArgs() {
  const args = process.argv.slice(2);
  const options = {
    help: false,
    test: false,
    buildOnly: false,
    force: false,
    status: false,
    commitMessage: ''
  };

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    switch (arg) {
      case '-h':
      case '--help':
        options.help = true;
        break;
      case '-t':
      case '--test':
        options.test = true;
        break;
      case '-b':
      case '--build':
        options.buildOnly = true;
        break;
      case '-f':
      case '--force':
        options.force = true;
        break;
      case '-s':
      case '--status':
        options.status = true;
        break;
      default:
        if (!arg.startsWith('-') && !options.commitMessage) {
          options.commitMessage = arg;
        }
        break;
    }
  }

  return options;
}

// Show help information
function showHelp() {
  console.log(`${colors.bold}Orv Portfolio Site Update Script${colors.reset}`);
  console.log('');
  console.log('Usage: npm run update [OPTIONS] [COMMIT_MESSAGE]');
  console.log('');
  console.log('Options:');
  console.log('  -h, --help     Show this help message');
  console.log('  -t, --test     Run tests before building');
  console.log('  -b, --build    Only build, don\'t deploy');
