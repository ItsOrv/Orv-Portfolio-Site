# Deployment Scripts

This directory contains automated deployment scripts for the Orv Portfolio website. These scripts help you easily update your GitHub Pages site whenever you make changes to your portfolio.

## Available Scripts

### 1. Node.js Script (Cross-platform)
```bash
npm run update "Your commit message"
```

### 2. Linux/macOS Script
```bash
./scripts/update-site.sh "Your commit message"
# or
npm run update:linux "Your commit message"
```

### 3. Windows Batch Script
```cmd
scripts\update-site.bat "Your commit message"
# or
npm run update:windows "Your commit message"
```

### 4. PowerShell Script
```powershell
.\scripts\update-site.ps1 "Your commit message"
# or
npm run update:powershell "Your commit message"
```

## Usage Examples

### Basic Usage
```bash
# Simple update
npm run update "Update portfolio with new projects"

# Update with tests
npm run update -- -t "Add new skills section"

# Only build (don't deploy)
npm run update -- -b

# Force deployment without confirmation
npm run update -- -f "Quick update"

# Show deployment status
npm run update -- -s
```

