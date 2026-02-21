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

### Advanced Usage
```bash
# Run tests before building and deploying
npm run update -- -t "Add new contact form"

# Build only (useful for testing)
npm run update -- -b

# Force deployment (skip confirmations)
npm run update -- -f "Emergency fix"
```

## Script Options

| Option | Description |
|--------|-------------|
| `-h, --help` | Show help message |
| `-t, --test` | Run tests before building |
| `-b, --build` | Only build, don't deploy |
| `-f, --force` | Force deployment without confirmation |
| `-s, --status` | Show deployment status |

## How It Works

1. **Validation**: Checks if you're in a git repository
2. **Changes Check**: Verifies for uncommitted changes
3. **Testing** (optional): Runs tests if `-t` flag is used
4. **Building**: Compiles the project for production
5. **Confirmation**: Asks for confirmation before deploying
6. **Commit & Push**: Commits changes and pushes to GitHub
7. **Deployment**: GitHub Actions automatically deploys to Pages

## Prerequisites

- Node.js 18+ installed
- Git repository initialized
- GitHub repository with Actions enabled
- Proper GitHub Pages configuration

## GitHub Actions Workflow

The deployment is handled by GitHub Actions (`.github/workflows/deploy.yml`):

- **Trigger**: Push to `main` or `master` branch
- **Build**: Installs dependencies and builds the project
- **Deploy**: Automatically deploys to GitHub Pages
- **Status**: Available at `https://github.com/ItsOrv/Orv-Site/actions`
